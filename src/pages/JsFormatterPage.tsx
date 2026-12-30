import {useEffect} from 'react';
import {ArrowRight} from 'lucide-react';
import {AdPlaceholder} from '../components/AdPlaceholder';
import {Breadcrumb} from '../components/Breadcrumb';
import {FAQ, type FAQItem} from '../components/FAQ';
import {Link} from '../components/Router';
import {JsFormatter} from '../features/js-formatter/JsFormatter';
import {applyPageSeo} from '../lib/seo';
import {SITE_CONFIG} from '../lib/site';

const H2 = 'border-l-[5px] border-[#166534] pl-3 font-display text-2xl font-semibold text-[#052E16]';
const H3 = 'mt-5 font-display text-lg font-semibold text-[#052E16]';
const CARD = 'rounded-2xl border-2 border-[#A7D3B6] bg-white p-5 shadow-md shadow-[#052E16]/10 sm:p-7';
const LINK = 'font-semibold text-[#14532D] underline underline-offset-2 hover:text-[#052E16]';

const FAQS: FAQItem[] = [
  {
    question: 'Does this JavaScript Formatter execute or evaluate the code I paste?',
    answer:
      'No. Your JavaScript is only tokenized and rearranged as text—it is never executed with eval() or run in your browser, and nothing is uploaded to a server. That makes it safe for inspecting unfamiliar or third-party scripts.',
  },
  {
    question: 'How do I unminify (beautify) compressed JavaScript?',
    answer:
      'Paste the single-line or compressed script into the left box and choose Format (2 spaces) or Format (4 spaces). The formatted version with clean indentation and line breaks appears immediately on the right.',
  },
  {
    question: 'Can a JavaScript beautifier recover original variable names from minified code?',
    answer:
      'No. Beautifying restores indentation, spacing, and block structure so you can follow the control flow, but if a build tool already shortened calculateTotalPrice to a, those original names are gone unless you have the original source map (.map file).',
  },
  {
    question: 'Why does Minify keep some line breaks instead of putting everything on one line?',
    answer:
      'JavaScript supports Automatic Semicolon Insertion (ASI), meaning many scripts omit semicolons at the end of lines. Collapsing every newline blindly can merge two statements into broken syntax. This minifier parses your script with Acorn and keeps line breaks where needed so code written without semicolons continues to run safely.',
  },
  {
    question: 'Does minifying rename my variables or obfuscate my code?',
    answer:
      'No. It safely removes comments and unnecessary spaces while keeping your variable names, function names, strings, template literals, and regular expressions intact. If you need aggressive identifier mangling and tree-shaking for a large app bundle, use a build tool like esbuild, Terser, or Vite.',
  },
  {
    question: 'Does it preserve strings, template literals, and regular expressions?',
    answer:
      'Yes. Before formatting, the tool parses your script to protect single-quoted strings, double-quoted strings, backtick template literals (including nested ${...} expressions), and /regex/ literals so formatting never corrupts URLs, text messages, or patterns.',
  },
  {
    question: 'Does it check my JavaScript for syntax errors?',
    answer:
      'In Minify mode, the tool parses your code with Acorn (supporting modern ES scripts and ES modules) and displays a clear error message at the top of the output if the script contains a syntax error. Format mode focuses on layout and is not a linter or syntax validator.',
  },
  {
    question: 'Can I format TypeScript or React JSX here?',
    answer:
      'This tool is built for standard JavaScript (ES scripts and ES modules). TypeScript type annotations and JSX tags are not standard JS syntax, so Minify will report a parse error and Format may not indent JSX cleanly.',
  },
  {
    question: 'Does minifying JavaScript protect API keys or secrets?',
    answer:
      'No—neither minification nor obfuscation hides secrets in browser-side JavaScript. Anyone can open DevTools, inspect network requests, or run a minified script through a formatter. Always keep private API keys and credentials on your server.',
  },
  {
    question: 'Is the JavaScript Formatter & Minifier free to use?',
    answer:
      'Yes. It is completely free with no account, no sign-up, and no file-size paywalls on desktop or mobile.',
  },
];

const MODES = [
  [
    'Format (2 spaces)',
    'Compact, readable indentation',
    'The standard style for modern JavaScript, Node.js, browser snippets, and quick code reviews.',
  ],
  [
    'Format (4 spaces)',
    'Wider visual hierarchy',
    'Deeply nested callbacks, conditional blocks, teaching examples, and technical articles.',
  ],
  [
    'Minify',
    'Token-aware comment & space removal',
    'Shrinking standalone scripts, embed widgets, and quick snippets while keeping ASI line breaks safe.',
  ],
];

const COMPARE_CONCEPTS = [
  [
    'Formatting (Beautifying)',
    'Human readability',
    'Adds consistent indentation, spaces, and line breaks',
    'Debugging minified scripts, cleaning pasted code, code reviews',
  ],
  [
    'Minification',
    'Smaller payload & faster load',
    'Strips comments and unneeded whitespace (build tools also shorten names)',
    'Shipping lightweight production scripts and inline widgets',
  ],
  [
    'Obfuscation',
    'Harder reverse engineering',
    'Rewrites control flow, encodes strings, and scrambles identifiers',
    'Protecting client-side licensing or anti-tamper logic (adds runtime overhead)',
  ],
  [
    'HTTP Compression (gzip / Brotli)',
    'Smaller network transfer',
    'Compresses repeated byte sequences over the wire',
    'Always enabled on your web server or CDN alongside minification',
  ],
];

const SAFE_MINIFY_RULES = [
  [
    '// and /* ... */ comments',
    'Removed',
    'Comments are only for humans; stripping them trims file size immediately without affecting execution.',
  ],
  [
    'Spaces around punctuation',
    'Removed safely',
    'Collapses extra spaces around braces, parentheses, commas, and operators while keeping required word boundaries.',
  ],
  [
    'Line breaks (ASI safety)',
    'Preserved where needed',
    'Keeps newlines so scripts written without semicolons do not accidentally merge adjacent statements.',
  ],
  [
    'Strings, templates & /regex/',
    'Preserved verbatim',
    'Never alters text inside quotes, template literals, or regular expressions.',
  ],
  [
    'Shebang (#! /usr/bin/env node)',
    'Preserved',
    'Keeps the leading hashbang line intact when minifying Node.js CLI scripts.',
  ],
];

const USES = [
  [
    'Debugging Minified Scripts',
    'Paste a dense one-line snippet from browser DevTools, a webhook payload, or a third-party embed and expand it with 2 spaces to trace functions and conditions clearly.',
  ],
  [
    'Shrinking Standalone & Inline JS',
    'Use Minify on lightweight vanilla JavaScript widgets, bookmarklets, or WordPress custom scripts and see the exact byte savings before publishing.',
  ],
  [
    'Cleaning Code for Docs & Tutorials',
    'Standardize indentation on copied snippets before pasting them into a blog post, README, or team chat.',
  ],
  [
    'Checking Modern JS Syntax Quickly',
    'Switch to Minify to run a fast Acorn parse check on modern ES scripts or modules—catching stray brackets or broken strings before deploying.',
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

export function JsFormatterPage() {
  useEffect(() => {
    const url = `${SITE_CONFIG.url}/js-formatter`;
    applyPageSeo({
      title: 'JavaScript Formatter & Minifier Online | VerdiTools',
      description:
        'Beautify compressed JavaScript with 2 or 4 spaces or safely minify scripts with Acorn tokenization and live byte savings. Free, fast, and 100% private in your browser.',
      path: '/js-formatter',
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'WebApplication',
          name: 'VerdiTools JavaScript Formatter & Minifier',
          url,
          applicationCategory: 'DeveloperApplication',
          operatingSystem: 'Any',
          description:
            'Free browser-based JavaScript formatter and minifier using Acorn tokenization to beautify unreadable scripts or strip comments and whitespace safely.',
          offers: {'@type': 'Offer', price: '0', priceCurrency: 'USD'},
        },
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            {'@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_CONFIG.url}/`},
            {'@type': 'ListItem', position: 2, name: 'Developer Tools', item: `${SITE_CONFIG.url}/categories#developer`},
            {'@type': 'ListItem', position: 3, name: 'JavaScript Formatter & Minifier', item: url},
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
              {label: 'JavaScript Formatter & Minifier'},
            ]}
          />
          <h1 className="font-display text-[clamp(2rem,4vw,3rem)] font-semibold leading-tight text-[#052E16]">
            JavaScript Formatter and Minifier
          </h1>
          <p className="mb-7 mt-3 max-w-2xl text-base leading-relaxed text-[#374151]">
            Beautify compressed JavaScript with clean 2- or 4-space indentation, or strip comments and extra whitespace
            safely with live byte savings—100% locally in your browser.
          </p>
          <JsFormatter />
        </div>
      </section>

      <div className="mx-auto max-w-[1100px] px-4 sm:px-6 lg:px-8">
        <AdPlaceholder slotId="js-formatter-below-tool" />
      </div>

      <article className="mx-auto max-w-[860px] space-y-6 px-4 py-12 text-base leading-relaxed text-[#1F2937] sm:px-6">
        <section className={CARD}>
          <h2 className={H2}>What Does a JavaScript Formatter &amp; Minifier Do?</h2>
          <p className="mt-4">
            JavaScript in production is usually compressed onto a handful of dense lines so browsers download it
            faster. That is ideal for visitors, but tough when you need to debug a snippet, inspect a third-party
            script, or tidy code copied from an email or issue tracker.
          </p>
          <p className="mt-3">
            This <strong>JavaScript Formatter &amp; Minifier</strong> works in both directions right in your browser.
            Switch to <strong>Format</strong> to expand minified code into clean, indented blocks while protecting
            strings, template literals, and regular expressions. Switch to <strong>Minify</strong> to parse the script
            with a real JavaScript tokenizer (Acorn), strip comments and unnecessary whitespace, and see the exact byte
            count and percentage saved.
          </p>
        </section>

        <section className={CARD}>
          <h2 className={H2}>How to Format or Minify JavaScript in 3 Steps</h2>
          <ol className="mt-4 list-decimal space-y-2.5 pl-5">
            <li>
              <strong>Paste your JavaScript</strong> into the left box (or click <strong>Try sample</strong> to test
              with a compressed function and template literal).
            </li>
            <li>
              <strong>Pick your mode:</strong> choose <strong>Format (2 spaces)</strong> or{' '}
              <strong>Format (4 spaces)</strong> to beautify, or <strong>Minify</strong> to strip comments and extra
              whitespace.
            </li>
            <li>
              <strong>Copy or download</strong> your updated code with <strong>Copy result</strong> or{' '}
              <strong>Download</strong> (saves as <code>script.js</code>).
            </li>
          </ol>
        </section>

        <section className={CARD}>
          <h2 className={H2}>Formatting &amp; Minifying Modes Compared</h2>
          <Table head={['Mode', 'What it does', 'Best used for']} rows={MODES} />
        </section>

        <section className={CARD}>
          <h2 className={H2}>Before and After Example</h2>
          <p className="mt-4">
            Notice how a compressed one-line function expands into readable blocks in <strong>Format (2 spaces)</strong>
            —while keeping template literals and strings completely untouched:
          </p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <div>
              <p className="mb-1.5 text-xs font-bold uppercase tracking-wide text-[#991B1B]">Before (compressed)</p>
              <pre className="overflow-x-auto whitespace-pre-wrap break-all rounded-xl border border-[#FECACA] bg-[#FEF2F2] p-4 font-mono text-xs">
                {'function greet(name){const clean=(name||"Guest").trim();return `Hello, ${clean}!`;}'}
              </pre>
            </div>
            <div>
              <p className="mb-1.5 text-xs font-bold uppercase tracking-wide text-[#14532D]">After (2-space format)</p>
              <pre className="overflow-x-auto whitespace-pre-wrap rounded-xl border border-[#A7D3B6] bg-[#DCFCE7] p-4 font-mono text-xs">
                {'function greet(name) {\n  const clean = (name || "Guest").trim();\n  return `Hello, ${clean}!`;\n}'}
              </pre>
            </div>
          </div>
        </section>

        <section className={CARD}>
          <h2 className={H2}>How Safe Token-Aware Minification Works</h2>
          <p className="mt-4">
            Naive regex-based JavaScript minifiers often break working code—turning <code>a + +b</code> into{' '}
            <code>a++b</code>, stripping <code>//</code> inside <code>https://</code> strings, or breaking scripts that
            omit semicolons. VerdiTools parses your script with <strong>Acorn</strong> before minifying so edge cases
            stay safe:
          </p>
          <Table head={['JavaScript element', 'Action in Minify', 'Why it matters']} rows={SAFE_MINIFY_RULES} />
        </section>

        <section className={CARD}>
          <h2 className={H2}>Formatting vs. Minification vs. Obfuscation</h2>
          <p className="mt-4">
            Developers often mix up minification, obfuscation, and server compression. Each solves a different problem:
          </p>
          <Table head={['Technique', 'Primary goal', 'What it changes', 'When to use it']} rows={COMPARE_CONCEPTS} />
          <h3 className={H3}>One-off snippets vs. production build pipelines</h3>
          <p className="mt-1.5">
            An online formatter and minifier is ideal for quick debugging, standalone scripts, bookmarklets, and CMS
            embeds. For full multi-file web applications, pair it with Prettier in your editor and an automated bundler
            like Vite, esbuild, or Terser so variable mangling, tree-shaking, and source maps happen automatically on
            every build.
          </p>
        </section>

        <section className={CARD}>
          <h2 className={H2}>Common Developer Uses</h2>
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
          <h2 className={H2}>Related Web Developer Tools</h2>
          <ul className="mt-4 list-disc space-y-2.5 pl-5">
            <li>
              <strong>Testing regular expressions in your script?</strong> Highlight matches and capture groups live in
              the{' '}
              <Link href="/regex-tester" className={LINK}>
                Regex Tester
              </Link>
              .
            </li>
            <li>
              <strong>Formatting API data?</strong> Validate, pretty-print, and sort keys in the{' '}
              <Link href="/json-formatter" className={LINK}>
                JSON Formatter &amp; Validator
              </Link>
              .
            </li>
            <li>
              <strong>Cleaning markup and styles alongside JS:</strong> Use the{' '}
              <Link href="/html-formatter" className={LINK}>
                HTML Formatter &amp; Encoder
              </Link>{' '}
              and{' '}
              <Link href="/css-formatter" className={LINK}>
                CSS Formatter &amp; Minifier
              </Link>
              .
            </li>
            <li>
              <strong>Comparing two versions of a script:</strong> Format both with 2 spaces, then inspect changes line
              by line in the{' '}
              <Link href="/text-diff" className={LINK}>
                Text Diff Checker
              </Link>
              .
            </li>
          </ul>
        </section>

        <section className={CARD}>
          <h2 className={H2}>100% Local &amp; Private — Never Executed or Uploaded</h2>
          <p className="mt-4">
            Your JavaScript stays strictly on your own device and is never uploaded, stored, or executed. That makes it
            safe for proprietary code, client projects, and inspecting unfamiliar scripts. Looking for more utilities?
            Browse{' '}
            <Link href="/all-tools" className={LINK}>
              all free tools on VerdiTools
            </Link>
            .
          </p>
        </section>

        <section className="flex flex-col gap-4 rounded-2xl bg-[#052E16] p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-display text-xl font-semibold text-white">Debugging a JavaScript regex?</h2>
            <p className="mt-1 text-sm text-[#DCFCE7]">
              Test regular expressions with live match highlighting, capture groups, and g/i/m flags in your browser.
            </p>
          </div>
          <Link
            href="/regex-tester"
            className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-[#4ADE80] px-6 font-bold text-[#052E16] hover:bg-[#86EFAC]"
          >
            Open Regex Tester <ArrowRight size={17} aria-hidden="true" />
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