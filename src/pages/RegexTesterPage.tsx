import {useEffect} from 'react';
import {ArrowRight} from 'lucide-react';
import {AdPlaceholder} from '../components/AdPlaceholder';
import {Breadcrumb} from '../components/Breadcrumb';
import {FAQ, type FAQItem} from '../components/FAQ';
import {Link} from '../components/Router';
import {RegexTester} from '../features/regex-tester/RegexTester';
import {applyPageSeo} from '../lib/seo';
import {SITE_CONFIG} from '../lib/site';

const H2 = 'border-l-[5px] border-[#166534] pl-3 font-display text-2xl font-semibold text-[#052E16]';
const H3 = 'mt-5 font-display text-lg font-semibold text-[#052E16]';
const CARD = 'rounded-2xl border-2 border-[#A7D3B6] bg-white p-5 shadow-md shadow-[#052E16]/10 sm:p-7';
const LINK = 'font-semibold text-[#14532D] underline underline-offset-2 hover:text-[#052E16]';

const FAQS: FAQItem[] = [
  {
    question: 'Does this Regex Tester upload, store, or log my text or patterns?',
    answer:
      'No. Every regular expression is compiled and executed locally inside your browser using JavaScript’s native RegExp engine. Your log files, sample payloads, and patterns never leave your device.',
  },
  {
    question: 'How do I test a regular expression here—do I include the forward slashes?',
    answer:
      'Enter only the pattern itself without the surrounding /.../ slashes (for example, \\d{4}-\\d{2}-\\d{2} instead of /\\d{4}-\\d{2}-\\d{2}/g), then toggle your flags (g, i, m) below the input box. Matches highlight live as you type.',
  },
  {
    question: 'Which regex flavor does this tester use?',
    answer:
      'It uses your browser’s native JavaScript (ECMAScript) RegExp engine. That means modern JS features like lookbehind (?<=...), named capture groups (?<name>...), and non-capturing groups (?:...) work directly, while PCRE-only or Python-only features such as atomic groups or possessive quantifiers are not supported.',
  },
  {
    question: 'What do the g, i, and m flags do?',
    answer:
      'g (global) finds every match in the text instead of stopping at the first one. i (ignore case) makes uppercase and lowercase letters match interchangeably. m (multiline) makes ^ and $ match the start and end of every individual line rather than only the start and end of the entire text.',
  },
  {
    question: 'How do capture groups ($1, $2) show up in the results?',
    answer:
      'Any sub-pattern wrapped in parentheses (...) creates a capture group. Underneath the highlighted preview, the numbered match list displays the full matched text, its starting character index, and each captured group labeled $1, $2, and so on. Use (?:...) when you want to group tokens without capturing them.',
  },
  {
    question: 'Why does a pattern sometimes freeze or slow down the browser?',
    answer:
      'Nested ambiguous quantifiers—such as (a+)+$ or (.*a){20} tested against a non-matching string—can trigger catastrophic backtracking (ReDoS), where the engine tries millions of combinations. If a tab stalls, reload the page and simplify the pattern using specific character classes instead of nested wildcards.',
  },
  {
    question: 'What is the difference between greedy (+, *) and lazy (+?, *?) quantifiers?',
    answer:
      'Greedy quantifiers match as many characters as possible—for example, <.+> against "<b>hi</b>" matches the entire string from the first < to the last >. Adding ? makes the quantifier lazy (<.+?>), so it stops at the shortest possible match ("<b>" and "</b>" separately).',
  },
  {
    question: 'Why do I need double backslashes (\\\\d) in new RegExp() in JavaScript?',
    answer:
      'When you type \\d into this tester or write a JS regex literal (/\\d+/), one backslash escapes the d. When you build a regex from a quoted JavaScript string (new RegExp("\\\\d+")), the string parser consumes the first backslash first, so you have to double it.',
  },
  {
    question: 'How many matches can be displayed at once?',
    answer:
      'To keep your browser fast on huge inputs, the tester caps output at 500 matches. If more matches exist, the counter shows "500+ matches" so you know the list was truncated.',
  },
  {
    question: 'Is the Regex Tester free to use?',
    answer:
      'Yes. It is completely free with no account, no sign-up, and no usage caps on desktop or mobile.',
  },
];

const FLAG_ROWS = [
  [
    'g (global)',
    'On by default',
    'Finds all matches across the entire text instead of stopping after the first match.',
  ],
  [
    'i (ignore case)',
    'Optional',
    'Matches letters regardless of capitalization ("Error", "ERROR", and "error" all match).',
  ],
  [
    'm (multiline)',
    'Optional',
    'Changes ^ and $ to match the start and end of each line instead of only the whole string.',
  ],
];

const CHEATS_CLASSES = [
  ['.', 'Any single character except a line break'],
  ['\\d  /  \\D', 'Any digit (0–9)  /  Any non-digit'],
  ['\\w  /  \\W', 'Word char (A–Z, a–z, 0–9, _)  /  Non-word char'],
  ['\\s  /  \\S', 'Whitespace (space, tab, newline)  /  Non-whitespace'],
  ['[abc]  /  [^abc]', 'Any character in the set  /  Any character NOT in the set'],
  ['[a-z0-9]', 'Character range (lowercase letters and digits)'],
];

const CHEATS_QUANTIFIERS = [
  ['*', '0 or more times (greedy)'],
  ['+', '1 or more times (greedy)'],
  ['?', '0 or 1 time (optional), or makes * / + lazy (*?, +?)'],
  ['{3}', 'Exactly 3 times'],
  ['{2,5}', 'Between 2 and 5 times ({2,} means 2 or more)'],
  ['a|b', 'Alternation — matches either a or b'],
];

const CHEATS_ANCHORS = [
  ['^  /  $', 'Start / end of string (or start / end of each line with m flag)'],
  ['\\b  /  \\B', 'Word boundary (e.g. \\bcat\\b)  /  Non-word boundary'],
  ['(abc)', 'Capturing group — extracts substring as $1, $2, …'],
  ['(?:abc)', 'Non-capturing group — groups tokens without creating $1'],
  ['(?=abc)  /  (?!abc)', 'Positive / negative lookahead (matches without consuming)'],
  ['(?<=abc)  /  (?<!abc)', 'Positive / negative lookbehind (supported in modern JS)'],
];

const COMMON_PATTERNS = [
  [
    'ISO Date (YYYY-MM-DD)',
    '\\b(\\d{4})-(\\d{2})-(\\d{2})\\b',
    'g',
    'Captures year ($1), month ($2), and day ($3) from logs or forms',
  ],
  [
    'Email address (practical)',
    '[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\\.[A-Za-z]{2,}',
    'g, i',
    'Extracts standard email addresses from text or contact lists',
  ],
  [
    'HTTP / HTTPS URL',
    'https?:\\/\\/[^\\s]+',
    'g, i',
    'Finds web links inside articles, markdown, or server logs',
  ],
  [
    'UUID v4',
    '\\b[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}\\b',
    'g, i',
    'Matches canonical RFC 9562 Version 4 UUIDs',
  ],
  [
    'Hex color (#RGB / #RRGGBB)',
    '#(?:[0-9a-fA-F]{6}|[0-9a-fA-F]{3})\\b',
    'g',
    'Pulls CSS hex colors out of stylesheets or design tokens',
  ],
  [
    'SEO URL slug',
    '^[a-z0-9]+(?:-[a-z0-9]+)*$',
    'm',
    'Validates lowercase hyphenated slugs with no leading, trailing, or double hyphens',
  ],
];

const USES = [
  [
    'Form & Input Validation',
    'Test email, slug, postal code, username, or hex color patterns against both valid and invalid edge cases before deploying to production.',
  ],
  [
    'Extracting Data From Logs & Text',
    'Pull IP addresses, timestamps, order numbers, URLs, or hashtags out of messy text and click Copy matches to grab every hit on its own line.',
  ],
  [
    'Debugging Capture Groups',
    'Verify which sub-expression lands in $1, $2, and $3 before using String.prototype.replace() or URL rewrite rules.',
  ],
  [
    'Learning & Teaching Regex',
    'Click any built-in preset (Emails, URLs, Numbers, Hashtags) and tweak one symbol at a time while watching the green highlights respond live.',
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

export function RegexTesterPage() {
  useEffect(() => {
    const url = `${SITE_CONFIG.url}/regex-tester`;
    applyPageSeo({
      title: 'Regex Tester with Live Highlighting (JavaScript) | VerdiTools',
      description:
        'Test JavaScript regular expressions online with live match highlighting, capture groups ($1, $2), g/i/m flags, presets, and a complete regex cheat sheet. Free and private.',
      path: '/regex-tester',
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'WebApplication',
          name: 'VerdiTools Regex Tester',
          url,
          applicationCategory: 'DeveloperApplication',
          operatingSystem: 'Any',
          description:
            'Free browser-based JavaScript regular expression tester with live match highlighting, character index and capture group breakdown, g/i/m flags, and built-in presets.',
          offers: {'@type': 'Offer', price: '0', priceCurrency: 'USD'},
        },
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            {'@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_CONFIG.url}/`},
            {'@type': 'ListItem', position: 2, name: 'Developer Tools', item: `${SITE_CONFIG.url}/categories#developer`},
            {'@type': 'ListItem', position: 3, name: 'Regex Tester', item: url},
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
              {label: 'Regex Tester'},
            ]}
          />
          <h1 className="font-display text-[clamp(2rem,4vw,3rem)] font-semibold leading-tight text-[#052E16]">
            Regex Tester for JavaScript
          </h1>
          <p className="mb-7 mt-3 max-w-2xl text-base leading-relaxed text-[#374151]">
            Write a regular expression, toggle <code>g</code>, <code>i</code>, and <code>m</code> flags, and inspect
            live highlighted matches, character indexes, and capture groups—100% locally in your browser.
          </p>
          <RegexTester />
        </div>
      </section>

      <div className="mx-auto max-w-[1100px] px-4 sm:px-6 lg:px-8">
        <AdPlaceholder slotId="regex-tester-below-tool" />
      </div>

      <article className="mx-auto max-w-[860px] space-y-6 px-4 py-12 text-base leading-relaxed text-[#1F2937] sm:px-6">
        <section className={CARD}>
          <h2 className={H2}>What Is a JavaScript Regex Tester?</h2>
          <p className="mt-4">
            A <strong>regular expression</strong> (regex) is a compact pattern language for searching, validating, and
            extracting text—whether you are checking an email format, pulling dates out of server logs, or verifying a
            URL slug. Because one misplaced backslash or missing anchor can silently change what matches, guessing a
            pattern inside production code wastes time.
          </p>
          <p className="mt-3">
            This <strong>Regex Tester</strong> runs directly on your browser’s native JavaScript <code>RegExp</code>{' '}
            engine. Every keystroke updates the highlighted preview, total match count, exact character position, and{' '}
            <code>$1</code>/<code>$2</code> capture groups—plus one-click <strong>Copy matches</strong> to extract all
            matched values cleanly.
          </p>
        </section>

        <section className={CARD}>
          <h2 className={H2}>How to Test a Regular Expression in 3 Steps</h2>
          <ol className="mt-4 list-decimal space-y-2.5 pl-5">
            <li>
              <strong>Enter your pattern</strong> (without leading or trailing slashes) or click one of the ready
              presets—<strong>Emails</strong>, <strong>URLs</strong>, <strong>Numbers</strong>, or{' '}
              <strong>Hashtags</strong>—to load a working example immediately.
            </li>
            <li>
              <strong>Toggle flags</strong> (<code>g</code>, <code>i</code>, <code>m</code>) right beneath the pattern
              box to control global matching, case sensitivity, and per-line anchors.
            </li>
            <li>
              <strong>Paste your test text</strong> and inspect the highlighted preview, exact match positions, and
              capture groups. Press <strong>Copy matches</strong> to copy every matched item onto its own line.
            </li>
          </ol>
        </section>

        <section className={CARD}>
          <h2 className={H2}>Regex Flags Explained (g, i, m)</h2>
          <Table head={['Flag', 'Default', 'What it changes']} rows={FLAG_ROWS} />
          <p className="mt-4 text-sm text-[#374151]">
            When copying a working pattern into your own JavaScript code, wrap it in slashes followed by your active
            flags—for example, <code>const re = /\d&#123;4&#125;-\d&#123;2&#125;-\d&#123;2&#125;/g;</code>. See the full{' '}
            <a
              href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Regular_expressions"
              target="_blank"
              rel="noopener noreferrer"
              className={LINK}
            >
              MDN Regular Expressions Guide
            </a>{' '}
            for additional JS flags like <code>s</code> (dotAll), <code>u</code> (Unicode), and <code>v</code>{' '}
            (unicodeSets).
          </p>
        </section>

        <section className={CARD}>
          <h2 className={H2}>JavaScript Regex Cheat Sheet</h2>
          <p className="mt-4">
            Keep these core building blocks handy while writing and debugging patterns:
          </p>

          <h3 className={H3}>Character classes</h3>
          <dl className="mt-3 grid gap-2 sm:grid-cols-2">
            {CHEATS_CLASSES.map(([symbol, meaning]) => (
              <div key={symbol} className="flex gap-3 rounded-xl bg-[#F0FDF4] p-3">
                <dt className="w-28 shrink-0 font-mono text-sm font-bold text-[#052E16]">{symbol}</dt>
                <dd className="text-sm text-[#374151]">{meaning}</dd>
              </div>
            ))}
          </dl>

          <h3 className={H3}>Quantifiers &amp; alternation</h3>
          <dl className="mt-3 grid gap-2 sm:grid-cols-2">
            {CHEATS_QUANTIFIERS.map(([symbol, meaning]) => (
              <div key={symbol} className="flex gap-3 rounded-xl bg-[#F0FDF4] p-3">
                <dt className="w-28 shrink-0 font-mono text-sm font-bold text-[#052E16]">{symbol}</dt>
                <dd className="text-sm text-[#374151]">{meaning}</dd>
              </div>
            ))}
          </dl>

          <h3 className={H3}>Anchors, groups &amp; lookarounds</h3>
          <dl className="mt-3 grid gap-2 sm:grid-cols-2">
            {CHEATS_ANCHORS.map(([symbol, meaning]) => (
              <div key={symbol} className="flex gap-3 rounded-xl bg-[#F0FDF4] p-3">
                <dt className="w-32 shrink-0 font-mono text-sm font-bold text-[#052E16]">{symbol}</dt>
                <dd className="text-sm text-[#374151]">{meaning}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className={CARD}>
          <h2 className={H2}>Ready-to-Test Common Regex Patterns</h2>
          <p className="mt-4">
            Copy any pattern below directly into the input box above and test it against your own edge cases:
          </p>
          <Table head={['Use case', 'Pattern', 'Flags', 'Notes']} rows={COMMON_PATTERNS} />
        </section>

        <section className={CARD}>
          <h2 className={H2}>Avoiding Common Regex Pitfalls</h2>
          <h3 className={H3}>1. Greedy vs. lazy matching</h3>
          <p className="mt-1.5">
            By default, <code>+</code> and <code>*</code> grab as much text as they can. Against{' '}
            <code>&quot;one&quot; and &quot;two&quot;</code>, the greedy pattern <code>&quot;.+&quot;</code> matches the
            entire line as one giant hit. Switching to lazy <code>&quot;.+?&quot;</code> (or negated class{' '}
            <code>&quot;[^&quot;]+&quot;</code>) cleanly matches <code>&quot;one&quot;</code> and{' '}
            <code>&quot;two&quot;</code> separately.
          </p>
          <h3 className={H3}>2. Forgetting ^ and $ anchors during validation</h3>
          <p className="mt-1.5">
            Without anchors, <code>\d&#123;4&#125;</code> matches <code>abc1234xyz</code> because it only looks for
            four digits <em>somewhere</em> inside the string. Wrap full-string validation patterns in <code>^...$</code>{' '}
            so the entire value (or line, with <code>m</code>) must conform.
          </p>
          <h3 className={H3}>3. Catastrophic backtracking (ReDoS)</h3>
          <p className="mt-1.5">
            Avoid nesting unbounded quantifiers over overlapping sets—like <code>(a+)+$</code> or{' '}
            <code>(\w+\s?)+$</code>. On long non-matching inputs, backtracking grows exponentially and can freeze a
            browser tab or Node.js server. Prefer specific character classes (<code>[^,]+</code>) over{' '}
            <code>.*</code>.
          </p>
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
          <h2 className={H2}>Pair With Other Developer &amp; Text Tools</h2>
          <ul className="mt-4 list-disc space-y-2.5 pl-5">
            <li>
              <strong>Testing a UUID validation regex?</strong> Mint fresh test IDs in one click with the{' '}
              <Link href="/uuid-generator" className={LINK}>
                UUID Generator
              </Link>
              .
            </li>
            <li>
              <strong>Deduplicating extracted matches?</strong> Paste your copied matches into the{' '}
              <Link href="/text-sorter" className={LINK}>
                Text Sorter &amp; Duplicate Remover
              </Link>{' '}
              to alphabetize and remove repeats.
            </li>
            <li>
              <strong>Cleaning messy logs before matching?</strong> Strip stray spaces or HTML tags in the{' '}
              <Link href="/text-cleaner" className={LINK}>
                Text Cleaner
              </Link>
              .
            </li>
            <li>
              <strong>Formatting JavaScript code that uses your regex?</strong> Beautify or safely minify scripts in
              the{' '}
              <Link href="/js-formatter" className={LINK}>
                JavaScript Formatter &amp; Minifier
              </Link>
              .
            </li>
          </ul>
        </section>

        <section className={CARD}>
          <h2 className={H2}>100% Local &amp; Private — Runs in Your Browser</h2>
          <p className="mt-4">
            Every regex compiles and runs directly on your own device with zero server uploads. Your logs, customer
            emails, and internal patterns stay completely private. Looking for more browser utilities? Browse{' '}
            <Link href="/all-tools" className={LINK}>
              all free tools on VerdiTools
            </Link>
            .
          </p>
        </section>

        <section className="flex flex-col gap-4 rounded-2xl bg-[#052E16] p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-display text-xl font-semibold text-white">Extracted a list of matches?</h2>
            <p className="mt-1 text-sm text-[#DCFCE7]">
              Sort your copied matches A–Z and remove duplicates in one click with the Text Sorter.
            </p>
          </div>
          <Link
            href="/text-sorter"
            className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-[#4ADE80] px-6 font-bold text-[#052E16] hover:bg-[#86EFAC]"
          >
            Open Text Sorter <ArrowRight size={17} aria-hidden="true" />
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