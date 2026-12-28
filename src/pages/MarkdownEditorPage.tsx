import { useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import { AdPlaceholder } from '../components/AdPlaceholder';
import { Breadcrumb } from '../components/Breadcrumb';
import { FAQ, type FAQItem } from '../components/FAQ';
import { Link } from '../components/Router';
import { MarkdownEditor } from '../features/markdown-editor/MarkdownEditor';
import { applyPageSeo } from '../lib/seo';
import { SITE_CONFIG } from '../lib/site';

const H2_CLASS =
  'font-display text-[26px] font-medium tracking-[0.005em] text-[#14532D]';
const LINK_CLASS =
  'font-medium text-[#14532D] underline decoration-[#14532D]/30 underline-offset-2 hover:decoration-[#14532D]';
const TABLE_WRAP_CLASS = 'mt-5 overflow-x-auto rounded-xl border border-[#E5E7EB]';
const TABLE_CLASS = 'w-full border-collapse text-left text-[15px]';
const THEAD_CLASS = 'bg-[#F9FAFB] text-[#14532D]';
const TH_CLASS = 'px-4 py-3 font-medium';
const TBODY_CLASS = 'divide-y divide-[#E5E7EB]';

const MARKDOWN_FAQS: FAQItem[] = [
  {
    question: 'Is my Markdown saved on a server?',
    answer:
      'No. Everything runs locally in your browser using JavaScript. Your notes, README drafts, and blog posts never leave your device.',
  },
  {
    question: 'What Markdown syntax is supported?',
    answer:
      'Headings (# through ####), bold, italic, strikethrough, inline code, fenced code blocks, bullet lists, numbered lists, task checklists (- [x]), blockquotes, links, and horizontal rules.',
  },
  {
    question: 'Can I copy the rendered HTML instead of Markdown?',
    answer:
      'Yes. Click Copy HTML in the top toolbar to copy the generated HTML markup, or click Copy MD / Download .md to keep the raw Markdown.',
  },
  {
    question: 'Does it work well on smaller screens?',
    answer:
      'Yes. Switch between Split, Write, and Preview views in the toolbar whenever you want a focused writing or reading layout.',
  },
  {
    question: 'Is the Markdown Editor & Previewer free?',
    answer:
      'Yes. It is completely free with no account, no sign-up, and no usage limits.',
  },
];

const SYNTAX_GUIDE: Array<{ syntax: string; output: string }> = [
  { syntax: '# Heading 1 / ## Heading 2', output: 'Section headings' },
  { syntax: '**bold** and *italic*', output: 'Strong emphasis and italics' },
  { syntax: '`inline code`', output: 'Monospace inline code highlight' },
  { syntax: '- [x] Done / - [ ] To do', output: 'Interactive-style checklist items' },
  { syntax: '[Label](https://example.com)', output: 'Clickable external link' },
  { syntax: '> Quoted line', output: 'Styled blockquote callout' },
];

export function MarkdownEditorPage() {
  useEffect(() => {
    applyPageSeo({
      title: 'Free Online Markdown Editor & Live Previewer | VerdiTools',
      description:
        'Write Markdown with instant side-by-side live preview, copy rendered HTML, or download as a .md file. Free and private in your browser.',
      path: '/markdown-editor',
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'WebApplication',
          name: 'VerdiTools Markdown Editor & Previewer',
          url: `${SITE_CONFIG.url}/markdown-editor`,
          applicationCategory: 'DeveloperApplication',
          operatingSystem: 'Any',
          description:
            'Free browser-based Markdown editor with live side-by-side HTML preview, Copy HTML, and .md download.',
          offers: {
            '@type': 'Offer',
            price: '0',
            priceCurrency: 'USD',
          },
        },
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            {
              '@type': 'ListItem',
              position: 1,
              name: 'Home',
              item: `${SITE_CONFIG.url}/`,
            },
            {
              '@type': 'ListItem',
              position: 2,
              name: 'Developer Tools',
              item: `${SITE_CONFIG.url}/categories#developer`,
            },
            {
              '@type': 'ListItem',
              position: 3,
              name: 'Markdown Editor & Previewer',
              item: `${SITE_CONFIG.url}/markdown-editor`,
            },
          ],
        },
        {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: MARKDOWN_FAQS.map((item) => ({
            '@type': 'Question',
            name: item.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: item.answer,
            },
          })),
        },
      ],
    });
  }, []);

  return (
    <main className="bg-white">
      <section className="mx-auto max-w-[1040px] px-4 pb-10 pt-8 sm:px-6 sm:pt-12 lg:px-8">
        <Breadcrumb
          items={[
            { label: 'Home', href: '/' },
            { label: 'Developer Tools', href: '/categories#developer' },
            { label: 'Markdown Editor & Previewer' },
          ]}
        />

        <div className="max-w-2xl">
          <h1 className="font-display text-[clamp(2.15rem,4vw,3rem)] font-medium leading-[1.08] tracking-[-0.005em] text-[#14532D]">
            Markdown Editor &amp; Previewer
          </h1>
          <p className="mt-2.5 text-[16px] leading-relaxed text-[#6B7280]">
            Write Markdown with a clean side-by-side live preview, copy rendered
            HTML, or download your <code>.md</code> file in one click.
          </p>
        </div>

        <div className="mt-8">
          <MarkdownEditor />
        </div>
      </section>

      <div className="mx-auto max-w-[820px] px-4 sm:px-6 lg:px-8">
        <AdPlaceholder
          slotId="markdown-editor-mid"
          format="horizontal"
          className="my-8"
        />
      </div>

      <article className="mx-auto max-w-[820px] px-4 py-12 sm:px-6 lg:px-8">
        <div className="space-y-12 text-[16px] leading-[1.8] text-[#374151]">
          <section>
            <h2 className={H2_CLASS}>Write and Preview Markdown Side by Side</h2>
            <p className="mt-3">
              Markdown makes writing README files, technical docs, and blog drafts
              fast and readable. Type plain Markdown in the editor and watch your
              formatted headings, lists, checklists, and code blocks render live
              without switching tabs or installing plugins.
            </p>
          </section>

          <section>
            <h2 className={H2_CLASS}>Quick Markdown Cheat Sheet</h2>
            <div className={TABLE_WRAP_CLASS}>
              <table className={TABLE_CLASS}>
                <thead className={THEAD_CLASS}>
                  <tr>
                    <th className={TH_CLASS}>Markdown</th>
                    <th className={TH_CLASS}>Result</th>
                  </tr>
                </thead>
                <tbody className={TBODY_CLASS}>
                  {SYNTAX_GUIDE.map((row) => (
                    <tr key={row.syntax}>
                      <td className="px-4 py-3 font-mono text-sm font-medium text-[#14532D]">
                        {row.syntax}
                      </td>
                      <td className="px-4 py-3 text-[#6B7280]">{row.output}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section>
            <h2 className={H2_CLASS}>Your Writing Stays Private</h2>
            <p className="mt-3">
              Everything runs locally in your browser. Nothing is uploaded, stored, or
              shared with any server.
            </p>
          </section>

          <section className="rounded-2xl border border-[#E5E7EB] bg-[#F9FAFB] p-6">
            <h2 className="font-display text-[22px] font-medium text-[#14532D]">
              Want to format the generated HTML or check reading time?
            </h2>
            <p className="mt-2 text-[15px] text-[#6B7280]">
              Tidy the exported HTML in the{' '}
              <Link href="/html-formatter" className={LINK_CLASS}>
                HTML Formatter &amp; Encoder
              </Link>{' '}
              or check readability in the{' '}
              <Link href="/word-counter" className={LINK_CLASS}>
                Word Counter
              </Link>
              .
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <Link
                href="/html-formatter"
                className="vt-transition inline-flex items-center gap-1.5 rounded-lg bg-[#14532D] px-4 py-2 text-sm font-medium text-white hover:bg-[#166534]"
              >
                <span>Open HTML Formatter</span>
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
              <Link
                href="/word-counter"
                className="vt-transition inline-flex items-center gap-1.5 rounded-lg border border-[#E5E7EB] bg-white px-4 py-2 text-sm font-medium text-[#1F2937] hover:border-[#bbf7d0] hover:bg-[#F0FDF4] hover:text-[#14532D]"
              >
                <span>Open Word Counter</span>
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </section>

          <section>
            <h2 className={H2_CLASS}>Writing READMEs and Notes in Markdown</h2>
            <p className="mt-4 leading-[1.75]">
              Start with one main heading, use ## for sections and keep paragraphs short. Put code between
              lines of three backticks so its spacing is kept. Give links clear text instead of “click here”.
            </p>
            <p className="mt-3 leading-[1.75]">
              Markdown features differ between platforms, so check the final file where you plan to publish
              it. Download your work when you finish instead of relying on the open tab.
            </p>
          </section>

          <section>
            <h2 className={H2_CLASS}>Frequently Asked Questions</h2>
            <div className="mt-5">
              <FAQ items={MARKDOWN_FAQS} />
            </div>
          </section>
        </div>
      </article>
    </main>
  );
}