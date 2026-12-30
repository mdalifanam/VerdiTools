import {useEffect} from 'react';
import {ArrowRight} from 'lucide-react';
import {AdPlaceholder} from '../components/AdPlaceholder';
import {Breadcrumb} from '../components/Breadcrumb';
import {FAQ, type FAQItem} from '../components/FAQ';
import {Link} from '../components/Router';
import {TextCleaner} from '../features/text-cleaner/TextCleaner';
import {applyPageSeo} from '../lib/seo';
import {SITE_CONFIG} from '../lib/site';

const H2 = 'border-l-[5px] border-[#166534] pl-3 font-display text-2xl font-semibold text-[#052E16]';
const H3 = 'mt-5 font-display text-lg font-semibold text-[#052E16]';
const CARD = 'rounded-2xl border-2 border-[#A7D3B6] bg-white p-5 shadow-md shadow-[#052E16]/10 sm:p-7';
const LINK = 'font-semibold text-[#14532D] underline underline-offset-2 hover:text-[#052E16]';

const FAQS: FAQItem[] = [
  {
    question: 'Does the Text Cleaner upload, store, or log my text?',
    answer:
      'No. All text cleaning runs locally inside your browser using JavaScript. Nothing is uploaded to a server or saved anywhere, so it is safe for private notes, client documents, email lists, and unpublished drafts.',
  },
  {
    question: 'How do I remove extra spaces and blank lines?',
    answer:
      'Both Remove extra spaces and Remove blank lines are switched on by default. Just paste your text into the left box and the cleaned version appears immediately on the right—no button click needed.',
  },
  {
    question: 'How do I fix broken lines copied from a PDF?',
    answer:
      'Turn on Remove line breaks. PDF files store text line by line, which causes awkward mid-sentence wraps when you paste into Word or Google Docs. Removing line breaks merges the text into one clean flow, and you can press Enter where you want real paragraphs.',
  },
  {
    question: 'How does Remove duplicate lines work?',
    answer:
      'It scans your text from top to bottom, keeps the first copy of each line, and removes repeated lines below it. Matching is case-insensitive, so "Apple" and "apple" count as duplicates and only the first one is kept.',
  },
  {
    question: 'Can it strip HTML tags from web copy or CMS exports?',
    answer:
      'Yes. Turn on Remove HTML tags to strip markup like <p>, <div>, <span>, <a>, <script>, and <style> while decoding common HTML entities such as &nbsp;, &amp;, &lt;, &gt;, &quot;, and &#39;. Note that it is designed for tidying copied text into plain text, not as a security sanitizer for untrusted HTML.',
  },
  {
    question: 'What does Fix smart quotes actually replace?',
    answer:
      'Word processors like Microsoft Word and Google Docs convert straight quotes into curly “smart” quotes, turn hyphens into en-dashes (–) or em-dashes (—), replace three dots with a single ellipsis character (…), and insert non-breaking spaces. Turning on Fix smart quotes converts all of those back into plain keyboard ASCII characters that will not break code, CSV files, or database imports.',
  },
  {
    question: 'Can I combine multiple cleaning options at the same time?',
    answer:
      'Yes. Tick as many checkboxes as you need. The cleaner runs them in a logical order—stripping HTML and fixing smart quotes first, then collapsing extra spaces, removing blank lines, removing duplicates, and finally joining line breaks if selected.',
  },
  {
    question: 'Why does text copied from websites still have weird gaps after pasting?',
    answer:
      'Web pages and PDFs often contain non-breaking spaces (Unicode U+00A0) or tab characters instead of regular spaces. Turning on both Remove extra spaces and Fix smart quotes converts non-breaking spaces to normal spaces and collapses every double gap cleanly.',
  },
  {
    question: 'Will this tool also sort my list alphabetically?',
    answer:
      'The Text Cleaner keeps your original line order while removing clutter and duplicates. If you want to sort lines A–Z, Z–A, by length, or shuffle them randomly, open our Text Sorter & Duplicate Remover right after cleaning.',
  },
  {
    question: 'Is there a character limit, and is the Text Cleaner free?',
    answer:
      'There is no artificial character limit, no account, and no paywall. Because everything runs locally on your device, even long articles and multi-thousand-line lists clean almost instantly on desktop or mobile.',
  },
];

const OPTION_ROWS = [
  [
    'Remove extra spaces',
    'On by default',
    'Trims leading and trailing spaces on every line and collapses multiple spaces or tabs into a single space.',
  ],
  [
    'Remove blank lines',
    'On by default',
    'Deletes empty lines and whitespace-only lines between paragraphs or list entries.',
  ],
  [
    'Remove line breaks',
    'Optional',
    'Joins every line into one continuous paragraph separated by single spaces—ideal for PDF copy-paste.',
  ],
  [
    'Remove duplicate lines',
    'Optional',
    'Keeps the first occurrence of each line and removes repeated copies below it (case-insensitive).',
  ],
  [
    'Remove HTML tags',
    'Optional',
    'Strips HTML markup, script/style blocks, and decodes basic entities (&amp;, &nbsp;, &quot;) into plain text.',
  ],
  [
    'Fix smart quotes',
    'Optional',
    'Converts curly quotes (“ ” ‘ ’), em/en dashes (— –), ellipses (…), and non-breaking spaces into plain ASCII.',
  ],
];

const CHARACTER_MAP = [
  ['Curly double quotes', '“ ” „ ‟', '" (straight double quote)', 'Breaks JSON, CSV, and code strings'],
  ['Curly single quotes / apostrophes', '‘ ’ ‚ ‛', "' (straight apostrophe)", 'Causes syntax errors in SQL and JS'],
  ['En-dash & em-dash', '–  —', '- (standard hyphen)', 'Often mangled in plain-text forms'],
  ['Ellipsis character', '…', '... (three periods)', 'Displays inconsistently in legacy systems'],
  ['Non-breaking space', 'U+00A0 (&nbsp;)', 'Regular space', 'Causes invisible mismatch in spreadsheets'],
];

const USES = [
  [
    'Text copied from a PDF',
    'PDFs wrap every visual line with a hard line break. Turn on Remove line breaks and Remove extra spaces to turn choppy fragments back into smooth paragraphs.',
  ],
  [
    'Emails, Slack & chat transcripts',
    'Strip awkward indentation, double spaces, and triple blank lines before pasting notes into a report, ticket, or shared doc.',
  ],
  [
    'Web pages & CMS exports',
    'Turn on Remove HTML tags to strip stray <div>, <p>, and &nbsp; entities when moving content out of WordPress, Notion, or email templates.',
  ],
  [
    'Spreadsheets, CSVs & keyword lists',
    'Turn on Remove duplicate lines and Fix smart quotes before importing names, URLs, or SEO keywords into Excel, Google Sheets, or a CRM.',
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

export function TextCleanerPage() {
  useEffect(() => {
    const url = `${SITE_CONFIG.url}/text-cleaner`;
    applyPageSeo({
      title: 'Text Cleaner: Remove Extra Spaces & Line Breaks | VerdiTools',
      description:
        'Clean messy text online in one click. Remove extra spaces, blank lines, PDF line breaks, duplicate lines, HTML tags, and smart quotes locally in your browser.',
      path: '/text-cleaner',
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'WebApplication',
          name: 'VerdiTools Text Cleaner & Formatter',
          url,
          applicationCategory: 'UtilitiesApplication',
          operatingSystem: 'Any',
          description:
            'Free browser-based text cleaner to remove extra spaces, blank lines, line breaks, duplicate lines, HTML tags, and smart quotes instantly.',
          offers: {'@type': 'Offer', price: '0', priceCurrency: 'USD'},
        },
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            {'@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_CONFIG.url}/`},
            {'@type': 'ListItem', position: 2, name: 'Text Tools', item: `${SITE_CONFIG.url}/categories#text`},
            {'@type': 'ListItem', position: 3, name: 'Text Cleaner & Formatter', item: url},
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
              {label: 'Text Tools', href: '/categories#text'},
              {label: 'Text Cleaner & Formatter'},
            ]}
          />
          <h1 className="font-display text-[clamp(2rem,4vw,3rem)] font-semibold leading-tight text-[#052E16]">
            Text Cleaner: Remove Extra Spaces and Line Breaks
          </h1>
          <p className="mb-7 mt-3 max-w-2xl text-base leading-relaxed text-[#374151]">
            Paste messy text from PDFs, emails, Word docs, or web pages and get a clean, ready-to-use copy live—no
            uploads, no sign-up.
          </p>
          <TextCleaner />
        </div>
      </section>

      <div className="mx-auto max-w-[1100px] px-4 sm:px-6 lg:px-8">
        <AdPlaceholder slotId="text-cleaner-below-tool" />
      </div>

      <article className="mx-auto max-w-[860px] space-y-6 px-4 py-12 text-base leading-relaxed text-[#1F2937] sm:px-6">
        <section className={CARD}>
          <h2 className={H2}>What Is an Online Text Cleaner?</h2>
          <p className="mt-4">
            Copy-pasting text between apps almost always leaves invisible mess behind. A paragraph lifted from a PDF
            arrives chopped into short, broken lines. Notes copied from a webpage carry hidden HTML tags and
            non-breaking spaces. Text pasted from Microsoft Word brings curly “smart” quotes that break CSV uploads,
            JSON payloads, and code snippets.
          </p>
          <p className="mt-3">
            This <strong>Text Cleaner &amp; Formatter</strong> fixes all of those problems in one place. Paste your
            rough text on the left, tick the cleanup rules you need, and watch the clean output update live on the
            right—ready to copy or download as a plain <code>.txt</code> file.
          </p>
        </section>

        <section className={CARD}>
          <h2 className={H2}>How to Clean Messy Text in 3 Steps</h2>
          <ol className="mt-4 list-decimal space-y-2.5 pl-5">
            <li>
              <strong>Paste your text</strong> into the <strong>Your messy text</strong> box on the left (or click{' '}
              <strong>Try sample</strong> to test how all six options work together).
            </li>
            <li>
              <strong>Choose your cleaning options</strong> at the top. <strong>Remove extra spaces</strong> and{' '}
              <strong>Remove blank lines</strong> are already active so common spacing clutter disappears right away.
            </li>
            <li>
              <strong>Copy or download</strong> the cleaned result from the right panel using{' '}
              <strong>Copy clean text</strong> or <strong>Download</strong>.
            </li>
          </ol>
        </section>

        <section className={CARD}>
          <h2 className={H2}>What Each Cleaning Option Does</h2>
          <p className="mt-4">
            Every checkbox targets a specific kind of formatting clutter. You can use a single option on its own or
            combine several at once:
          </p>
          <Table head={['Option', 'Default', 'What it fixes']} rows={OPTION_ROWS} />
        </section>

        <section className={CARD}>
          <h2 className={H2}>Before and After Examples</h2>
          <p className="mt-4">
            Here is what happens when you clean a typical snippet copied from a PDF or web page with extra spaces,
            empty lines, HTML tags, and repeated entries:
          </p>

          <h3 className={H3}>1. Extra spaces &amp; blank lines</h3>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <div>
              <p className="mb-1.5 text-xs font-bold uppercase tracking-wide text-[#991B1B]">Before (messy)</p>
              <pre className="whitespace-pre-wrap rounded-xl border border-[#FECACA] bg-[#FEF2F2] p-4 text-sm">
                {'   Meeting   notes  \n\n\n   Send the   final   report   '}
              </pre>
            </div>
            <div>
              <p className="mb-1.5 text-xs font-bold uppercase tracking-wide text-[#14532D]">After (clean)</p>
              <pre className="whitespace-pre-wrap rounded-xl border border-[#A7D3B6] bg-[#DCFCE7] p-4 text-sm">
                {'Meeting notes\nSend the final report'}
              </pre>
            </div>
          </div>

          <h3 className={H3}>2. HTML tags &amp; smart quotes</h3>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <div>
              <p className="mb-1.5 text-xs font-bold uppercase tracking-wide text-[#991B1B]">Before (web / Word copy)</p>
              <pre className="whitespace-pre-wrap rounded-xl border border-[#FECACA] bg-[#FEF2F2] p-4 text-sm">
                {'<p>Fast &amp; “simple” tools — ready…</p>'}
              </pre>
            </div>
            <div>
              <p className="mb-1.5 text-xs font-bold uppercase tracking-wide text-[#14532D]">After (plain ASCII)</p>
              <pre className="whitespace-pre-wrap rounded-xl border border-[#A7D3B6] bg-[#DCFCE7] p-4 text-sm">
                {'Fast & "simple" tools - ready...'}
              </pre>
            </div>
          </div>
        </section>

        <section className={CARD}>
          <h2 className={H2}>Smart Quotes &amp; Hidden Characters Fixed Automatically</h2>
          <p className="mt-4">
            If you have ever pasted a headline from Google Docs into a CSV, JSON file, or code editor and hit an
            unexpected syntax error, typographic punctuation is usually the culprit. Enabling{' '}
            <strong>Fix smart quotes</strong> normalizes these characters in one pass:
          </p>
          <Table
            head={['Character type', 'Original', 'Replaced with', 'Why it matters']}
            rows={CHARACTER_MAP}
          />
        </section>

        <section className={CARD}>
          <h2 className={H2}>When Is a Text Cleaner Most Useful?</h2>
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
          <h2 className={H2}>Quick Tips for Cleaner Copy-Paste Workflows</h2>
          <ul className="mt-4 list-disc space-y-2.5 pl-5">
            <li>
              <strong>Fixing multi-paragraph PDFs:</strong> If your PDF has several paragraphs, clean one paragraph at a
              time with <strong>Remove line breaks</strong>, or clean the whole block and press Enter where new
              paragraphs begin.
            </li>
            <li>
              <strong>Cleaning lists before sorting:</strong> Run messy lists through the Text Cleaner with{' '}
              <strong>Remove extra spaces</strong> and <strong>Remove duplicate lines</strong> first, then sort them
              alphabetically in the{' '}
              <Link href="/text-sorter" className={LINK}>
                Text Sorter &amp; Duplicate Remover
              </Link>
              .
            </li>
            <li>
              <strong>Preparing text for SEO or publishing:</strong> After stripping clutter, check your exact length
              and readability in the{' '}
              <Link href="/word-counter" className={LINK}>
                Word Counter
              </Link>{' '}
              or standardize headline capitalization in the{' '}
              <Link href="/case-converter" className={LINK}>
                Case Converter
              </Link>
              .
            </li>
            <li>
              <strong>Comparing before and after:</strong> Need to verify exactly what changed between two versions of a
              draft? Drop both into the{' '}
              <Link href="/text-diff" className={LINK}>
                Text Diff Checker
              </Link>
              .
            </li>
          </ul>
        </section>

        <section className={CARD}>
          <h2 className={H2}>100% Private — Cleaned Locally in Your Browser</h2>
          <p className="mt-4">
            Every rule runs directly inside your browser on your own device. Your text is never uploaded, stored, or
            shared with any server, so you can clean confidential drafts, customer emails, and internal documentation
            with complete peace of mind. Looking for more utilities? Browse{' '}
            <Link href="/all-tools" className={LINK}>
              all free tools on VerdiTools
            </Link>
            .
          </p>
        </section>

        <section className="flex flex-col gap-4 rounded-2xl bg-[#052E16] p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-display text-xl font-semibold text-white">Need to sort lines or remove duplicates?</h2>
            <p className="mt-1 text-sm text-[#DCFCE7]">
              Order lists A–Z, Z–A, by length, or shuffle them randomly in one click.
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