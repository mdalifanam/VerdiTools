import {useEffect} from 'react';
import {ArrowRight} from 'lucide-react';
import {AdPlaceholder} from '../components/AdPlaceholder';
import {Breadcrumb} from '../components/Breadcrumb';
import {FAQ, type FAQItem} from '../components/FAQ';
import {Link} from '../components/Router';
import {TextDiff} from '../features/text-diff/TextDiff';
import {applyPageSeo} from '../lib/seo';
import {SITE_CONFIG} from '../lib/site';

const H2 = 'border-l-[5px] border-[#166534] pl-3 font-display text-2xl font-semibold text-[#052E16]';
const H3 = 'mt-5 font-display text-lg font-semibold text-[#052E16]';
const CARD = 'rounded-2xl border-2 border-[#A7D3B6] bg-white p-5 shadow-md shadow-[#052E16]/10 sm:p-7';
const LINK = 'font-semibold text-[#14532D] underline underline-offset-2 hover:text-[#052E16]';

const FAQS: FAQItem[] = [
  {
    question: 'Does this Text Diff Checker upload, store, or log my documents?',
    answer:
      'No. The entire comparison runs locally inside your browser using JavaScript. Your drafts, contracts, emails, and source code never leave your device, making it safe for confidential work.',
  },
  {
    question: 'What do the green and red highlights mean?',
    answer:
      'Green text marks words or lines that were added in the Changed text. Red text with a strikethrough (and a leading minus sign in line mode) marks content that was removed from the Original text. Unhighlighted text stayed identical in both versions.',
  },
  {
    question: 'Should I compare By words or By lines?',
    answer:
      'Choose By words for essays, blog posts, emails, and contracts so you can read inline wording changes naturally inside each sentence. Choose By lines for lists, code snippets, CSV exports, environment variables, and configuration files where each line is its own record.',
  },
  {
    question: 'What do Ignore case and Ignore extra spaces do?',
    answer:
      'Ignore case treats uppercase and lowercase letters as equal (so "Launch" and "launch" do not show as a difference). Ignore extra spaces collapses repeated spaces and tabs and trims edge whitespace before comparing, which keeps formatting noise from hiding real edits. You can toggle both before or after clicking Compare.',
  },
  {
    question: 'Why does my entire document show up as red and green?',
    answer:
      'When every line looks changed, the cause is almost always formatting rather than wording—for example, extra indentation, tabs versus spaces, or minified code on one side and formatted code on the other. Turn on Ignore extra spaces, or format both code snippets first (such as with our JSON Formatter) before running the diff.',
  },
  {
    question: 'How does the diff handle moved paragraphs or reordered lists?',
    answer:
      'Like Git and standard diff tools, a sequence-based diff reports a relocated block as removed from its old position and added in its new position. If you are comparing two unordered lists and only care which items were added or dropped, sort both lists A–Z in our Text Sorter first, then compare them here.',
  },
  {
    question: 'What format does Copy result use?',
    answer:
      'In By lines mode, Copy result outputs a clean unified-style plain text diff where added lines start with "+ ", removed lines start with "- ", and unchanged lines start with two spaces. In By words mode, additions are wrapped in [+ ... +] and removals in [- ... -] so you can paste the summary into emails, tickets, or chat.',
  },
  {
    question: 'Can I compare Word (.docx) or PDF files directly?',
    answer:
      'Not by uploading binary files—this tool compares plain text directly in your browser. Open both files, copy the text from each, and paste them into the Original and Changed boxes. Visual formatting, fonts, and images are not compared.',
  },
  {
    question: 'How does this tool stay fast on long documents?',
    answer:
      'Under the hood, it uses Hirschberg’s longest-common-subsequence (LCS) algorithm, which finds the exact minimal set of differences while keeping memory usage low—even on long articles or multi-thousand-line files.',
  },
  {
    question: 'Is the Text Diff Checker free to use?',
    answer:
      'Yes. It is completely free with no account, no sign-up, and no usage caps on desktop or mobile.',
  },
];

const MODE_COMPARISON = [
  [
    'By words',
    'Highlights individual added and removed words inline within flowing paragraphs.',
    'Articles, essays, client emails, translations, and contract clauses.',
  ],
  [
    'By lines',
    'Compares one full line at a time and prefixes changes with + (added) and - (removed).',
    'Source code, JSON/XML configs, keyword lists, CSV rows, and log output.',
  ],
  [
    'Ignore case',
    'Skips differences that are only uppercase vs. lowercase changes.',
    'Reviewing content edits without getting distracted by title or sentence casing.',
  ],
  [
    'Ignore extra spaces',
    'Ignores repeated spaces, tabs, and leading/trailing whitespace differences.',
    'Comparing text copied from PDFs, emails, or editors with different indentation.',
  ],
];

const TROUBLESHOOTING = [
  [
    'Everything is highlighted red and green',
    'One side likely has extra spaces, tab indentation, or hard line wraps.',
    'Tick Ignore extra spaces, or run both drafts through the Text Cleaner first.',
  ],
  [
    'Minified JSON or code shows as one giant change',
    'Minified files sit on a single line, so line-by-line diff cannot isolate one edited field.',
    'Beautify both versions in the JSON, HTML, CSS, or JS Formatter before comparing.',
  ],
  [
    'Two lists have the same items in a different order',
    'Diff checkers compare sequence order, so reordered items appear as removals and additions.',
    'Sort both lists A → Z in the Text Sorter first, then compare them By lines.',
  ],
  [
    'Old and new versions were pasted in the wrong boxes',
    'Additions show up as removals and vice versa.',
    'Click Swap to flip Original and Changed in one click, then click Compare.',
  ],
];

const USES = [
  [
    'Writers & Editors',
    'Spot every wording tweak between a submitted draft and an edited revision without reading two pages side by side.',
  ],
  [
    'Developers & Engineers',
    'Compare two code snippets, API payloads, .env files, or server configs line by line outside of a Git repository.',
  ],
  [
    'Students & Researchers',
    'Check what changed between version 1 and version 2 of an essay, literature review, or citation list before turning it in.',
  ],
  [
    'Legal, Ops & Office Teams',
    'Quickly catch altered dates, numbers, or terms in revised notices, SOPs, and agreements. Always read critical documents in full as well.',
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

export function TextDiffPage() {
  useEffect(() => {
    const url = `${SITE_CONFIG.url}/text-diff`;
    applyPageSeo({
      title: 'Text Diff Checker: Compare Two Texts Online | VerdiTools',
      description:
        'Compare two texts online and highlight every added or removed word and line in colour. Supports ignore case, ignore spaces, and swap. Free and private.',
      path: '/text-diff',
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'WebApplication',
          name: 'VerdiTools Text Diff Checker',
          url,
          applicationCategory: 'UtilitiesApplication',
          operatingSystem: 'Any',
          description:
            'Free browser-based text diff checker to compare two texts by word or by line, highlight additions and removals, ignore case or whitespace, and copy a plain-text diff.',
          offers: {'@type': 'Offer', price: '0', priceCurrency: 'USD'},
        },
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            {'@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_CONFIG.url}/`},
            {'@type': 'ListItem', position: 2, name: 'Text Tools', item: `${SITE_CONFIG.url}/categories#text`},
            {'@type': 'ListItem', position: 3, name: 'Text Diff Checker', item: url},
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
              {label: 'Text Diff Checker'},
            ]}
          />
          <h1 className="font-display text-[clamp(2rem,4vw,3rem)] font-semibold leading-tight text-[#052E16]">
            Text Diff Checker: Compare Two Texts Online
          </h1>
          <p className="mb-7 mt-3 max-w-2xl text-base leading-relaxed text-[#374151]">
            Paste an original and a changed version to highlight every added or removed word and line instantly—100%
            private in your browser.
          </p>
          <TextDiff />
        </div>
      </section>

      <div className="mx-auto max-w-[1100px] px-4 sm:px-6 lg:px-8">
        <AdPlaceholder slotId="text-diff-below-tool" />
      </div>

      <article className="mx-auto max-w-[860px] space-y-6 px-4 py-12 text-base leading-relaxed text-[#1F2937] sm:px-6">
        <section className={CARD}>
          <h2 className={H2}>What Is a Text Diff Checker?</h2>
          <p className="mt-4">
            Scanning two versions of a document by eye is slow and surprisingly easy to get wrong—a single changed date,
            a missing “not”, or one edited configuration value can hide in plain sight. A{' '}
            <strong>Text Diff Checker</strong> (short for “difference checker”) compares both versions automatically and
            highlights exactly what was inserted, deleted, or left untouched.
          </p>
          <p className="mt-3">
            Paste your old draft on the left and your updated draft on the right, pick <strong>By words</strong> or{' '}
            <strong>By lines</strong>, and click <strong>Compare</strong>. Everything runs locally on your own device
            using an exact longest-common-subsequence (LCS) algorithm, so you get accurate results with zero uploads.
          </p>
        </section>

        <section className={CARD}>
          <h2 className={H2}>How to Compare Two Texts Online</h2>
          <ol className="mt-4 list-decimal space-y-2.5 pl-5">
            <li>
              <strong>Paste the Original text</strong> into the left box and the <strong>Changed text</strong> into the
              right box (or click <strong>Try sample</strong> to preview how highlighting works).
            </li>
            <li>
              <strong>Choose your mode:</strong> pick <strong>By words</strong> for prose and paragraphs, or{' '}
              <strong>By lines</strong> for lists, code, and structured configs.
            </li>
            <li>
              <strong>Filter out noise (optional):</strong> tick <strong>Ignore case</strong> or{' '}
              <strong>Ignore extra spaces</strong> if you only want meaningful wording changes.
            </li>
            <li>
              <strong>Click Compare</strong> to view the colour-coded diff and total added/removed count. Use{' '}
              <strong>Copy result</strong> to copy a plain-text summary you can paste into an email, pull request, or
              review note.
            </li>
          </ol>
        </section>

        <section className={CARD}>
          <h2 className={H2}>How to Read the Highlighted Diff</h2>
          <p className="mt-4">
            Whether you compare prose or code, the colour coding stays consistent so you can read edits at a glance:
          </p>

          <h3 className={H3}>Word-level example (By words)</h3>
          <div className="mt-2.5 rounded-xl border border-[#A7D3B6] bg-[#F9FAFB] p-4 text-[15px] leading-relaxed">
            The client meeting is scheduled for{' '}
            <span className="rounded bg-[#FECACA] px-1 text-[#7F1D1D] line-through">Monday</span>{' '}
            <span className="rounded bg-[#BBF7D0] px-1 text-[#052E16]">Tuesday</span> at 10:00 AM via{' '}
            <span className="rounded bg-[#BBF7D0] px-1 text-[#052E16]">video call</span>.
          </div>
          <p className="mt-2 text-sm text-[#374151]">
            <strong>Monday</strong> was removed from the original sentence, while <strong>Tuesday</strong> and{' '}
            <strong>video call</strong> were added in the new version.
          </p>

          <h3 className={H3}>Line-level example (By lines)</h3>
          <div className="mt-2.5 overflow-hidden rounded-xl border border-[#A7D3B6] bg-white font-mono text-sm leading-relaxed">
            <div className="px-3 py-1 text-[#1F2937]">{'  timeout=30'}</div>
            <div className="bg-[#FECACA] px-3 py-1 text-[#7F1D1D] line-through">{'- retries=2'}</div>
            <div className="bg-[#BBF7D0] px-3 py-1 text-[#052E16]">{'+ retries=5'}</div>
            <div className="px-3 py-1 text-[#1F2937]">{'  region=us-east-1'}</div>
          </div>
        </section>

        <section className={CARD}>
          <h2 className={H2}>By Words vs. By Lines — Choosing the Right Options</h2>
          <p className="mt-4">
            Switching between modes or toggling ignore checkboxes updates your diff immediately without having to
            re-paste your text:
          </p>
          <Table head={['Option', 'How it compares', 'Best used for']} rows={MODE_COMPARISON} />
        </section>

        <section className={CARD}>
          <h2 className={H2}>Getting a Cleaner Comparison (Troubleshooting)</h2>
          <p className="mt-4">
            Sometimes a diff looks noisier than the actual edits. Here is how to fix the four most common diff
            headaches in seconds:
          </p>
          <Table head={['What you see', 'Likely cause', 'Quick fix']} rows={TROUBLESHOOTING} />
        </section>

        <section className={CARD}>
          <h2 className={H2}>Who Uses an Online Diff Checker?</h2>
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
          <h2 className={H2}>Smart Workflows With Other Free Tools</h2>
          <ul className="mt-4 list-disc space-y-2.5 pl-5">
            <li>
              <strong>Comparing two JSON API responses?</strong> Format both payloads with{' '}
              <strong>Sort keys A–Z</strong> in the{' '}
              <Link href="/json-formatter" className={LINK}>
                JSON Formatter
              </Link>{' '}
              first—that aligns every key in the exact same order so only genuine value changes show up.
            </li>
            <li>
              <strong>Comparing two keyword or email lists?</strong> Deduplicate and sort both lists in the{' '}
              <Link href="/text-sorter" className={LINK}>
                Text Sorter &amp; Duplicate Remover
              </Link>{' '}
              first so reordered lines do not clutter the diff.
            </li>
            <li>
              <strong>Stripping PDF or web formatting noise?</strong> Run messy copy through the{' '}
              <Link href="/text-cleaner" className={LINK}>
                Text Cleaner
              </Link>{' '}
              before comparing.
            </li>
            <li>
              <strong>Checking the final draft length?</strong> Paste your approved version into the{' '}
              <Link href="/word-counter" className={LINK}>
                Word Counter
              </Link>{' '}
              to check word count, readability, and character limits.
            </li>
          </ul>
        </section>

        <section className={CARD}>
          <h2 className={H2}>100% Private — Compared Locally in Your Browser</h2>
          <p className="mt-4">
            Every comparison runs strictly on your own device with no server calls, no cloud storage, and no account
            needed. That makes it safe to diff private contracts, internal documentation, and proprietary code snippets.
            Need another utility? Explore{' '}
            <Link href="/all-tools" className={LINK}>
              all free tools on VerdiTools
            </Link>
            .
          </p>
        </section>

        <section className="flex flex-col gap-4 rounded-2xl bg-[#052E16] p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-display text-xl font-semibold text-white">Comparing two JSON files or API payloads?</h2>
            <p className="mt-1 text-sm text-[#DCFCE7]">
              Pretty-print and sort keys A–Z in the JSON Formatter first for an instant, noise-free diff.
            </p>
          </div>
          <Link
            href="/json-formatter"
            className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-[#4ADE80] px-6 font-bold text-[#052E16] hover:bg-[#86EFAC]"
          >
            Open JSON Formatter <ArrowRight size={17} aria-hidden="true" />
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