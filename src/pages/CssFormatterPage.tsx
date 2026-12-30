import {useEffect} from 'react';
import {ArrowRight} from 'lucide-react';
import {AdPlaceholder} from '../components/AdPlaceholder';
import {Breadcrumb} from '../components/Breadcrumb';
import {FAQ, type FAQItem} from '../components/FAQ';
import {Link} from '../components/Router';
import {CssFormatter} from '../features/css-formatter/CssFormatter';
import {applyPageSeo} from '../lib/seo';
import {SITE_CONFIG} from '../lib/site';

const H2 = 'border-l-[5px] border-[#166534] pl-3 font-display text-2xl font-semibold text-[#052E16]';
const H3 = 'mt-5 font-display text-lg font-semibold text-[#052E16]';
const CARD = 'rounded-2xl border-2 border-[#A7D3B6] bg-white p-5 shadow-md shadow-[#052E16]/10 sm:p-7';
const LINK = 'font-semibold text-[#14532D] underline underline-offset-2 hover:text-[#052E16]';

const FAQS: FAQItem[] = [
  {
    question: 'Does this CSS Formatter upload, store, or log my stylesheet?',
    answer:
      'No. Formatting and minifying run 100% locally inside your browser using JavaScript. Your CSS never leaves your device, so it is safe for client projects, unreleased redesigns, and private stylesheets.',
  },
  {
    question: 'How do I unminify (beautify) compressed CSS?',
    answer:
      'Paste the single-line CSS into the left box and select Format (2 spaces) or Format (4 spaces). Every selector, media query, and property declaration is indented onto its own clean line immediately.',
  },
  {
    question: 'Will minifying CSS change how my website looks?',
    answer:
      'No. Minifying only strips characters browsers ignore—/* ... */ comments, line breaks, extra spaces around punctuation, and the redundant last semicolon before a closing brace. Every selector, property, quoted string, and required space (like descendant selectors and calc() operators) stays intact.',
  },
  {
    question: 'Does it preserve spaces inside calc() expressions and quoted strings?',
    answer:
      'Yes. In CSS, expressions like calc(100% - 20px) require spaces around + and - operators, and strings like content: "Hello world" must keep their exact spacing. The minifier sets quoted strings aside first and leaves arithmetic operator spacing untouched so layouts do not break.',
  },
  {
    question: 'Does it support nested @media, @supports, and @keyframes blocks?',
    answer:
      'Yes. Each opening brace increases the indentation level and each closing brace steps back out, so @media queries, @supports rules, @keyframes animations, and nested blocks stay clearly structured.',
  },
  {
    question: 'Does this tool validate my CSS for syntax errors?',
    answer:
      'No. It reformats layout and whitespace without rewriting property names or fixing missing braces. If a stylesheet is missing a closing } or has a typo in a property name, double-check it in your editor or browser DevTools.',
  },
  {
    question: 'How much smaller does CSS get after minification?',
    answer:
      'Hand-written stylesheets with comments and generous spacing typically shrink by 20% to 40% after minification alone. When served with gzip or Brotli compression on top, total transfer size is often 70% to 80% smaller than the original source. You can see the exact byte count and percentage saved in the Result header.',
  },
  {
    question: 'Should I still minify CSS if my server already uses gzip or Brotli?',
    answer:
      'Yes. Minification and HTTP compression work together. Minified CSS compresses even better over the wire and also gives the browser fewer characters to parse once decompressed—which helps on slower mobile CPUs.',
  },
  {
    question: 'Does it work with SCSS, Sass, or Less files?',
    answer:
      'This tool is built for standard CSS. Because SCSS and Less use braces, basic nesting often indents fine, but preprocessor features like // single-line comments, mixins, and variables are not compiled and // comments can break minified output. Compile SCSS/Less to plain CSS first before minifying.',
  },
  {
    question: 'Is the CSS Formatter & Minifier free to use?',
    answer:
      'Yes. It is completely free with no account, no sign-up, and no file-size paywalls on desktop or mobile.',
  },
];

const MODES = [
  [
    'Format (2 spaces)',
    'Compact, readable indentation',
    'Modern web projects, design systems, Tailwind/custom CSS, and quick DevTools inspection.',
  ],
  [
    'Format (4 spaces)',
    'Wider visual hierarchy',
    'Deeply nested @media queries, @keyframes blocks, and code snippets for articles or reviews.',
  ],
  [
    'Minify',
    'Single-line compressed CSS',
    'Strips comments, newlines, and extra spaces to shrink production stylesheets and inline <style> blocks.',
  ],
];

const MINIFY_RULES = [
  [
    '/* ... */ comments',
    'Removed',
    'Browsers ignore comments; stripping them often accounts for the biggest instant byte savings.',
  ],
  [
    'Line breaks & indentation',
    'Removed',
    'Collapses multi-line rules onto a compact line with zero visual change.',
  ],
  [
    'Spaces around { } ; , > ~ and :',
    'Removed',
    'Turns ".card { padding: 16px; }" into ".card{padding:16px}" cleanly.',
  ],
  [
    'Last semicolon before }',
    'Removed',
    'The final declaration in a CSS block does not require a trailing semicolon.',
  ],
  [
    'Quoted strings ("..." / \'...\')',
    'Preserved verbatim',
    'Keeps font names, URLs, and content: "..." strings untouched.',
  ],
  [
    'Descendant & calc() spaces',
    'Preserved',
    'Keeps spaces in selectors like ".card .title" and math like "calc(100% - 20px)" valid.',
  ],
];

const USES = [
  [
    'Inspecting Minified Production CSS',
    'Paste a compressed stylesheet from DevTools or a third-party theme and format it with 2 spaces so selectors, custom properties, and media queries become readable again.',
  ],
  [
    'Shrinking Inline & Standalone Stylesheets',
    'Switch to Minify before embedding critical CSS in an HTML <style> tag, landing page, or lightweight static site—and check the exact % smaller readout.',
  ],
  [
    'Cleaning Up Before Code Review',
    'Normalize inconsistent indentation and spacing in pasted snippets before sharing them in a pull request, documentation page, or bug report.',
  ],
  [
    'Comparing Two Versions of a Stylesheet',
    'Format both stylesheets with the same indentation here, then compare them line by line in a diff checker so only real style changes stand out.',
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

export function CssFormatterPage() {
  useEffect(() => {
    const url = `${SITE_CONFIG.url}/css-formatter`;
    applyPageSeo({
      title: 'CSS Formatter & Minifier Online | VerdiTools',
      description:
        'Beautify compressed CSS with 2 or 4 spaces or minify stylesheets for faster page loads and see exact byte savings. Free, fast, and 100% private in your browser.',
      path: '/css-formatter',
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'WebApplication',
          name: 'VerdiTools CSS Formatter & Minifier',
          url,
          applicationCategory: 'DeveloperApplication',
          operatingSystem: 'Any',
          description:
            'Free browser-based CSS formatter and minifier to beautify minified stylesheets with 2 or 4 spaces or compress CSS with live byte savings.',
          offers: {'@type': 'Offer', price: '0', priceCurrency: 'USD'},
        },
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            {'@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_CONFIG.url}/`},
            {'@type': 'ListItem', position: 2, name: 'Developer Tools', item: `${SITE_CONFIG.url}/categories#developer`},
            {'@type': 'ListItem', position: 3, name: 'CSS Formatter & Minifier', item: url},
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
              {label: 'CSS Formatter & Minifier'},
            ]}
          />
          <h1 className="font-display text-[clamp(2rem,4vw,3rem)] font-semibold leading-tight text-[#052E16]">
            CSS Formatter and Minifier
          </h1>
          <p className="mb-7 mt-3 max-w-2xl text-base leading-relaxed text-[#374151]">
            Beautify minified CSS with clean 2- or 4-space indentation, or strip comments and whitespace to shrink
            stylesheets before publishing—100% locally in your browser.
          </p>
          <CssFormatter />
        </div>
      </section>

      <div className="mx-auto max-w-[1100px] px-4 sm:px-6 lg:px-8">
        <AdPlaceholder slotId="css-formatter-below-tool" />
      </div>

      <article className="mx-auto max-w-[860px] space-y-6 px-4 py-12 text-base leading-relaxed text-[#1F2937] sm:px-6">
        <section className={CARD}>
          <h2 className={H2}>What Does a CSS Formatter &amp; Minifier Do?</h2>
          <p className="mt-4">
            Readable CSS and fast production CSS have opposite goals. While you are writing or debugging a layout, you
            want consistent indentation, one declaration per line, and clear nesting inside <code>@media</code> and{' '}
            <code>@keyframes</code> blocks. When you ship that stylesheet to visitors, every extra space, line break,
            and comment is wasted weight.
          </p>
          <p className="mt-3">
            This <strong>CSS Formatter &amp; Minifier</strong> lets you switch between both in a single click. Paste
            any stylesheet on the left, choose <strong>Format (2 spaces)</strong>, <strong>Format (4 spaces)</strong>,
            or <strong>Minify</strong>, and get the updated output live on the right along with its exact byte size and
            percentage saved.
          </p>
        </section>

        <section className={CARD}>
          <h2 className={H2}>How to Format or Minify CSS in 3 Steps</h2>
          <ol className="mt-4 list-decimal space-y-2.5 pl-5">
            <li>
              <strong>Paste your CSS</strong> into the <strong>Your CSS</strong> box on the left (or click{' '}
              <strong>Try sample</strong> to test with a card and media-query snippet).
            </li>
            <li>
              <strong>Pick your mode:</strong> select <strong>Format (2 spaces)</strong> or{' '}
              <strong>Format (4 spaces)</strong> to beautify compressed CSS, or <strong>Minify</strong> to compress it.
            </li>
            <li>
              <strong>Copy or download</strong> the result using <strong>Copy result</strong> or{' '}
              <strong>Download</strong> (saves directly as <code>style.css</code>).
            </li>
          </ol>
        </section>

        <section className={CARD}>
          <h2 className={H2}>Formatting &amp; Minifying Modes Compared</h2>
          <Table head={['Mode', 'Output style', 'Best used for']} rows={MODES} />
        </section>

        <section className={CARD}>
          <h2 className={H2}>Before and After Example</h2>
          <p className="mt-4">
            Here is how a readable stylesheet with comments and nested media queries compresses in{' '}
            <strong>Minify</strong> mode—and expands right back when you switch to <strong>Format</strong>:
          </p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <div>
              <p className="mb-1.5 text-xs font-bold uppercase tracking-wide text-[#052E16]">Formatted (readable)</p>
              <pre className="overflow-x-auto whitespace-pre-wrap rounded-xl border border-[#A7D3B6] bg-[#F0FDF4] p-4 font-mono text-xs">
                {`/* Card component */\n.card {\n  padding: 16px;\n  color: #052e16;\n}\n\n@media (max-width: 640px) {\n  .card {\n    padding: 12px;\n  }\n}`}
              </pre>
            </div>
            <div>
              <p className="mb-1.5 text-xs font-bold uppercase tracking-wide text-[#14532D]">Minified (production)</p>
              <pre className="overflow-x-auto whitespace-pre-wrap break-all rounded-xl border border-[#A7D3B6] bg-[#DCFCE7] p-4 font-mono text-xs">
                {'.card{padding:16px;color:#052e16}@media (max-width:640px){.card{padding:12px}}'}
              </pre>
            </div>
          </div>
        </section>

        <section className={CARD}>
          <h2 className={H2}>What CSS Minification Removes (and Keeps Safe)</h2>
          <p className="mt-4">
            Safe CSS minification strips only non-functional characters while protecting everything the browser’s CSS
            parser actually depends on:
          </p>
          <Table head={['CSS element', 'Action in Minify', 'Why']} rows={MINIFY_RULES} />
        </section>

        <section className={CARD}>
          <h2 className={H2}>Why CSS Minification Matters for Page Speed &amp; Core Web Vitals</h2>
          <p className="mt-4">
            Unlike images or deferred scripts, external CSS in the document <code>&lt;head&gt;</code> is{' '}
            <strong>render-blocking by default</strong>. A browser pauses painting the page until it finishes
            downloading and parsing your stylesheets into the CSSOM.
          </p>
          <h3 className={H3}>Faster First Contentful Paint (FCP) &amp; LCP</h3>
          <p className="mt-1.5">
            Trimming 20% to 40% of raw characters from a stylesheet reduces both network transfer time and client-side
            parse time—helping pages paint sooner on slower mobile connections and low-power devices.
          </p>
          <h3 className={H3}>Minification + gzip / Brotli work together</h3>
          <p className="mt-1.5">
            Even when your host or CDN serves files with gzip or Brotli compression, minifying first still pays off:
            fewer redundant tokens produce a smaller compressed file over the network and less text for the browser to
            parse after decompression.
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
          <h2 className={H2}>Best Practices for Working With CSS</h2>
          <ul className="mt-4 list-disc space-y-2.5 pl-5">
            <li>
              <strong>Always keep your readable source file:</strong> Edit the formatted version in your repository and
              publish the minified copy (for example, <code>style.min.css</code>). Comments removed during minification
              cannot be recovered automatically.
            </li>
            <li>
              <strong>Automate minification in large projects:</strong> For quick one-off fixes, static sites, or
              WordPress custom CSS, this browser tool is instant. For full app builds, tools like Lightning CSS,
              esbuild, or cssnano automate minification and source maps on every deploy.
            </li>
            <li>
              <strong>Keep license headers if required:</strong> If you minify third-party MIT/Apache CSS, remember to
              preserve any required attribution notice at the top of the file.
            </li>
            <li>
              <strong>Pair with your other frontend files:</strong> Clean markup in the{' '}
              <Link href="/html-formatter" className={LINK}>
                HTML Formatter &amp; Encoder
              </Link>
              , tidy scripts in the{' '}
              <Link href="/js-formatter" className={LINK}>
                JavaScript Formatter &amp; Minifier
              </Link>
              , or compare two formatted stylesheets in the{' '}
              <Link href="/text-diff" className={LINK}>
                Text Diff Checker
              </Link>
              .
            </li>
          </ul>
        </section>

        <section className={CARD}>
          <h2 className={H2}>100% Local &amp; Private — Runs in Your Browser</h2>
          <p className="mt-4">
            Everything runs directly on your own device with zero server uploads. Your stylesheets, theme overrides,
            and client prototypes stay private. Need another developer utility? Browse{' '}
            <Link href="/all-tools" className={LINK}>
              all free tools on VerdiTools
            </Link>
            .
          </p>
        </section>

        <section className="flex flex-col gap-4 rounded-2xl bg-[#052E16] p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-display text-xl font-semibold text-white">Working on JavaScript files next?</h2>
            <p className="mt-1 text-sm text-[#DCFCE7]">
              Beautify compressed JavaScript or strip comments and whitespace to minify scripts locally.
            </p>
          </div>
          <Link
            href="/js-formatter"
            className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-[#4ADE80] px-6 font-bold text-[#052E16] hover:bg-[#86EFAC]"
          >
            Open JS Formatter <ArrowRight size={17} aria-hidden="true" />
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