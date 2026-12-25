export type DefaultAccess = 'allow' | 'disallow';
export type CrawlDelayOption = '' | '5' | '10' | '30';

export interface RobotsConfig {
  defaultAccess: DefaultAccess;
  disallowPaths: string;
  allowPaths: string;
  sitemapUrl: string;
  crawlDelay: CrawlDelayOption;
  blockAiBots: boolean;
}

export interface RobotsPreset {
  id: string;
  label: string;
  config: RobotsConfig;
}

export const AI_BOT_AGENTS = [
  'GPTBot',
  'ChatGPT-User',
  'CCBot',
  'ClaudeBot',
  'Google-Extended',
] as const;

export const DEFAULT_ROBOTS_CONFIG: RobotsConfig = {
  defaultAccess: 'allow',
  disallowPaths: '/admin/\n/private/',
  allowPaths: '',
  sitemapUrl: 'https://example.com/sitemap.xml',
  crawlDelay: '',
  blockAiBots: false,
};

export const ROBOTS_PRESETS: RobotsPreset[] = [
  {
    id: 'allow-all',
    label: 'Allow All',
    config: {
      defaultAccess: 'allow',
      disallowPaths: '',
      allowPaths: '',
      sitemapUrl: 'https://example.com/sitemap.xml',
      crawlDelay: '',
      blockAiBots: false,
    },
  },
  {
    id: 'wordpress',
    label: 'WordPress',
    config: {
      defaultAccess: 'allow',
      disallowPaths: '/wp-admin/\n/wp-includes/\n/?s=',
      allowPaths: '/wp-admin/admin-ajax.php',
      sitemapUrl: 'https://example.com/sitemap_index.xml',
      crawlDelay: '',
      blockAiBots: false,
    },
  },
  {
    id: 'block-ai',
    label: 'Block AI Bots',
    config: {
      defaultAccess: 'allow',
      disallowPaths: '/admin/',
      allowPaths: '',
      sitemapUrl: 'https://example.com/sitemap.xml',
      crawlDelay: '',
      blockAiBots: true,
    },
  },
  {
    id: 'staging',
    label: 'Block All (Staging)',
    config: {
      defaultAccess: 'disallow',
      disallowPaths: '',
      allowPaths: '',
      sitemapUrl: '',
      crawlDelay: '',
      blockAiBots: false,
    },
  },
];

function parsePathLines(raw: string): string[] {
  return raw
    .replace(/\r\n?/g, '\n')
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line.length > 0)
    .map((line) => (line.startsWith('/') ? line : `/${line}`));
}

export function generateRobotsTxt(config: RobotsConfig): string {
  const lines: string[] = [];

  lines.push('User-agent: *');

  if (config.defaultAccess === 'disallow') {
    lines.push('Disallow: /');
  } else {
    const disallowed = parsePathLines(config.disallowPaths);
    const allowed = parsePathLines(config.allowPaths);

    if (disallowed.length === 0 && allowed.length === 0) {
      lines.push('Allow: /');
    } else {
      for (const path of disallowed) {
        lines.push(`Disallow: ${path}`);
      }
      for (const path of allowed) {
        lines.push(`Allow: ${path}`);
      }
    }
  }

  if (config.crawlDelay) {
    lines.push(`Crawl-delay: ${config.crawlDelay}`);
  }

  if (config.blockAiBots && config.defaultAccess === 'allow') {
    lines.push('');
    for (const bot of AI_BOT_AGENTS) {
      lines.push(`User-agent: ${bot}`);
    }
    lines.push('Disallow: /');
  }

  const sitemap = config.sitemapUrl.trim();
  if (sitemap) {
    lines.push('');
    lines.push(`Sitemap: ${sitemap}`);
  }

  return lines.join('\n');
}