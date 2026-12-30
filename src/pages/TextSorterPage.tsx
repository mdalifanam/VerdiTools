import {useEffect} from 'react';
import {ArrowRight} from 'lucide-react';
import {AdPlaceholder} from '../components/AdPlaceholder';
import {Breadcrumb} from '../components/Breadcrumb';
import {FAQ, type FAQItem} from '../components/FAQ';
import {Link} from '../components/Router';
import {TextSorter} from '../features/text-sorter/TextSorter';
import {applyPageSeo} from '../lib/seo';
import {SITE_CONFIG} from '../lib/site';

const H2 = 'border-l-[5px] border-[#166534] pl-3 font-display text-2xl font-semibold text-[#052E16]';
const H3 = 'mt-5 font-display text-lg font-semibold text-[#052E16]';
const CARD = 'rounded-2xl border-2 border-[#A7D3B6] bg-white p-5 shadow-md shadow-[#052E16]/10 sm:p-7';
const LINK = 'font-semibold text-[#14532D] underline underline-offset-2 hover:text-[#052E16]';

const FAQS: FAQItem[] = [
  {
    question: 'Does this Text Sorter upload, log, or save my list?',
    answer:
      'No. All sorting, duplicate removal, and shuffling happen locally inside your browser using JavaScript. Your data never leaves your device, so it is safe for customer email lists, internal URLs, student rosters, and private notes.',
  },
  {
    question: 'How do I alphabetize a list and remove duplicates at the same time?',
    answer:
      'Paste your items into the left box with one entry per line. A → Z, Remove duplicates, Remove blank lines, and Ignore case are all enabled by default, so your alphabetized, deduplicated list appears immediately on the right.',
  },
  {
    question: 'Which copy is kept when duplicate lines are removed?',
    answer:
      'The first occurrence of each line is always kept, and any repeated copies below it are removed. If Ignore case (A = a) is ticked, "Apple" and "apple" count as duplicates and whichever appeared first keeps its original capitalization.',
  },
  {
    question: 'Does A → Z sorting handle numbers like Item 2 and Item 10 properly?',
    answer:
      'Yes. Alphabetical sorting uses natural numeric ordering, so "Item 2" appears before "Item 10" instead of sorting strictly digit by digit ("Item 10" before "Item 2"). For negative numbers or complex decimals, always double-check the output.',
  },
  {
    question: 'What happens to extra spaces at the start or end of a line?',
    answer:
      'Leading and trailing spaces on every line are trimmed automatically before comparing for duplicates or sorting. That way "apple" and "  apple  " are recognized as the exact same item instead of slipping through as two separate lines.',
  },
  {
    question: 'How do I shuffle a list randomly more than once?',
    answer:
      'Click the Shuffle button in the sort bar. A Shuffle again button appears right beside it—click it as many times as you like to generate a fresh randomized order for quizzes, presentation slots, or casual draws.',
  },
  {
    question: 'Can I sort lines by character length instead of alphabetically?',
    answer:
      'Yes. Pick Shortest first to bring the briefest lines to the top (handy for spotting short keywords, domain names, or concise titles), or Longest first to surface entries that might exceed a character limit. Ties are broken alphabetically.',
  },
  {
    question: 'Can I remove duplicates without sorting alphabetically?',
    answer:
      'Because one of the six sort modes is always active, the quickest workaround is to select Reverse (which removes duplicates and flips your order), copy the result, paste it back into the left box, and keep Reverse selected to restore your original order without duplicates.',
  },
  {
    question: 'Can I paste a column straight from Excel or Google Sheets?',
    answer:
      'Yes. Copying a single column from Excel, Google Sheets, or Notion puts one cell on each line automatically, so you can paste it directly here, deduplicate and sort it, and paste the clean column right back. Note that multi-line quoted CSV cells need a CSV-aware tool.',
  },
  {
    question: 'Is there a line limit, and is the Text Sorter free?',
    answer:
      'It is completely free with no account, no sign-up, and no paywall. Because everything runs locally on your own device, lists with thousands of lines sort and deduplicate almost instantly on desktop or mobile.',
  },
];

const SORT_MODES = [
  [
    'A → Z',
    'Natural alphabetical ascending',
    'Names, SEO keywords, glossaries, product catalogs, and numbered labels (Item 2 before Item 10).',
  ],
  [
    'Z → A',
    'Natural alphabetical descending',
    'Reverse alphabetical listings, descending version tags, or checking the end of a long catalog first.',
  ],
  [
    'Shortest first',
    'Fewest characters to most',
    'Finding concise titles, short-tail keywords, or spotting unusually short/incomplete entries.',
  ],
  [
    'Longest first',
    'Most characters to fewest',
    'Catching overly long URLs, meta titles, or regex patterns where longest-match-first order matters.',
  ],
  [
    'Reverse',
    'Bottom line to top',
    'Flipping chronological logs, chat exports, or newest-first timelines without changing spelling order.',
  ],
  [
    'Shuffle',
    'Unbiased Fisher–Yates random',
    'Randomizing team names, quiz questions, study flashcards, or giveaway entries in one click.',
  ],
];

const COMPARISON_ROWS = [
  [
    'Standard ASCII sort',
    'Item 10, Item 2, apple, Banana',
    'Compares raw character codes: uppercase letters come before lowercase, and "10" comes before "2".',
  ],
  [
    'Natural A → Z (Ignore case ON)',
    'apple, Banana, Item 2, Item 10',
    'Matches how humans expect lists to read—case-insensitive with true numeric order.',
  ],
  [
    'Natural A → Z (Ignore case OFF)',
    'apple, Banana, Item 2, Item 10 (keeps "apple" and "Apple" separate)',
    'Preserves case distinctions for duplicate detection and strict case-aware sorting.',
  ],
  [
    'Shortest first',
    'apple, Banana, Item 2, Item 10',
    'Orders strictly by character count, using alphabetical order to break ties.',
  ],
];

const TOGGLE_ROWS = [
  [
    'Remove duplicates',
    'On by default',
    'Deletes repeated lines while keeping the first occurrence and reporting the exact count removed.',
  ],
  [
    'Remove blank lines',
    'On by default',
    'Strips empty or whitespace-only lines so your final list has no accidental gaps.',
  ],
  [
    'Ignore case (A = a)',
    'On by default',
    'Treats "Apple" and "apple" as identical during sorting and duplicate removal. Untick for strict case matching.',
  ],
];

const USES = [
  [
    'SEO Keyword & URL Lists',
    'Merge exports from Search Console, Ahrefs, or Semrush, strip duplicate keywords, and sort shortest-first to separate head terms from long-tail queries.',
  ],
  [
    'Email, Invite & CRM Rosters',
    'Deduplicate attendee or subscriber lists (ignoring uppercase/lowercase differences) before importing into a spreadsheet or email tool.',
  ],
  [
    'Developers & Config Files',
    'Alphabetize environment variables, CSS properties, domain allowlists, SQL IN clauses, or package lists so diffs stay clean and predictable.',
  ],
  [
    'Students, Teachers & Events',
    'Order bibliography entries A–Z, alphabetize attendance sheets, or click Shuffle to randomize presentation order and classroom groups.',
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

export function TextSorterPage() {
  useEffect(() => {
    const url = `${SITE_CONFIG.url}/text-sorter`;
    applyPageSeo({
      title: 'Sort Lines & Remove Duplicates Online | VerdiTools',
      description:
        'Alphabetize a list and remove duplicate lines online. Sort A to Z, Z to A, by length, reverse or shuffle with natural number order. Free and private.',
      path: '/text-sorter',
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'WebApplication',
          name: 'VerdiTools Text Sorter & Duplicate Remover',
          url,
          applicationCategory: 'UtilitiesApplication',
          operatingSystem: 'Any',
          description:
            'Free browser-based text sorter and duplicate line remover supporting A–Z, Z–A, natural numeric order, length sorting, reverse, and random shuffle.',
          offers: {'@type': 'Offer', price: '0', priceCurrency: 'USD'},
        },
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            {'@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_CONFIG.url}/`},
            {'@type': 'ListItem', position: 2, name: 'Text Tools', item: `${SITE_CONFIG.url}/categories#text`},
            {'@type': 'ListItem', position: 3, name: 'Text Sorter & Duplicate Remover', item: url},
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
              {label: 'Text Sorter & Duplicate Remover'},
            ]}
          />
          <h1 className="font-display text-[clamp(2rem,4vw,3rem)] font-semibold leading-tight text-[#052E16]">
            Sort Lines and Remove Duplicates Online
          </h1>
          <p className="mb-7 mt-3 max-w-2xl text-base leading-relaxed text-[#374151]">
            Alphabetize any list, sort by line length, reverse or shuffle entries, and delete duplicate or blank lines
            live—100% locally in your browser.
          </p>
          <TextSorter />
        </div>
      </section>

      <div className="mx-auto max-w-[1100px] px-4 sm:px-6 lg:px-8">
        <AdPlaceholder slotId="text-sorter-below-tool" />
      </div>

      <article className="mx-auto max-w-[860px] space-y-6 px-4 py-12 text-base leading-relaxed text-[#1F2937] sm:px-6">
        <section className={CARD}>
          <h2 className={H2}>What Is a Text Sorter &amp; Duplicate Remover?</h2>
          <p className="mt-4">
            Whenever you combine lists from two different spreadsheets, export keywords from an SEO tool, or collect
            names from a sign-up form, you end up with out-of-order entries, accidental blank lines, and repeated items
            with inconsistent capitalization. Opening a spreadsheet just to clean a quick list takes more clicks than
            the job deserves.
          </p>
          <p className="mt-3">
            This <strong>Text Sorter &amp; Duplicate Remover</strong> organizes any line-by-line list instantly in your
            browser. Paste your entries on the left, pick one of six sort modes, and see the clean result on the
            right—along with an exact count of how many duplicates and blank lines were removed.
          </p>
        </section>

        <section className={CARD}>
          <h2 className={H2}>How to Sort &amp; Deduplicate a List</h2>
          <ol className="mt-4 list-decimal space-y-2.5 pl-5">
            <li>
              <strong>Paste your list</strong> into the left box with one item per line (or click{' '}
              <strong>Try sample</strong> to test with a ready-made list).
            </li>
            <li>
              <strong>Select a sort mode</strong>—A → Z is active by default, or switch to Z → A, Shortest first,
              Longest first, Reverse, or Shuffle.
            </li>
            <li>
              <strong>Adjust the cleanup toggles</strong> if needed: keep <strong>Remove duplicates</strong>,{' '}
              <strong>Remove blank lines</strong>, and <strong>Ignore case</strong> ticked for clean unique lists, or
              untick any option you want to preserve.
            </li>
            <li>
              <strong>Copy or download</strong> your finished list with <strong>Copy result</strong> or{' '}
              <strong>Download</strong> (saves as a UTF-8 <code>.txt</code> file).
            </li>
          </ol>
        </section>

        <section className={CARD}>
          <h2 className={H2}>Before and After Example</h2>
          <p className="mt-4">
            Notice how leading/trailing spaces, empty lines, and case-insensitive duplicates (“banana” and “Banana”)
            are cleaned in a single pass while natural number ordering keeps “Item 2” ahead of “Item 10”:
          </p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <div>
              <p className="mb-1.5 text-xs font-bold uppercase tracking-wide text-[#991B1B]">Before (messy list)</p>
              <pre className="whitespace-pre-wrap rounded-xl border border-[#FECACA] bg-[#FEF2F2] p-4 text-sm">
                {'Item 10\nbanana\n  Apple  \n\nBanana\nItem 2\ncherry'}
              </pre>
            </div>
            <div>
              <p className="mb-1.5 text-xs font-bold uppercase tracking-wide text-[#14532D]">
                After (A → Z, deduplicated)
              </p>
              <pre className="whitespace-pre-wrap rounded-xl border border-[#A7D3B6] bg-[#DCFCE7] p-4 text-sm">
                {'Apple\nbanana\ncherry\nItem 2\nItem 10'}
              </pre>
            </div>
          </div>
        </section>

        <section className={CARD}>
          <h2 className={H2}>All 6 Sort Modes Explained</h2>
          <p className="mt-4">
            Pick the order that fits your task. Switching modes updates the output immediately without changing your
            original input on the left:
          </p>
          <Table head={['Sort mode', 'How it orders lines', 'Best used for']} rows={SORT_MODES} />
        </section>

        <section className={CARD}>
          <h2 className={H2}>Natural Sorting vs. Standard ASCII Sorting</h2>
          <p className="mt-4">
            Basic text sorters compare characters strictly by their ASCII code points. That causes two classic
            headaches: every uppercase letter sorts ahead of every lowercase letter (“Zebra” before “apple”), and
            numbered labels sort digit by digit (“Item 10” before “Item 2”).
          </p>
          <p className="mt-3">
            VerdiTools uses <strong>natural locale-aware collation</strong> with numeric comparison enabled, so numbers
            inside labels order by value and letter case behaves the way readers expect:
          </p>
          <Table head={['Sorting method', 'Sample output', 'How it behaves']} rows={COMPARISON_ROWS} />
        </section>

        <section className={CARD}>
          <h2 className={H2}>Cleanup &amp; Duplicate Options</h2>
          <p className="mt-4">
            Before sorting runs, the tool trims extra spaces from the start and end of every line and applies the
            checkboxes you selected:
          </p>
          <Table head={['Option', 'Default', 'What it does']} rows={TOGGLE_ROWS} />
          <h3 className={H3}>When should you untick Ignore case?</h3>
          <p className="mt-1.5">
            Keep <strong>Ignore case (A = a)</strong> on for email addresses, names, tags, and SEO keywords where
            capitalization differences are accidental. Untick it when working with case-sensitive data like Linux file
            paths, URL slugs, Base64 tokens, or code identifiers where <code>User</code> and <code>user</code> are
            genuinely different entries.
          </p>
        </section>

        <section className={CARD}>
          <h2 className={H2}>Who Uses a Text Sorter &amp; Duplicate Remover?</h2>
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
          <h2 className={H2}>Tips for Cleaner List Workflows</h2>
          <ul className="mt-4 list-disc space-y-2.5 pl-5">
            <li>
              <strong>Clean messy spacing first:</strong> If your list has stray HTML tags, curly quotes, or double
              spaces inside items, tidy it in the{' '}
              <Link href="/text-cleaner" className={LINK}>
                Text Cleaner
              </Link>{' '}
              before sorting.
            </li>
            <li>
              <strong>Standardize capitalization:</strong> Need every item in lowercase or Title Case before
              deduplicating? Run it through the{' '}
              <Link href="/case-converter" className={LINK}>
                Case Converter
              </Link>{' '}
              first.
            </li>
            <li>
              <strong>Compare two lists easily:</strong> Sort both lists A → Z with duplicates removed, then paste them
              into the{' '}
              <Link href="/text-diff" className={LINK}>
                Text Diff Checker
              </Link>{' '}
              to see exactly which items were added or dropped.
            </li>
            <li>
              <strong>Working with structured tables?</strong> This tool processes one entry per line. If you are
              converting multi-column spreadsheet data, use our{' '}
              <Link href="/csv-json-converter" className={LINK}>
                CSV ↔ JSON Converter
              </Link>
              .
            </li>
          </ul>
        </section>

        <section className={CARD}>
          <h2 className={H2}>Private &amp; Instant — Runs 100% in Your Browser</h2>
          <p className="mt-4">
            Everything runs locally on your own device with zero server uploads. Your email lists, keyword research,
            and internal notes are never transmitted or logged. Need another quick utility? Browse{' '}
            <Link href="/all-tools" className={LINK}>
              all free tools on VerdiTools
            </Link>
            .
          </p>
        </section>

        <section className="flex flex-col gap-4 rounded-2xl bg-[#052E16] p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-display text-xl font-semibold text-white">Want to compare two lists side by side?</h2>
            <p className="mt-1 text-sm text-[#DCFCE7]">
              Highlight every added or removed line and word instantly with the Text Diff Checker.
            </p>
          </div>
          <Link
            href="/text-diff"
            className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-[#4ADE80] px-6 font-bold text-[#052E16] hover:bg-[#86EFAC]"
          >
            Open Text Diff Checker <ArrowRight size={17} aria-hidden="true" />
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