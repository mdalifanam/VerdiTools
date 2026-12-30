import dns from 'node:dns';
import http from 'node:http';
import https from 'node:https';
import {BlockList, isIP} from 'node:net';

// Never let visitors reach private or internal addresses through this server
const blocked = new BlockList();
for (const [net, bits] of [['0.0.0.0', 8], ['10.0.0.0', 8], ['100.64.0.0', 10], ['127.0.0.0', 8], ['169.254.0.0', 16], ['172.16.0.0', 12], ['192.0.0.0', 24], ['192.168.0.0', 16], ['198.18.0.0', 15], ['224.0.0.0', 3]] as const) {
  blocked.addSubnet(net, bits, 'ipv4');
}

// IPv6: allow only normal public addresses
const publicV6 = new BlockList();
publicV6.addSubnet('2000::', 3, 'ipv6');

function isPublic(ip: string) {
  return isIP(ip) === 4 ? !blocked.check(ip, 'ipv4') : publicV6.check(ip, 'ipv6') && !ip.startsWith('2002:');
}

// Checked at connection time, so a changing DNS record cannot slip through
const safeLookup = (host: string, options: any, callback: any) => {
  dns.lookup(host, {all: true}, (error, addresses) => {
    if (error) return callback(error);
    if (!addresses.length || !addresses.every((a) => isPublic(a.address))) return callback(new Error('Address not allowed'));
    if (options.all) return callback(null, addresses);
    callback(null, addresses[0].address, addresses[0].family);
  });
};

function requestOnce(url: URL) {
  const host = url.hostname.replace(/^\[|\]$/g, '');
  if (!['http:', 'https:'].includes(url.protocol) || url.port || url.username || url.password || (isIP(host) && !isPublic(host))) {
    return Promise.reject(new Error('Address not allowed'));
  }
  return new Promise<{status: number; location?: string; server?: string}>((resolve, reject) => {
    const client = url.protocol === 'https:' ? https : http;
    const req = client.request(url, {method: 'GET', lookup: safeLookup, agent: false, signal: AbortSignal.timeout(6000), headers: {'User-Agent': 'VerdiTools-RedirectChecker/1.0'}}, (res) => {
      resolve({status: res.statusCode ?? 0, location: res.headers.location, server: res.headers.server as string | undefined});
      res.destroy();
    });
    req.on('error', reject);
    req.end();
  });
}

export default async function handler(req: http.IncomingMessage, res: http.ServerResponse) {
  const send = (code: number, body: unknown) => {
    res.statusCode = code;
    res.setHeader('Content-Type', 'application/json');
    res.setHeader('Cache-Control', 'no-store');
    res.end(JSON.stringify(body));
  };

  const hops: {url: string; status: number; location?: string; server?: string}[] = [];
  try {
    const raw = new URL(req.url ?? '', 'http://localhost').searchParams.get('url') ?? '';
    if (!raw || raw.length > 2000) return send(400, {error: 'Enter a valid URL.'});
    let url = new URL(raw);
    const seen = new Set<string>();
    for (let i = 0; i < 10; i += 1) {
      seen.add(url.href);
      const result = await requestOnce(url);
      hops.push({url: url.href, ...result});
      if (result.status < 300 || result.status >= 400 || !result.location) return send(200, {hops, loop: false});
      url = new URL(result.location, url);
      if (seen.has(url.href)) return send(200, {hops, loop: true});
    }
    send(200, {hops, loop: false, tooMany: true});
  } catch {
    send(hops.length ? 200 : 400, {hops, error: 'Could not reach that address. Check the spelling; private addresses and custom ports are not allowed.'});
  }
}