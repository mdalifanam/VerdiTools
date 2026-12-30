import {useEffect} from 'react';
import {ArrowRight} from 'lucide-react';
import {AdPlaceholder} from '../components/AdPlaceholder';
import {Breadcrumb} from '../components/Breadcrumb';
import {FAQ, type FAQItem} from '../components/FAQ';
import {Link} from '../components/Router';
import {MarkdownEditor} from '../features/markdown-editor/MarkdownEditor';
import {applyPageSeo} from '../lib/seo';
import {SITE_CONFIG} from '../lib/site';

const H2 = 'border-l-[5px] border-[#166534] pl-3 font-display text-2xl font-semibold text-[#052E16]';
const H3 = 'mt-5 font-display text-lg font-semibold text-[#052E16]';
const CARD = 'rounded-2xl border-2 border-[#A7D3B6] bg-white p-5 shadow-md shadow-[#052E16]/10 sm:p-7';
const LINK = 'font-semibold text-[#14532D] underline underline-offset-2 hover:text-[#052E16]';

const FAQS: FAQItem[] = [
  {
    question: 'Does this Markdown Editor upload, save, or sync my writing to a server?',
    answer:
      'No. Your Markdown is rendered into live HTML locally inside your browser using JavaScript. Nothing is uploaded, stored on a server, or saved in browser storage—so be sure to copy your text or click Download .md before closing or refreshing the tab.',
  },
  {
    question: 'What is Markdown, and why do developers and writers use it?',
    answer:
      'Markdown is a lightweight plain-text formatting language created by John Gruber in 2004. Instead of clicking toolbar buttons or writing verbose HTML tags, you use simple symbols like # for headings and ** for bold. The result stays readable as plain text in any editor and converts cleanly to HTML for GitHub READMEs, technical docs, blogs, and AI prompts.',
  },
  {
    question: 'Which Markdown syntax features are supported in the live preview?',
    answer:
      'The preview supports headings (# to ####), bold (**text** or __text__), italic (*text* or _text_), strikethrough (~~text~~), inline code (`code`), fenced code blocks (```), clickable http/https links, bullet lists, numbered lists, GitHub-style task checklists (- [x] and - [ ]), blockquotes (>), and horizontal rules (---).',
  },
  {
    question: 'Does this previewer support GFM tables, images, or nested sub-lists?',
    answer:
      'Not at present. It focuses on fast, clean, lightweight drafting for core Markdown plus task lists and strikethrough. You can still write table or image syntax in the editor and download it as a .md file for GitHub, Notion, or a static site generator—it simply will not render as a styled table or embedded image in the right pane.',
  },
  {
    question: 'What happens if I type raw HTML or <script> tags into the editor?',
    answer:
      'All raw HTML is escaped automatically before rendering, so tags like <script> or <div> appear as safe literal text in the preview instead of executing. Links are also restricted to http:// and https:// URLs.',
  },
  {
    question: 'Can I copy the rendered HTML and paste it onto my website?',
    answer:
      'Yes. Click Copy HTML in the toolbar to copy the rendered markup. Keep in mind that the generated tags include Tailwind utility class names used by this preview—if your site uses different CSS, strip the class attributes or reformat the markup in our HTML Formatter.',
  },
  {
    question: 'What is the difference between CommonMark and GitHub Flavored Markdown (GFM)?',
    answer:
      'CommonMark is the strict core specification for standard Markdown (headings, emphasis, links, lists, quotes, code blocks). GitHub Flavored Markdown (GFM) is a superset of CommonMark that adds everyday developer extras like task checklists (- [x]), strikethrough (~~text~~), pipe tables, and autolinks.',
  },
  {
    question: 'How do I show a literal symbol like * or ` without formatting it?',
    answer:
      'To display code symbols like *, _, or # literally without triggering formatting, wrap them inside inline backticks—for example, `**not bold**`. Inside fenced code blocks (```), all Markdown symbols are automatically displayed verbatim.',
  },
  {
    question: 'Why does the editor show live word, character, and line counts?',
    answer:
      'Tracking length as you draft helps when writing README sections, blog articles, release notes, or prompt templates with tight limits. For deeper analysis like readability scores, speaking time, and top keywords, paste your text into our Word Counter.',
  },
  {
    question: 'Is the Online Markdown Editor free to use?',
    answer:
      'Yes. It is completely free with no account, no sign-up, and no file-length limits on desktop or mobile.',
  },
];

const SYNTAX_TABLE = [
  ['# Heading 1 … #### Heading 4', 'Section headings (H1–H4)', 'Leave one space after the # symbols'],
  ['**bold**  or  __bold__', 'Bold text', 'Asterisks are preferred for consistency'],
  ['*italic*  or  _italic_', 'Italic text', 'Underscores work cleanly around whole words'],
  ['~~strikethrough~~', 'Crossed-out text', 'Handy for changelogs and edited drafts'],
  ['`inline code`', 'Monospace code span', 'Protects symbols inside backticks from formatting'],
  ['```js … ```', 'Fenced code block', 'Use three backticks on their own lines above and below'],
  ['[VerdiTools](https://…)', 'Clickable hyperlink', 'Must start with http:// or https://'],
  ['- item  /  * item', 'Bullet list', 'Start each line with -, *, or + followed by a space'],
  ['1. item  /  2. item', 'Numbered list', 'Start each line with a number, period, and space'],
  ['- [x] Done  /  - [ ] Todo', 'Task checklist (GFM)', 'Renders clean checked and unchecked boxes'],
  ['> Quoted note', 'Blockquote callout', 'Great for summaries, tips, and citations'],
  ['---  or  ***', 'Horizontal divider', 'Place three or more hyphens, stars, or underscores on a line'],
];

const FLAVORS_TABLE = [
  [
    'CommonMark',
    'Strict, standardized core spec',
    'Headings, bold/italic, links, lists, quotes, code blocks',
    'Documentation engines, portable plain-text notes',
  ],
  [
    'GitHub Flavored Markdown (GFM)',
    'Superset of CommonMark',
    'Adds task lists, strikethrough, tables, autolinks, alerts',
    'GitHub/GitLab READMEs, issues, pull requests, static sites',
  ],
  [
    'Chat dialects (Slack, Discord)',
    'Lightweight subsets',
    'Basic emphasis, quotes, and code blocks (rules vary—Slack uses *bold*)',
    'Team chat messages and quick status updates',
  ],
];

const USES = [
  [
    'GitHub READMEs & Changelogs',
    'Draft project overviews, installation steps, code snippets, and release checklists side by side before committing README.md to your repository.',
  ],
  [
    'Technical Docs & Blog Drafts',
    'Write clean, distraction-free articles for Hugo, Astro, Jekyll, Next.js MDX, Dev.to, or Hashnode and download the finished document.md file.',
  ],
  [
    'Structured AI & LLM Prompts',
    'Organize system instructions, headings, bullet lists, and code examples in clear Markdown—then click Copy Markdown to paste cleanly into any AI tool.',
  ],
  [
    'Meeting Notes & Task Checklists',
    'Capture action items with - [ ] checkboxes and blockquotes during a call, check word count live, and export plain text that opens on any device forever.',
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

export function MarkdownEditorPage() {
  useEffect(() => {
    const url = `${SITE_CONFIG.url}/markdown-editor`;
    applyPageSeo({
      title: 'Online Markdown Editor & Live HTML Previewer | VerdiTools',
      description:
        'Write Markdown on the left and preview formatted HTML live on the right. Supports headings, code blocks, checklists, one-click Copy HTML, and .md download—100% private in your browser.',
      path: '/markdown-editor',
      jsonLd: [
        {
          '@context': '[https://schema.org](https://schema.org)',
          '@type': 'WebApplication',
          name: 'VerdiTools Markdown Editor & Previewer',
          url,
          applicationCategory: 'DeveloperApplication',
          operatingSystem: 'Any',
          description:
            'Free browser-based split-screen Markdown editor with live XSS-safe HTML preview, word/character/line counter, Copy Markdown, Copy HTML, and .md file download.',
          offers: {'@type': 'Offer', price: '0', priceCurrency: 'USD'},
        },
        {
          '@context': '[https://schema.org](https://schema.org)',
          '@type': 'BreadcrumbList',
          itemListElement: [
            {'@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_CONFIG.url}/`},
            {'@type': 'ListItem', position: 2, name: 'Developer Tools', item: `${SITE_CONFIG.url}/categories#developer`},
            {'@type': 'ListItem', position: 3, name: 'Markdown Editor & Previewer', item: url},
          ],
        },
        {
          '@context': '[https://schema.org](https://schema.org)',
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
              {label: 'Markdown Editor & Previewer'},
            ]}
          />
          <h1 className="font-display text-[clamp(2rem,4vw,3rem)] font-semibold leading-tight text-[#052E16]">
            Online Markdown Editor &amp; Live Previewer
          </h1>
          <p className="mb-7 mt-3 max-w-2xl text-base leading-relaxed text-[#374151]">
            Write plain-text Markdown on the left and see clean, formatted HTML live on the right—then copy Markdown,
            copy HTML, or download your <code>.md</code> file locally in your browser.
          </p>
          <MarkdownEditor />
        </div>
      </section>

      <div className="mx-auto max-w-[1100px] px-4 sm:px-6 lg:px-8">
        <AdPlaceholder slotId="markdown-below-tool" />
      </div>

      <article className="mx-auto max-w-[860px] space-y-6 px-4 py-12 text-base leading-relaxed text-[#1F2937] sm:px-6">
        <section className={CARD}>
          <h2 className={H2}>What Is an Online Markdown Editor?</h2>
          <p className="mt-4">
            <strong>Markdown</strong> lets you format headings, lists, links, checklists, and code blocks without taking
            your hands off the keyboard—and without locking your writing inside a proprietary word-processor file. A{' '}
            <code>.md</code> file stays readable in any plain-text editor today and ten years from now.
          </p>
          <p className="mt-3">
            This split-screen <strong>Markdown Editor &amp; Previewer</strong> turns your raw Markdown into live HTML as
            you type, tracks your word, character, and line counts at the bottom, and lets you export your draft in one
            click as raw Markdown, rendered HTML, or a downloadable <code>document.md</code> file.
          </p>
        </section>

        <section className={CARD}>
          <h2 className={H2}>How to Write &amp; Export Markdown in 3 Steps</h2>
          <ol className="mt-4 list-decimal space-y-2.5 pl-5">
            <li>
              <strong>Start typing or pasting Markdown</strong> in the left pane—or click <strong>Try sample</strong> to
              load a quick demo with headings, checklists, quotes, and a fenced code block.
            </li>
            <li>
              <strong>Review the live Preview</strong> on the right. Every edit renders instantly, and raw HTML tags are
              safely escaped so untrusted snippets never execute.
            </li>
            <li>
              <strong>Export your work</strong> using <strong>Copy Markdown</strong> (for GitHub, Notion, or AI
              prompts), <strong>Copy HTML</strong> (for web pages or CMS blocks), or <strong>Download .md</strong> to
              save <code>document.md</code> to your device.
            </li>
          </ol>
        </section>

        <section className={CARD}>
          <h2 className={H2}>Markdown Syntax Cheat Sheet (Supported in This Editor)</h2>
          <p className="mt-4">
            Everything in the table below renders live in the preview pane right now:
          </p>
          <Table head={['You type (Markdown)', 'Result', 'Quick tip']} rows={SYNTAX_TABLE} />
        </section>

        <section className={CARD}>
          <h2 className={H2}>CommonMark vs. GitHub Flavored Markdown (GFM)</h2>
          <p className="mt-4">
            If a Markdown trick works on GitHub but looks strange in a chat app, the reason is usually the Markdown
            dialect. Knowing the three main flavors saves guesswork:
          </p>
          <Table head={['Flavor', 'Scope', 'Key features', 'Where you see it']} rows={FLAVORS_TABLE} />
        </section>

        <section className={CARD}>
          <h2 className={H2}>Clean Markdown Habits That Prevent Broken Formatting</h2>
          <h3 className={H3}>1. Leave blank lines around headings, lists, and code blocks</h3>
          <p className="mt-1.5">
            Always put a blank line before and after headings, fenced code blocks, and lists. Some strict parsers merge
            a list or heading straight into the paragraph above it if there is no empty line separating them.
          </p>
          <h3 className={H3}>2. Keep heading levels in order</h3>
          <p className="mt-1.5">
            Use one <code>#</code> (H1) for the document title, <code>##</code> (H2) for major sections, and{' '}
            <code>###</code> (H3) for sub-sections. Avoid jumping straight from <code>#</code> to <code>####</code> just
            for smaller text—clean hierarchy keeps auto-generated tables of contents and screen readers happy.
          </p>
          <h3 className={H3}>3. Wrap technical identifiers in backticks</h3>
          <p className="mt-1.5">
            Variable names with underscores (like <code>user_first_name</code>) or filenames can accidentally trigger
            italics in some Markdown parsers. Wrapping code, commands, and filenames in <code>`backticks`</code> keeps
            them crisp and untouched.
          </p>
        </section>

        <section className={CARD}>
          <h2 className={H2}>What People Write in Markdown Every Day</h2>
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
          <h2 className={H2}>Pair With Other Writing &amp; Developer Tools</h2>
          <ul className="mt-4 list-disc space-y-2.5 pl-5">
            <li>
              <strong>Tidy your copied HTML:</strong> Paste output from <strong>Copy HTML</strong> into the{' '}
              <Link href="/html-formatter" className={LINK}>
                HTML Formatter &amp; Minifier
              </Link>{' '}
              to indent or compress it cleanly.
            </li>
            <li>
              <strong>Check readability &amp; reading time:</strong> Paste your finished draft into the{' '}
              <Link href="/word-counter" className={LINK}>
                Word Counter
              </Link>{' '}
              for Flesch Reading Ease, speaking time, and top keywords.
            </li>
            <li>
              <strong>Compare two revisions of a README or doc:</strong> Spot every edited line in the{' '}
              <Link href="/text-diff" className={LINK}>
                Text Diff Checker
              </Link>
              .
            </li>
            <li>
              <strong>Generate a URL slug for your Markdown blog post:</strong> Turn your H1 title into a clean path in
              the{' '}
              <Link href="/seo-slug-generator" className={LINK}>
                SEO Slug Generator
              </Link>
              .
            </li>
          </ul>
        </section>

        <section className={CARD}>
          <h2 className={H2}>100% Local &amp; Private — Runs in Your Browser</h2>
          <p className="mt-4">
            Everything renders locally on your own device with zero server uploads and automatic HTML escaping. Your
            unpublished docs, READMEs, and notes stay strictly private—just remember to download your <code>.md</code>{' '}
            file before closing the tab. Looking for more browser utilities? Browse{' '}
            <Link href="/all-tools" className={LINK}>
              all free tools on VerdiTools
            </Link>
            .
          </p>
        </section>

        <section className="flex flex-col gap-4 rounded-2xl bg-[#052E16] p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-display text-xl font-semibold text-white">Want to format or minify the HTML?</h2>
            <p className="mt-1 text-sm text-[#DCFCE7]">
              Cleanly indent, minify, or entity-encode your copied HTML locally in one click.
            </p>
          </div>
          <Link
            href="/html-formatter"
            className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-[#4ADE80] px-6 font-bold text-[#052E16] hover:bg-[#86EFAC]"
          >
            Open HTML Formatter <ArrowRight size={17} aria-hidden="true" />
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