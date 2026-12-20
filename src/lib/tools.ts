export type ToolCategoryId = 'text' | 'calculators';

export interface ToolCategory {
  id: ToolCategoryId;
  name: string;
  shortName: string;
  description: string;
  iconName: 'FileText' | 'Calculator';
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
  iconName: 'FileText' | 'CaseSensitive' | 'CalendarClock';
  featured?: boolean;
  addedAt: string;
}

export const TOOL_CATEGORIES: ToolCategory[] = [
  {
    id: 'text',
    name: 'Text Tools',
    shortName: 'Text',
    description: 'Count, analyze, and format writing right in your browser.',
    iconName: 'FileText',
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
    return haystack.includes(normalized);
  }).sort((a, b) => {
    const aStarts = a.name.toLowerCase().startsWith(normalized) ? 0 : 1;
    const bStarts = b.name.toLowerCase().startsWith(normalized) ? 0 : 1;
    return aStarts - bStarts;
  });
}
