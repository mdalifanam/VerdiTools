import {useEffect} from 'react';
import {ArrowRight} from 'lucide-react';
import {AdPlaceholder} from '../components/AdPlaceholder';
import {Breadcrumb} from '../components/Breadcrumb';
import {FAQ, type FAQItem} from '../components/FAQ';
import {Link} from '../components/Router';
import {JwtDecoder} from '../features/jwt-decoder/JwtDecoder';
import {applyPageSeo} from '../lib/seo';
import {SITE_CONFIG} from '../lib/site';

const H2 = 'border-l-[5px] border-[#166534] pl-3 font-display text-2xl font-semibold text-[#052E16]';
const H3 = 'mt-5 font-display text-lg font-semibold text-[#052E16]';
const CARD = 'rounded-2xl border-2 border-[#A7D3B6] bg-white p-5 shadow-md shadow-[#052E16]/10 sm:p-7';
const LINK = 'font-semibold text-[#14532D] underline underline-offset-2 hover:text-[#052E16]';

const FAQS: FAQItem[] = [
  {
    question: 'Does this JWT Decoder upload, log, or store my token?',
    answer:
      'No. Decoding runs 100% locally inside your browser using JavaScript—nothing is sent to a server or saved. Even so, remember that a live production bearer token can still grant access to an account until it expires, so prefer test or expired tokens when debugging on shared devices.',
  },
  {
    question: 'Does this tool verify the JWT signature?',
    answer:
      'No. Decoding only reads the Base64URL-encoded Header and Payload so you can inspect claims and timestamps. Anyone can edit a payload and re-encode it without a key, so your backend server must always verify the cryptographic signature, algorithm allowlist, issuer (iss), audience (aud), and expiry (exp) before trusting any token.',
  },
  {
    question: 'Can I paste a full Authorization header starting with "Bearer "?',
    answer:
      'Yes. Leading "Bearer " prefixes and accidental spaces or line breaks are stripped automatically, so you can copy the raw Authorization header straight from browser DevTools, Postman, or curl and paste it in.',
  },
  {
    question: 'Is a JWT encrypted? Can anyone read what is inside?',
    answer:
      'A standard signed JWT (JWS, 3 dot-separated parts) is NOT encrypted—its header and payload are plain JSON encoded with Base64URL. Anyone who obtains the token can read every claim inside it in one second. Never store passwords, API secrets, or sensitive personal data in a standard JWT payload.',
  },
  {
    question: 'What is the difference between JWS (3 parts) and JWE (5 parts)?',
    answer:
      'JWS (JSON Web Signature) has 3 dot-separated parts (header.payload.signature) and guarantees integrity and authenticity while keeping claims readable. JWE (JSON Web Encryption) has 5 dot-separated parts (header.encryptedKey.iv.ciphertext.tag) and encrypts the payload so nobody can read it without the decryption key. This tool decodes 3-part JWS tokens.',
  },
  {
    question: 'Why does my token show as expired (or not expired yet)?',
    answer:
      'The exp (Expiration Time), nbf (Not Before), and iat (Issued At) claims are Unix timestamps in seconds since January 1, 1970 (UTC). This tool compares exp against your device’s current clock and converts all three timestamps into your local date and time. If the status looks off, double-check that your system clock is accurate.',
  },
  {
    question: 'What is the "alg": "none" vulnerability in JWTs?',
    answer:
      'RFC 7519 allows an unsecured token with "alg": "none" and an empty signature for special transport-protected cases. If a misconfigured backend trusts the token’s header blindly instead of enforcing an explicit algorithm allowlist (RFC 8725), an attacker could forge any payload by switching "alg" to "none". Production verifiers must always reject "none" and allowlist only expected algorithms like RS256 or ES256.',
  },
  {
    question: 'Should I use HS256 (symmetric) or RS256 / ES256 (asymmetric) to sign JWTs?',
    answer:
      'HS256 uses one shared secret for both signing and verifying, which is simple for a single backend service but risky if multiple services verify tokens (anyone who can verify can also forge). RS256 and ES256 use a private key on the auth server to sign and a public key (often published via JWKS) for every other service to verify—making them the safer default for APIs and microservices.',
  },
  {
    question: 'Where should a browser app store a JWT safely?',
    answer:
      'Storing access tokens in localStorage or sessionStorage exposes them to any XSS script on the page. For browser apps, storing tokens in an HttpOnly, Secure, SameSite cookie (or keeping short-lived tokens in memory paired with rotating HttpOnly refresh cookies) dramatically reduces token-theft risk.',
  },
  {
    question: 'Is the JWT Decoder free to use?',
    answer:
      'Yes. It is completely free with no account, no sign-up, and no usage caps on desktop or mobile.',
  },
];

const ANATOMY_ROWS = [
  [
    '1. Header',
    'Base64URL-encoded JSON',
    '{"alg": "HS256", "typ": "JWT"}',
    'Declares the token type (typ), signing algorithm (alg), and optional key ID (kid).',
  ],
  [
    '2. Payload',
    'Base64URL-encoded JSON',
    '{"sub": "user_1024", "exp": 1893456000}',
    'Carries registered, public, and custom claims about the user, scopes, and token lifetime.',
  ],
  [
    '3. Signature',
    'Cryptographic MAC or signature',
    'HMAC/RSA/ECDSA(header + "." + payload)',
    'Proves the token was issued by the holder of the secret/private key and was not altered.',
  ],
];

const CLAIMS_TABLE = [
  ['iss', 'Issuer', 'Identifies the authorization server or service that issued the token (e.g. https://auth.example.com).'],
  ['sub', 'Subject', 'Identifies the principal—usually the unique user ID or account identifier.'],
  ['aud', 'Audience', 'Lists the intended recipient API or client ID; servers must reject tokens meant for another audience.'],
  ['exp', 'Expiration Time', 'Unix timestamp (seconds) after which the token MUST be rejected. Keep access tokens short-lived.'],
  ['nbf', 'Not Before', 'Unix timestamp (seconds) before which the token must not be accepted yet.'],
  ['iat', 'Issued At', 'Unix timestamp (seconds) showing when the token was minted; useful for measuring token age.'],
  ['jti', 'JWT ID', 'Unique identifier for a single token—often a UUID—used to prevent replay attacks or support revocation.'],
];

const ALGORITHMS_TABLE = [
  [
    'HS256 / HS384 / HS512',
    'Symmetric (HMAC-SHA)',
    'Single shared secret',
    'Fast and compact; best only when the same trusted backend both signs and verifies.',
  ],
  [
    'RS256 / RS384 / RS512',
    'Asymmetric (RSA)',
    'Private key signs, public key verifies',
    'Widely supported across OAuth 2.0 / OIDC providers and JWKS endpoints.',
  ],
  [
    'ES256 / ES384 / ES512',
    'Asymmetric (ECDSA)',
    'Private key signs, public key verifies',
    'Smaller signatures and faster verification than RSA with equivalent security.',
  ],
  [
    'EdDSA (Ed25519)',
    'Asymmetric (Edwards-curve)',
    'Private key signs, public key verifies',
    'Modern, deterministic, and resistant to nonce-reuse pitfalls.',
  ],
  [
    'none',
    'Unsigned',
    'No key / empty signature',
    'Dangerous if accepted by mistake—always reject in production authentication.',
  ],
];

const JWS_VS_JWE = [
  ['Format', '3 dot-separated parts (header.payload.signature)', '5 dot-separated parts (header.key.iv.ciphertext.tag)'],
  ['Payload readable without a key?', 'Yes — Base64URL-encoded JSON', 'No — encrypted ciphertext'],
  ['Tamper protection (integrity)?', 'Yes — verified via signature', 'Yes — verified via authentication tag'],
  ['Typical use case', 'OAuth 2.0 access tokens, OIDC ID tokens, SSO', 'Sensitive claims or PII that must stay hidden in transit/logs'],
  ['Supported by this decoder?', 'Yes — full Header, Payload & expiry inspection', 'No — decryption requires the private/secret key'],
];

const USES = [
  [
    'Debugging 401 & 403 API Errors',
    'Paste a failing Bearer token from browser DevTools to immediately check whether exp has passed, whether aud matches your API, or whether a required role/scope claim is missing.',
  ],
  [
    'Inspecting OAuth 2.0 & OIDC Flows',
    'Verify ID tokens and access tokens from Auth0, Firebase, Supabase, Cognito, or Clerk—checking iss, sub, kid, and custom namespace claims in seconds.',
  ],
  [
    'Verifying Token Lifetimes & Clock Skew',
    'Convert raw Unix iat, nbf, and exp integers into readable local timestamps so you can confirm exact expiry windows without manual math.',
  ],
  [
    'Auditing Payloads for Accidental Leaks',
    'Review what your backend is actually placing inside front-channel JWTs so private emails, internal flags, or sensitive PII never slip into readable tokens.',
  ],
];

function Table({head, rows}: {head: string[]; rows: string[][]}) {
  return (
    <div className="mt-5 overflow-x-auto rounded-xl border-2 border-[#A7D3B6]">
      <table className="w-full min-w-[560px] text-left text-[15px]">
        <thead className="bg-[#052E16] text-white">
          <tr>
            {head.map((h) => (
              <th key={h} className="px-4 py-3 font-semibold">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-[#DCFCE7]">
          {rows.map((row) => (
            <tr key={row[0]} className="even:bg-[#F0FDF4]">
              {row.map((cell, i) => (
                <td key={i} className={`px-4 py-3 ${i === 0 ? 'font-bold text-[#052E16]' : ''}`}>
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function JwtDecoderPage() {
  useEffect(() => {
    const url = `${SITE_CONFIG.url}/jwt-decoder`;
    applyPageSeo({
      title: 'JWT Decoder: Inspect Header, Payload & Expiry | VerdiTools',
      description:
        'Decode JSON Web Tokens (JWT) locally in your browser to inspect Header, Payload, RFC 7519 claims, algorithm, and expiration status. Strips Bearer prefix—100% private.',
      path: '/jwt-decoder',
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'WebApplication',
          name: 'VerdiTools JWT Decoder',
          url,
          applicationCategory: 'DeveloperApplication',
          operatingSystem: 'Any',
          description:
            'Free browser-based JWT decoder to inspect Base64URL-encoded Header and Payload JSON, algorithm, and exp/iat/nbf timestamps without uploading tokens.',
          offers: {'@type': 'Offer', price: '0', priceCurrency: 'USD'},
        },
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            {'@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_CONFIG.url}/`},
            {'@type': 'ListItem', position: 2, name: 'Developer Tools', item: `${SITE_CONFIG.url}/categories#developer`},
            {'@type': 'ListItem', position: 3, name: 'JWT Decoder', item: url},
          ],
        },
        {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: FAQS.map((f) => ({
            '@type': 'Question',
            name: f.question,
            acceptedAnswer: {'@type': 'Answer', text: f.answer},
          })),
        },
      ],
    });
  }, []);

  return (
    <main className="bg-[#E8F3EC]">
      <section className="border-b-2 border-[#A7D3B6]">
        <div className="mx-auto max-w-[1100px] px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
          <Breadcrumb
            items={[
              {label: 'Home', href: '/'},
              {label: 'Developer Tools', href: '/categories#developer'},
              {label: 'JWT Decoder'},
            ]}
          />
          <h1 className="font-display text-[clamp(2rem,4vw,3rem)] font-semibold leading-tight text-[#052E16]">
            JWT Decoder: Inspect Header &amp; Payload
          </h1>
          <p className="mb-7 mt-3 max-w-2xl text-base leading-relaxed text-[#374151]">
            Paste any JSON Web Token (with or without a <code>Bearer </code> prefix) to inspect its decoded Header,
            Payload claims, algorithm, and expiration status—100% locally in your browser.
          </p>
          <JwtDecoder />
        </div>
      </section>

      <div className="mx-auto max-w-[1100px] px-4 sm:px-6 lg:px-8">
        <AdPlaceholder slotId="jwt-decoder-below-tool" />
      </div>

      <article className="mx-auto max-w-[860px] space-y-6 px-4 py-12 text-base leading-relaxed text-[#1F2937] sm:px-6">
        <section className={CARD}>
          <h2 className={H2}>What Is a JSON Web Token (JWT)?</h2>
          <p className="mt-4">
            A <strong>JSON Web Token (JWT)</strong>, defined in{' '}
            <a
              href="https://www.rfc-editor.org/rfc/rfc7519"
              target="_blank"
              rel="noopener noreferrer"
              className={LINK}
            >
              RFC 7519
            </a>
            , is a compact, URL-safe string used to pass verified claims—such as a user’s ID, roles, and token
            expiration—between an authentication server and an API or client app. You see JWTs everywhere in OAuth 2.0,
            OpenID Connect (OIDC), Single Sign-On (SSO), and modern REST APIs.
          </p>
          <p className="mt-3">
            A signed JWT consists of three dot-separated segments:{' '}
            <code className="rounded bg-[#F0FDF4] px-2 py-0.5 font-mono text-sm text-[#052E16]">
              header.payload.signature
            </code>
            . Because the first two segments are Base64URL-encoded JSON (not encrypted), you can inspect them locally
            with this decoder in seconds without exposing your token to a third-party server.
          </p>
        </section>

        <section className={CARD}>
          <h2 className={H2}>How to Decode a JWT in 3 Steps</h2>
          <ol className="mt-4 list-decimal space-y-2.5 pl-5">
            <li>
              <strong>Paste your JWT</strong> into the editor above (or click <strong>Try sample</strong> to inspect a
              demo token). Leading <code>Bearer </code> prefixes and line breaks are stripped automatically.
            </li>
            <li>
              <strong>Check the status bar and summary cards:</strong> see at a glance whether the token is expired,
              which signing algorithm (<code>alg</code>) it declares, and its human-readable <strong>Issued at</strong>{' '}
              and <strong>Not before</strong> dates.
            </li>
            <li>
              <strong>Inspect or copy the JSON:</strong> review the pretty-printed <strong>Header</strong> and{' '}
              <strong>Payload</strong> side by side, and click <strong>Copy</strong> on either panel whenever you need
              the formatted JSON.
            </li>
          </ol>
        </section>

        <section className={CARD}>
          <h2 className={H2}>The 3 Parts of a Signed JWT</h2>
          <Table head={['Part', 'Encoding', 'Example', 'Purpose']} rows={ANATOMY_ROWS} />
        </section>

        <section className={CARD}>
          <h2 className={H2}>All 7 Registered JWT Claims (RFC 7519)</h2>
          <p className="mt-4">
            RFC 7519 defines seven standard “registered” claim names so different identity providers and APIs can
            interoperate cleanly. Applications can also add custom claims (like <code>role</code>, <code>scope</code>, or{' '}
            <code>tenant_id</code>) alongside them:
          </p>
          <Table head={['Claim', 'Full name', 'What it means']} rows={CLAIMS_TABLE} />
        </section>

        <section className={CARD}>
          <h2 className={H2}>JWT Signing Algorithms Compared</h2>
          <p className="mt-4">
            The <code>alg</code> field in the JWT Header states how the token was signed. Choosing the right algorithm—
            and enforcing it strictly on the server—is critical:
          </p>
          <Table head={['Algorithm', 'Type', 'Keys', 'When to use']} rows={ALGORITHMS_TABLE} />
        </section>

        <section className={CARD}>
          <h2 className={H2}>JWS (Signed) vs. JWE (Encrypted)</h2>
          <p className="mt-4">
            “JWT” is an umbrella standard that covers both signed tokens (<strong>JWS</strong>) and encrypted tokens (
            <strong>JWE</strong>). Most login and API access tokens are 3-part JWS tokens:
          </p>
          <Table head={['Feature', 'JWS (Signed JWT)', 'JWE (Encrypted JWT)']} rows={JWS_VS_JWE} />
        </section>

        <section className={CARD}>
          <h2 className={H2}>Production JWT Security Checklist (RFC 8725)</h2>
          <p className="mt-4">
            Decoding a token is only for debugging. Before your backend trusts a JWT in production, follow the core
            rules in{' '}
            <a
              href="https://www.rfc-editor.org/info/rfc8725"
              target="_blank"
              rel="noopener noreferrer"
              className={LINK}
            >
              RFC 8725 (JWT Best Current Practices)
            </a>
            :
          </p>
          <ul className="mt-4 list-disc space-y-2.5 pl-5">
            <li>
              <strong>Always verify the signature on the server:</strong> Never read claims from{' '}
              <code>decode()</code> alone to authorize a request—use a battle-tested library’s <code>verify()</code>{' '}
              method with your secret or JWKS public key.
            </li>
            <li>
              <strong>Pin an explicit algorithm allowlist:</strong> Configure your verifier to accept only the exact
              algorithm you issue (such as <code>RS256</code> or <code>ES256</code>) and reject <code>alg: none</code>{' '}
              and algorithm-confusion attacks.
            </li>
            <li>
              <strong>Validate iss, aud, exp, and nbf:</strong> Checking <code>aud</code> prevents a token issued for
              one service from being replayed against another API.
            </li>
            <li>
              <strong>Keep payloads free of secrets and sensitive PII:</strong> Anyone holding a JWS can decode it. Keep
              access tokens short-lived (5–15 minutes) and pair them with rotating refresh tokens.
            </li>
            <li>
              <strong>Store browser tokens carefully:</strong> Prefer <code>HttpOnly</code>, <code>Secure</code>,{' '}
              <code>SameSite</code> cookies over <code>localStorage</code> to limit damage from XSS.
            </li>
          </ul>
        </section>

        <section className={CARD}>
          <h2 className={H2}>Everyday Developer Uses</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {USES.map(([title, body]) => (
              <div key={title} className="rounded-xl border-t-4 border-[#14532D] bg-[#F0FDF4] p-4">
                <h3 className="font-bold text-[#052E16]">{title}</h3>
                <p className="mt-1 text-sm text-[#374151]">{body}</p>
              </div>
            ))}
          </div>
        </section>

        <section className={CARD}>
          <h2 className={H2}>Related Developer Tools</h2>
          <ul className="mt-4 list-disc space-y-2.5 pl-5">
            <li>
              <strong>Encoding or decoding raw Base64URL segments?</strong> Use the{' '}
              <Link href="/base64-tool" className={LINK}>
                Base64 Encoder &amp; Decoder
              </Link>{' '}
              with URL-safe mode.
            </li>
            <li>
              <strong>Validating or sorting a large decoded payload?</strong> Paste the JSON into the{' '}
              <Link href="/json-formatter" className={LINK}>
                JSON Formatter &amp; Validator
              </Link>
              .
            </li>
            <li>
              <strong>Comparing two JWT payloads side by side?</strong> Copy both payloads into the{' '}
              <Link href="/text-diff" className={LINK}>
                Text Diff Checker
              </Link>{' '}
              to spot changed scopes or claims instantly.
            </li>
            <li>
              <strong>Minting unique jti (JWT ID) values?</strong> Generate random RFC 9562 IDs in the{' '}
              <Link href="/uuid-generator" className={LINK}>
                UUID Generator
              </Link>
              .
            </li>
          </ul>
        </section>

        <section className={CARD}>
          <h2 className={H2}>100% Local &amp; Private — Decoded in Your Browser</h2>
          <p className="mt-4">
            Your token never leaves your device. All Base64URL decoding, JSON parsing, and timestamp checks happen
            locally in browser JavaScript with zero network requests. Looking for more private developer tools? Browse{' '}
            <Link href="/all-tools" className={LINK}>
              all free tools on VerdiTools
            </Link>
            .
          </p>
        </section>

        <section className="flex flex-col gap-4 rounded-2xl bg-[#052E16] p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-display text-xl font-semibold text-white">Working with raw Base64URL strings?</h2>
            <p className="mt-1 text-sm text-[#DCFCE7]">
              Encode or decode standard Base64 and RFC 4648 URL-safe Base64URL strings locally in one click.
            </p>
          </div>
          <Link
            href="/base64-tool"
            className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-[#4ADE80] px-6 font-bold text-[#052E16] hover:bg-[#86EFAC]"
          >
            Open Base64 Tool <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </section>

        <section id="faq" className={CARD}>
          <h2 className={`${H2} mb-5`}>Frequently asked questions</h2>
          <FAQ items={FAQS} defaultOpenIndex={0} />
        </section>
      </article>
    </main>
  );
}