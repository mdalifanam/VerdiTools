export type ToolCategoryId = 'text' | 'developer' | 'seo' | 'calculators' | 'image';

export interface ToolCategory {
  id: ToolCategoryId;
  name: string;
  shortName: string;
  description: string;
  iconName: 'FileText' | 'Code2' | 'Globe' | 'Calculator' | 'Image';
}

export interface ToolEntry {
  id: string;
  name: string;
  slug: string;
  href: string;
  categoryId: ToolCategoryId;
  shortLabel: string;
  description: string;
  keywords: string[];
  iconName:
    | 'Image'
    | 'FileText'
    | 'CaseSensitive'
    | 'CalendarClock'
    | 'Sparkles'
    | 'ArrowUpDown'
    | 'FileDiff'
    | 'FlipHorizontal2'
    | 'Braces'
    | 'FileCode'
    | 'Palette'
    | 'Terminal'
    | 'Binary'
    | 'Link2'
    | 'FileCode2'
    | 'Table2'
    | 'Fingerprint'
    | 'Regex'
    | 'KeyRound'
    | 'FilePenLine'
    | 'Tags'
    | 'Search'
    | 'Bot'
    | 'Network'
    | 'BarChart2'
    | 'Blocks'
    | 'Share2'
    | 'ArrowLeftRight'
    | 'Link';
  featured?: boolean;
  addedAt: string;
}

export const TOOL_CATEGORIES: ToolCategory[] = [
  {
    id: 'image',
    name: 'Image Tools',
    shortName: 'Image',
    description: 'Make pictures smaller and ready to share, right in your browser.',
    iconName: 'Image',
  },
  {
    id: 'text',
    name: 'Text Tools',
    shortName: 'Text',
    description: 'Count, analyze, clean, sort, compare, and format writing right in your browser.',
    iconName: 'FileText',
  },
  {
    id: 'developer',
    name: 'Developer Tools',
    shortName: 'Developer',
    description: 'Format, validate, encode, decode, and test code locally in your browser.',
    iconName: 'Code2',
  },
  {
    id: 'seo',
    name: 'SEO Tools',
    shortName: 'SEO',
    description: 'Generate meta tags, preview snippets, and audit on-page SEO locally.',
    iconName: 'Globe',
  },
  {
    id: 'calculators',
    name: 'Calculators',
    shortName: 'Calculators',
    description: 'Clear, instant everyday calculators with zero clutter.',
    iconName: 'Calculator',
  },
];

/**
 * Central scalable tool registry containing only live tools.
 * Add a new entry here when launching a new tool page.
 */
export const TOOLS_REGISTRY: ToolEntry[] = [
  {
    id: 'word-counter',
    name: 'Word Counter',
    slug: 'word-counter',
    href: '/word-counter',
    categoryId: 'text',
    shortLabel: 'Count & readability',
    description: 'Count words, characters, sentences, reading time, readability, and platform limits.',
    keywords: [
      'word counter',
      'word count',
      'online word counter',
      'character counter',
      'character count',
      'sentence counter',
      'paragraph count',
      'reading time',
      'reading time calculator',
      'speaking time',
      'readability',
      'text analyzer',
    ],
    iconName: 'FileText',
    featured: true,
    addedAt: '2026-12-18',
  },
  {
    id: 'case-converter',
    name: 'Case Converter',
    slug: 'case-converter',
    href: '/case-converter',
    categoryId: 'text',
    shortLabel: '12 letter cases',
    description: 'Convert text between Sentence case, Title Case, UPPER, lower, camelCase, snake_case, kebab-case, and more.',
    keywords: [
      'case converter',
      'online case converter',
      'text case converter',
      'uppercase',
      'lowercase',
      'uppercase to lowercase',
      'title case converter',
      'sentence case converter',
      'camel case',
      'pascal case',
      'snake case',
      'kebab case',
      'constant case',
      'capitalize',
    ],
    iconName: 'CaseSensitive',
    addedAt: '2026-12-18',
  },
  {
    id: 'text-cleaner',
    name: 'Text Cleaner & Formatter',
    slug: 'text-cleaner',
    href: '/text-cleaner',
    categoryId: 'text',
    shortLabel: 'Clean & tidy text',
    description: 'Remove extra spaces, blank lines, duplicate lines, HTML tags, and smart quotes.',
    keywords: [
      'text cleaner',
      'text formatter',
      'remove extra spaces',
      'remove blank lines',
      'remove duplicate lines',
      'strip html tags',
      'clean copied text',
      'remove line breaks',
      'normalize quotes',
    ],
    iconName: 'Sparkles',
    addedAt: '2026-12-24',
  },
  {
    id: 'text-sorter',
    name: 'Text Sorter & Duplicate Remover',
    slug: 'text-sorter',
    href: '/text-sorter',
    categoryId: 'text',
    shortLabel: 'Sort & dedupe lists',
    description: 'Sort lines A–Z, Z–A, by length, reverse, or shuffle, and remove duplicate lines.',
    keywords: [
      'text sorter',
      'sort lines',
      'alphabetical sorter',
      'duplicate remover',
      'remove duplicate lines',
      'dedupe list',
      'sort list online',
      'shuffle lines',
      'reverse list',
      'sort by length',
    ],
    iconName: 'ArrowUpDown',
    addedAt: '2026-12-24',
  },
  {
    id: 'text-diff',
    name: 'Text Diff Checker',
    slug: 'text-diff',
    href: '/text-diff',
    categoryId: 'text',
    shortLabel: 'Compare two texts',
    description: 'Compare two texts side by side and highlight added or removed words and lines.',
    keywords: [
      'text diff',
      'diff checker',
      'compare text',
      'text compare',
      'find differences',
      'word diff',
      'line diff',
      'compare two texts',
    ],
    iconName: 'FileDiff',
    addedAt: '2026-12-24',
  },
  {
    id: 'text-reverser',
    name: 'Text Reverser',
    slug: 'text-reverser',
    href: '/text-reverser',
    categoryId: 'text',
    shortLabel: 'Flip text & words',
    description: 'Reverse text backwards, flip word order, mirror each word, or reverse lines in one click.',
    keywords: [
      'text reverser',
      'reverse text',
      'backwards text',
      'flip text',
      'reverse words',
      'reverse lines',
      'mirror text',
      'palindrome checker',
    ],
    iconName: 'FlipHorizontal2',
    addedAt: '2026-12-24',
  },
  {
    id: 'json-formatter',
    name: 'JSON Formatter, Validator & Minifier',
    slug: 'json-formatter',
    href: '/json-formatter',
    categoryId: 'developer',
    shortLabel: 'Format & validate JSON',
    description: 'Format, validate, minify, and sort JSON keys cleanly right in your browser.',
    keywords: [
      'json formatter',
      'json validator',
      'json minifier',
      'json beautifier',
      'pretty print json',
      'validate json',
      'minify json',
      'format json online',
    ],
    iconName: 'Braces',
    addedAt: '2026-12-24',
  },
  {
    id: 'html-formatter',
    name: 'HTML Formatter & Encoder',
    slug: 'html-formatter',
    href: '/html-formatter',
    categoryId: 'developer',
    shortLabel: 'Format, minify & encode',
    description: 'Format messy HTML, minify markup, or encode and decode HTML entities in one click.',
    keywords: [
      'html formatter',
      'html minifier',
      'html beautifier',
      'html encoder',
      'html decoder',
      'html entities',
      'escape html',
      'pretty print html',
    ],
    iconName: 'FileCode',
    addedAt: '2026-12-25',
  },
  {
    id: 'css-formatter',
    name: 'CSS Formatter & Minifier',
    slug: 'css-formatter',
    href: '/css-formatter',
    categoryId: 'developer',
    shortLabel: 'Beautify & minify CSS',
    description: 'Beautify compressed stylesheets or minify CSS for faster page loads in one click.',
    keywords: [
      'css formatter',
      'css minifier',
      'css beautifier',
      'compress css',
      'pretty print css',
      'format stylesheet',
      'minify css online',
    ],
    iconName: 'Palette',
    addedAt: '2026-12-25',
  },
  {
    id: 'js-formatter',
    name: 'JavaScript Formatter & Minifier',
    slug: 'js-formatter',
    href: '/js-formatter',
    categoryId: 'developer',
    shortLabel: 'Format & minify JS',
    description: 'Beautify compressed JavaScript or strip comments and whitespace to minify scripts.',
    keywords: [
      'javascript formatter',
      'js formatter',
      'js minifier',
      'javascript minifier',
      'js beautifier',
      'pretty print js',
      'minify javascript online',
    ],
    iconName: 'Terminal',
    addedAt: '2026-12-25',
  },
  {
    id: 'base64-tool',
    name: 'Base64 Encoder & Decoder',
    slug: 'base64-tool',
    href: '/base64-tool',
    categoryId: 'developer',
    shortLabel: 'Encode & decode Base64',
    description: 'Encode UTF-8 text to Base64 or decode Base64 strings back to plain text instantly.',
    keywords: [
      'base64 encoder',
      'base64 decoder',
      'base64 encode',
      'base64 decode',
      'base64 converter',
      'utf8 base64',
      'url safe base64',
    ],
    iconName: 'Binary',
    addedAt: '2026-12-25',
  },
  {
    id: 'url-encoder',
    name: 'URL Encoder & Decoder',
    slug: 'url-encoder',
    href: '/url-encoder',
    categoryId: 'developer',
    shortLabel: 'Percent-encode links',
    description: 'Percent-encode query parameters or full URLs and decode encoded links cleanly.',
    keywords: [
      'url encoder',
      'url decoder',
      'urlencode',
      'urldecode',
      'percent encoding',
      'encodeuricomponent',
      'decode url online',
    ],
    iconName: 'Link2',
    addedAt: '2026-12-25',
  },
  {
    id: 'xml-formatter',
    name: 'XML Formatter',
    slug: 'xml-formatter',
    href: '/xml-formatter',
    categoryId: 'developer',
    shortLabel: 'Format & validate XML',
    description: 'Validate, format, and minify XML files cleanly right in your browser.',
    keywords: [
      'xml formatter',
      'xml validator',
      'xml beautifier',
      'xml minifier',
      'pretty print xml',
      'format sitemap xml',
      'validate xml online',
    ],
    iconName: 'FileCode2',
    addedAt: '2026-12-25',
  },
  {
    id: 'csv-json-converter',
    name: 'CSV ↔ JSON Converter',
    slug: 'csv-json-converter',
    href: '/csv-json-converter',
    categoryId: 'developer',
    shortLabel: 'Convert CSV & JSON',
    description: 'Convert CSV tables to JSON arrays or JSON objects to CSV in one click.',
    keywords: [
      'csv to json',
      'json to csv',
      'csv converter',
      'json converter',
      'convert csv to json online',
      'convert json to csv online',
    ],
    iconName: 'Table2',
    addedAt: '2026-12-25',
  },
  {
    id: 'uuid-generator',
    name: 'UUID Generator',
    slug: 'uuid-generator',
    href: '/uuid-generator',
    categoryId: 'developer',
    shortLabel: 'Generate UUID v4',
    description: 'Generate cryptographically secure UUID v4 (GUID) identifiers in single or bulk.',
    keywords: [
      'uuid generator',
      'guid generator',
      'uuid v4',
      'random uuid',
      'generate uuid online',
      'bulk uuid generator',
    ],
    iconName: 'Fingerprint',
    addedAt: '2026-12-25',
  },
  {
    id: 'regex-tester',
    name: 'Regex Tester',
    slug: 'regex-tester',
    href: '/regex-tester',
    categoryId: 'developer',
    shortLabel: 'Live regex matches',
    description: 'Test JavaScript regular expressions with live match highlighting and flags.',
    keywords: [
      'regex tester',
      'regular expression tester',
      'regexp',
      'regex match',
      'javascript regex',
      'test regex online',
    ],
    iconName: 'Regex',
    addedAt: '2026-12-25',
  },
  {
    id: 'jwt-decoder',
    name: 'JWT Decoder',
    slug: 'jwt-decoder',
    href: '/jwt-decoder',
    categoryId: 'developer',
    shortLabel: 'Inspect JWT claims',
    description: 'Decode JSON Web Tokens locally to inspect header, payload, and expiration.',
    keywords: [
      'jwt decoder',
      'json web token',
      'decode jwt',
      'jwt inspector',
      'jwt parser',
      'bearer token decoder',
    ],
    iconName: 'KeyRound',
    addedAt: '2026-12-25',
  },
  {
    id: 'markdown-editor',
    name: 'Markdown Editor & Previewer',
    slug: 'markdown-editor',
    href: '/markdown-editor',
    categoryId: 'developer',
    shortLabel: 'Write & preview MD',
    description: 'Write Markdown with live side-by-side preview, copy HTML, or download .md.',
    keywords: [
      'markdown editor',
      'markdown preview',
      'markdown previewer',
      'md to html',
      'readme editor',
      'online markdown editor',
    ],
    iconName: 'FilePenLine',
    addedAt: '2026-12-25',
  },
  {
    id: 'meta-tag-generator',
    name: 'Meta Tag Generator & Analyzer',
    slug: 'meta-tag-generator',
    href: '/meta-tag-generator',
    categoryId: 'seo',
    shortLabel: 'SEO tags & SERP preview',
    description: 'Generate SEO, Open Graph, and Twitter meta tags with Google preview or audit HTML.',
    keywords: [
      'meta tag generator',
      'meta tag analyzer',
      'seo meta tags',
      'serp preview',
      'open graph generator',
      'twitter card generator',
      'meta description length',
      'seo audit tool',
    ],
    iconName: 'Tags',
    addedAt: '2026-12-25',
  },
  {
    id: 'serp-preview',
    name: 'SERP Snippet Preview',
    slug: 'serp-preview',
    href: '/serp-preview',
    categoryId: 'seo',
    shortLabel: 'Google desktop & mobile',
    description: 'Preview how your title, URL, and meta description appear on Google desktop and mobile.',
    keywords: [
      'serp preview',
      'serp snippet preview',
      'google serp simulator',
      'title pixel width',
      'meta description preview',
      'google snippet tool',
      'seo title checker',
    ],
    iconName: 'Search',
    addedAt: '2026-12-25',
  },
  {
    id: 'robots-txt-generator',
    name: 'Robots.txt Generator',
    slug: 'robots-txt-generator',
    href: '/robots-txt-generator',
    categoryId: 'seo',
    shortLabel: 'Build crawler rules',
    description: 'Generate a clean robots.txt file with presets, disallow rules, AI bot blocking, and sitemap.',
    keywords: [
      'robots.txt generator',
      'robots txt',
      'create robots.txt',
      'wordpress robots.txt',
      'block ai bots',
      'seo crawler rules',
      'disallow path generator',
    ],
    iconName: 'Bot',
    addedAt: '2026-12-25',
  },
  {
    id: 'sitemap-generator',
    name: 'XML Sitemap Generator',
    slug: 'sitemap-generator',
    href: '/sitemap-generator',
    categoryId: 'seo',
    shortLabel: 'Create sitemap.xml',
    description: 'Generate a clean, valid sitemap.xml file from your URLs or site paths in one click.',
    keywords: [
      'xml sitemap generator',
      'sitemap generator',
      'create sitemap.xml',
      'sitemap xml maker',
      'seo sitemap tool',
      'google search console sitemap',
    ],
    iconName: 'Network',
    addedAt: '2026-12-25',
  },
  {
    id: 'keyword-density',
    name: 'Keyword Density Checker',
    slug: 'keyword-density',
    href: '/keyword-density',
    categoryId: 'seo',
    shortLabel: '1, 2 & 3-word density',
    description: 'Check keyword frequency and density percentages for 1, 2, and 3-word phrases.',
    keywords: [
      'keyword density checker',
      'keyword density',
      'keyword frequency',
      'seo content analyzer',
      'phrase density',
      'target keyword checker',
      'keyword stuffing checker',
    ],
    iconName: 'BarChart2',
    addedAt: '2026-12-25',
  },
  {
    id: 'schema-generator',
    name: 'Schema Markup Generator',
    slug: 'schema-generator',
    href: '/schema-generator',
    categoryId: 'seo',
    shortLabel: 'JSON-LD structured data',
    description: 'Generate valid JSON-LD schema for Article, FAQ Page, Organization, Local Business, and Product.',
    keywords: [
      'schema markup generator',
      'json-ld generator',
      'structured data generator',
      'faq schema generator',
      'article schema',
      'product schema',
      'local business schema',
      'seo schema tool',
    ],
    iconName: 'Blocks',
    addedAt: '2026-12-25',
  },
  {
    id: 'og-twitter-generator',
    name: 'Open Graph & Twitter Card Generator',
    slug: 'og-twitter-generator',
    href: '/og-twitter-generator',
    categoryId: 'seo',
    shortLabel: 'Social link previews',
    description: 'Generate Open Graph and Twitter Card meta tags with live Facebook, LinkedIn, and X previews.',
    keywords: [
      'open graph generator',
      'twitter card generator',
      'og meta tags',
      'facebook link preview',
      'linkedin share preview',
      'social meta tag generator',
    ],
    iconName: 'Share2',
    addedAt: '2026-12-25',
  },
  {
    id: 'redirect-checker',
    name: 'Redirect Checker',
    slug: 'redirect-checker',
    href: '/redirect-checker',
    categoryId: 'seo',
    shortLabel: 'Trace 301/302 hops',
    description: 'Trace 301/302 redirect chains, detect redirect loops, and inspect HTTP status codes.',
    keywords: [
      'redirect checker',
      '301 redirect checker',
      '302 redirect checker',
      'http status checker',
      'redirect chain analyzer',
      'redirect loop checker',
      'curl header parser',
    ],
    iconName: 'ArrowLeftRight',
    addedAt: '2026-12-25',
  },
  {
    id: 'seo-slug-generator',
    name: 'SEO Slug Generator',
    slug: 'seo-slug-generator',
    href: '/seo-slug-generator',
    categoryId: 'seo',
    shortLabel: 'Clean URL slugs',
    description: 'Turn titles or headings into SEO-friendly URL slugs with single and bulk support.',
    keywords: [
      'seo slug generator',
      'url slug generator',
      'slug maker',
      'permalink generator',
      'clean url generator',
      'bulk slug generator',
    ],
    iconName: 'Link',
    addedAt: '2026-12-25',
  },
  {
    id: 'image-compressor',
    name: 'Image Compressor',
    slug: 'image-compressor',
    href: '/image-compressor',
    categoryId: 'image',
    shortLabel: 'Shrink JPG, PNG & WebP',
    description: 'Compress and resize images in your browser without uploading them.',
    keywords: ['image compressor', 'compress image', 'reduce image size', 'photo size kb', 'jpg compressor'],
    iconName: 'Image',
    addedAt: '2026-12-30',
  },
  {
    id: 'image-resizer',
    name: 'Image Resizer & Cropper',
    slug: 'image-resizer',
    href: '/image-resizer',
    categoryId: 'image',
    shortLabel: 'Crop & resize by pixels',
    description: 'Crop and resize photos to exact pixel sizes in your browser.',
    keywords: ['image resizer', 'crop image', 'resize photo', 'photo 300x300', 'signature 300x80'],
    iconName: 'Image',
    addedAt: '2026-12-30',
  },
  {
    id: 'image-converter',
    name: 'Image Format Converter',
    slug: 'image-converter',
    href: '/image-converter',
    categoryId: 'image',
    shortLabel: 'JPG, PNG & WebP',
    description: 'Convert images between JPG, PNG and WebP in your browser.',
    keywords: ['image converter', 'png to jpg', 'jpg to png', 'webp to jpg', 'convert image format'],
    iconName: 'Image',
    addedAt: '2026-12-31',
  },
  {
    id: 'image-base64',
    name: 'Image to Base64 Converter',
    slug: 'image-base64',
    href: '/image-base64',
    categoryId: 'image',
    shortLabel: 'Image ↔ Base64',
    description: 'Turn images into Base64 and Base64 back into images.',
    keywords: ['image to base64', 'base64 to image', 'data url', 'base64 image decoder'],
    iconName: 'Image',
    addedAt: '2026-12-31',
  },
  {
    id: 'favicon-generator',
    name: 'Favicon Generator',
    slug: 'favicon-generator',
    href: '/favicon-generator',
    categoryId: 'image',
    shortLabel: 'ICO & PNG icons',
    description: 'Create website favicons from text, emoji or an image.',
    keywords: ['favicon generator', 'ico converter', 'png to ico', 'website icon', 'apple touch icon'],
    iconName: 'Image',
    addedAt: '2026-12-31',
  },
  {
    id: 'image-color-picker',
    name: 'Image Color Picker',
    slug: 'image-color-picker',
    href: '/image-color-picker',
    categoryId: 'image',
    shortLabel: 'HEX, RGB & HSL',
    description: 'Pick colour codes from any image or screenshot.',
    keywords: ['image color picker', 'color picker from image', 'hex code from image', 'colour code finder'],
    iconName: 'Image',
    addedAt: '2027-01-01',
  },
  {
    id: 'image-rotator',
    name: 'Image Rotator & Flipper',
    slug: 'image-rotator',
    href: '/image-rotator',
    categoryId: 'image',
    shortLabel: 'Rotate & mirror photos',
    description: 'Rotate, mirror and flip images in your browser.',
    keywords: ['rotate image', 'flip image', 'mirror photo', 'image rotator'],
    iconName: 'Image',
    addedAt: '2027-01-01',
  },
  {
    id: 'age-calculator',
    name: 'Age Calculator',
    slug: 'age-calculator',
    href: '/age-calculator',
    categoryId: 'calculators',
    shortLabel: 'Exact age & milestones',
    description: 'Calculate exact age, next birthday countdown, total days lived, zodiac, and milestones.',
    keywords: [
      'age calculator',
      'calculate age',
      'age calculator by date of birth',
      'how old am i',
      'exact age',
      'age in days',
      'days lived',
      'how many days old am i',
      'next birthday',
      'birthday countdown',
      'zodiac',
      'date of birth',
      'milestone',
    ],
    iconName: 'CalendarClock',
    addedAt: '2026-12-18',
  },
  {
    id: 'percentage-calculator',
    name: 'Percentage & Discount Calculator',
    slug: 'percentage-calculator',
    href: '/percentage-calculator',
    categoryId: 'calculators',
    shortLabel: 'Discount, marks & change',
    description: 'Work out percentages, discounts and percentage change.',
    keywords: ['percentage calculator', 'discount calculator', 'percent of marks', 'percentage increase', 'sale price'],
    iconName: 'CalendarClock',
    addedAt: '2027-01-01',
  },
];

export function getAvailableTools(): ToolEntry[] {
  return TOOLS_REGISTRY;
}

export function getFeaturedTool(): ToolEntry {
  return TOOLS_REGISTRY.find((tool) => tool.featured) || TOOLS_REGISTRY[0];
}

export function getToolsByCategory(categoryId: ToolCategoryId): ToolEntry[] {
  return TOOLS_REGISTRY.filter((tool) => tool.categoryId === categoryId);
}

export function getCategoryById(categoryId: ToolCategoryId): ToolCategory | undefined {
  return TOOL_CATEGORIES.find((cat) => cat.id === categoryId);
}

export function searchTools(query: string): ToolEntry[] {
  const normalized = query.trim().toLowerCase();
  if (!normalized) {
    return TOOLS_REGISTRY;
  }

  return TOOLS_REGISTRY.filter((tool) => {
    const category = getCategoryById(tool.categoryId);
    const haystack = [
      tool.name,
      tool.shortLabel,
      tool.description,
      category?.name ?? '',
      ...tool.keywords,
    ]
      .join(' ')
      .toLowerCase();
    return normalized.split(/\s+/).every((word) => haystack.includes(word));
  }).sort((a, b) => {
    const aStarts = a.name.toLowerCase().startsWith(normalized) ? 0 : 1;
    const bStarts = b.name.toLowerCase().startsWith(normalized) ? 0 : 1;
    return aStarts - bStarts;
  });
}