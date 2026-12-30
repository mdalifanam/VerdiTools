import {useEffect} from 'react';
import {ArrowRight} from 'lucide-react';
import {AdPlaceholder} from '../components/AdPlaceholder';
import {Breadcrumb} from '../components/Breadcrumb';
import {FAQ, type FAQItem} from '../components/FAQ';
import {Link} from '../components/Router';
import {UuidGenerator} from '../features/uuid-generator/UuidGenerator';
import {applyPageSeo} from '../lib/seo';
import {SITE_CONFIG} from '../lib/site';

const H2 = 'border-l-[5px] border-[#166534] pl-3 font-display text-2xl font-semibold text-[#052E16]';
const H3 = 'mt-5 font-display text-lg font-semibold text-[#052E16]';
const CARD = 'rounded-2xl border-2 border-[#A7D3B6] bg-white p-5 shadow-md shadow-[#052E16]/10 sm:p-7';
const LINK = 'font-semibold text-[#14532D] underline underline-offset-2 hover:text-[#052E16]';

const FAQS: FAQItem[] = [
  {
    question: 'Does this UUID Generator save, log, or send my generated IDs to a server?',
    answer:
      'No. Every UUID is generated locally inside your browser using the Web Crypto API (crypto.randomUUID() with crypto.getRandomValues() fallback). Nothing is sent over the network or stored—once you close or refresh the tab, those IDs exist only where you copied or downloaded them.',
  },
  {
    question: 'What is a UUID, and is it the same thing as a GUID?',
    answer:
      'A UUID (Universally Unique Identifier) is a 128-bit identifier defined in RFC 9562 (which updated RFC 4122). It is usually displayed as 32 hexadecimal characters split into five hyphenated groups (8-4-4-4-12, totaling 36 characters). GUID (Globally Unique Identifier) is Microsoft’s name for the exact same 128-bit format, often written in uppercase.',
  },
  {
    question: 'What makes UUID version 4 different from other UUID versions?',
    answer:
      'UUID version 4 is built almost entirely from random bits—122 random bits plus 6 fixed bits that identify the version (4) and RFC variant (8, 9, a, or b). Because it embeds no timestamp and no hardware MAC address, any service or device can mint one offline without leaking when or where it was created.',
  },
  {
    question: 'Can two UUID v4 values ever collide (be identical)?',
    answer:
      'Mathematically it is possible, but practically it is vanishingly unlikely. With 122 random bits, there are about 5.3 × 10³⁶ possible v4 UUIDs. Even accounting for the birthday paradox, you would need to generate roughly 2.7 quintillion (2.7 × 10¹⁸) UUIDs to reach a 50% chance of a single duplicate—about one billion IDs per second for 85 years straight.',
  },
  {
    question: 'Should I use UUID v4 or UUID v7 for database primary keys?',
    answer:
      'If you want sequential inserts and better B-tree index locality in MySQL or PostgreSQL, time-ordered UUID v7 (standardized in RFC 9562) is usually faster because new rows append to the end of the index. Choose UUID v4 when you do not want an ID to reveal its creation timestamp or when you need purely unpredictable identifiers.',
  },
  {
    question: 'Can I use a UUID v4 as a password, API key, or session secret?',
    answer:
      'It is better not to. While UUID v4 uses cryptographically secure randomness in modern browsers, its 122 bits of entropy are lower than standard 256-bit API secrets and its format is meant for identification, not authentication. Always enforce server-side authorization and use a dedicated CSPRNG token or password generator for secrets.',
  },
  {
    question: 'Should I store UUIDs with or without hyphens—and uppercase or lowercase?',
    answer:
      'RFC 9562 recommends lowercase with hyphens (36 characters) for text interchange and APIs, and many SQL databases (like PostgreSQL’s native uuid type) store them compactly as 16 raw bytes regardless of casing. Untick Hyphens if you need a compact 32-character hex string, or tick Uppercase for Windows/GUID conventions.',
  },
  {
    question: 'How many UUIDs can I generate at once?',
    answer:
      'Pick 1, 5, 10, 25, or 50 in the toolbar and click Generate UUID. You can copy any individual ID with one click, copy the entire batch with Copy all, or save the full list as a plain-text uuids.txt file.',
  },
  {
    question: 'How do I check if a string is a valid UUID v4?',
    answer:
      'A canonical UUID v4 matches the 8-4-4-4-12 hex pattern where the first character of the third group is always "4" and the first character of the fourth group is always 8, 9, a, or b (for example: 550e8400-e29b-41d4-a716-446655440000). You can test your own validation pattern in our Regex Tester.',
  },
  {
    question: 'Is the UUID Generator free to use?',
    answer:
      'Yes. It is completely free with no account, no sign-up, and no generation limits on desktop or mobile.',
  },
];

const ANATOMY_ROWS = [
  ['Group 1 (8 hex chars)', '32 bits', 'Random bits (hex 0–9, a–f)'],
  ['Group 2 (4 hex chars)', '16 bits', 'Random bits'],
  ['Group 3 (4 hex chars)', '16 bits', 'Starts with "4" (4 fixed version bits) + 12 random bits'],
  ['Group 4 (4 hex chars)', '16 bits', 'Starts with 8, 9, a, or b (2 fixed RFC variant bits) + 14 random bits'],
  ['Group 5 (12 hex chars)', '48 bits', 'Random bits'],
  ['Total', '128 bits', '122 random bits + 6 version/variant bits = 36 chars with hyphens (32 without)'],
];

const VERSION_COMPARISON = [
  [
    'UUID v4 (this tool)',
    '122 random bits',
    'No',
    'General-purpose IDs, API resources, filenames, and public links that must not expose creation time',
  ],
  [
    'UUID v7 (RFC 9562)',
    '48-bit Unix ms timestamp + 74 random bits',
    'Yes (time-ordered)',
    'Relational database primary keys (avoids B-tree index fragmentation)',
  ],
  [
    'UUID v1 / v6',
    '60-bit timestamp + clock seq / node ID',
    'v6: Yes · v1: No',
    'Legacy distributed systems; v1 can expose MAC addresses unless randomized',
  ],
  [
    'UUID v5',
    'SHA-1 hash of namespace + name',
    'No (deterministic)',
    'Generating the exact same UUID every time for the same input string',
  ],
  [
    'ULID',
    '48-bit ms timestamp + 80 random bits (Base32)',
    'Yes (26 chars)',
    'Short, URL-safe, case-insensitive sortable IDs outside native SQL UUID columns',
  ],
];

const USES = [
  [
    'Database & API Primary Keys',
    'Create globally unique record IDs across microservices, mobile apps, and offline clients without a central auto-increment counter.',
  ],
  [
    'Unique Filenames & Cloud Storage Keys',
    'Rename uploaded images, invoices, or exports with a UUID so two users uploading "photo.jpg" never overwrite each other.',
  ],
  [
    'Request Tracing & Idempotency Keys',
    'Attach a fresh correlation ID or Idempotency-Key header to API calls so logs, retries, and webhook deliveries are easy to trace.',
  ],
  [
    'Test Fixtures & Mock Datasets',
    'Generate 10, 25, or 50 realistic UUIDs in one click and paste them straight into JSON mocks, SQL seed scripts, or unit tests.',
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

export function UuidGeneratorPage() {
  useEffect(() => {
    const url = `${SITE_CONFIG.url}/uuid-generator`;
    applyPageSeo({
      title: 'UUID Generator Online (RFC 9562 Version 4 Bulk) | VerdiTools',
      description:
        'Generate cryptographically random UUID v4 / GUID identifiers one at a time or in bulk (up to 50), toggle uppercase or hyphens, and copy or download locally in your browser.',
      path: '/uuid-generator',
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'WebApplication',
          name: 'VerdiTools UUID Generator',
          url,
          applicationCategory: 'DeveloperApplication',
          operatingSystem: 'Any',
          description:
            'Free browser-based RFC 9562 UUID v4 generator using the Web Crypto API with bulk generation, uppercase and hyphen toggles, one-click copy, and .txt download.',
          offers: {'@type': 'Offer', price: '0', priceCurrency: 'USD'},
        },
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            {'@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_CONFIG.url}/`},
            {'@type': 'ListItem', position: 2, name: 'Developer Tools', item: `${SITE_CONFIG.url}/categories#developer`},
            {'@type': 'ListItem', position: 3, name: 'UUID Generator', item: url},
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
              {label: 'UUID Generator'},
            ]}
          />
          <h1 className="font-display text-[clamp(2rem,4vw,3rem)] font-semibold leading-tight text-[#052E16]">
            UUID Generator (Version 4)
          </h1>
          <p className="mb-7 mt-3 max-w-2xl text-base leading-relaxed text-[#374151]">
            Generate cryptographically random RFC 9562 Version 4 UUIDs (GUIDs) one at a time or in bulk, toggle
            uppercase or hyphens, and copy or download—100% locally in your browser.
          </p>
          <UuidGenerator />
        </div>
      </section>

      <div className="mx-auto max-w-[1100px] px-4 sm:px-6 lg:px-8">
        <AdPlaceholder slotId="uuid-below-tool" />
      </div>

      <article className="mx-auto max-w-[860px] space-y-6 px-4 py-12 text-base leading-relaxed text-[#1F2937] sm:px-6">
        <section className={CARD}>
          <h2 className={H2}>What Is a UUID (Version 4)?</h2>
          <p className="mt-4">
            A <strong>UUID</strong> (Universally Unique Identifier)—also known as a <strong>GUID</strong> (Globally
            Unique Identifier) in Microsoft ecosystems—is a 128-bit label standardized in{' '}
            <a
              href="https://www.rfc-editor.org/rfc/rfc9562"
              target="_blank"
              rel="noopener noreferrer"
              className={LINK}
            >
              RFC 9562
            </a>{' '}
            (the modern successor to RFC 4122). It lets independent apps, servers, and offline devices generate unique
            IDs without coordinating through a central database sequence.
          </p>
          <p className="mt-3">
            <strong>Version 4 UUIDs</strong> are generated purely from cryptographic randomness using your browser’s{' '}
            <code>crypto.randomUUID()</code> API. Because no timestamp or machine address is embedded, a v4 UUID never
            leaks when a record was created or which server created it.
          </p>
        </section>

        <section className={CARD}>
          <h2 className={H2}>How to Generate UUIDs in 3 Steps</h2>
          <ol className="mt-4 list-decimal space-y-2.5 pl-5">
            <li>
              <strong>Choose how many IDs you need</strong> (1, 5, 10, 25, or 50).
            </li>
            <li>
              <strong>Pick your format:</strong> toggle <strong>Uppercase</strong> for <code>A–F</code> hex letters or
              untick <strong>Hyphens</strong> for compact 32-character strings. Changing either checkbox reformats your
              current batch live.
            </li>
            <li>
              <strong>Click Generate UUID</strong>, then copy a single ID, press <strong>Copy all</strong>, or click{' '}
              <strong>Download</strong> to save the list as <code>uuids.txt</code>.
            </li>
          </ol>
        </section>

        <section className={CARD}>
          <h2 className={H2}>Anatomy of a Version 4 UUID</h2>
          <p className="mt-4">
            A canonical UUID v4 looks like{' '}
            <code className="rounded bg-[#F0FDF4] px-2 py-0.5 font-mono text-sm text-[#052E16]">
              xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx
            </code>
            . Every group has an exact bit layout:
          </p>
          <Table head={['Segment', 'Size', 'What it holds']} rows={ANATOMY_ROWS} />
        </section>

        <section className={CARD}>
          <h2 className={H2}>UUID v4 vs. UUID v7 vs. ULID — Which Should You Use?</h2>
          <p className="mt-4">
            RFC 9562 standardized newer time-ordered versions alongside classic random v4. Here is how the main
            identifier formats compare in real projects:
          </p>
          <Table head={['Format', 'Composition', 'Time-sortable?', 'Best used for']} rows={VERSION_COMPARISON} />
        </section>

        <section className={CARD}>
          <h2 className={H2}>How Likely Is a UUID v4 Collision?</h2>
          <p className="mt-4">
            With <strong>122 random bits</strong>, there are <code>2¹²²</code> (roughly{' '}
            <strong>5.3 × 10³⁶</strong>) possible Version 4 UUIDs. Even when you apply the birthday paradox—which
            accounts for every possible pair in a huge dataset—you would have to generate about{' '}
            <strong>2.7 quintillion (2.7 × 10¹⁸)</strong> UUIDs to hit a 50% chance of a single duplicate.
          </p>
          <p className="mt-3">
            In practice, a bug like cloning a misconfigured VM snapshot or accidentally hardcoding a test ID is orders
            of magnitude more likely than a genuine random collision from <code>crypto.randomUUID()</code>.
          </p>
        </section>

        <section className={CARD}>
          <h2 className={H2}>Generate UUID v4 in Your Own Code</h2>
          <p className="mt-4">
            Modern languages and databases generate RFC 9562 Version 4 UUIDs natively with zero third-party packages:
          </p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <div>
              <h3 className="mb-1.5 text-xs font-bold uppercase tracking-wide text-[#052E16]">
                JavaScript / Node.js / Browsers
              </h3>
              <pre className="overflow-x-auto rounded-xl border border-[#A7D3B6] bg-[#F0FDF4] p-4 font-mono text-xs">
                {'const id = crypto.randomUUID();'}
              </pre>
            </div>
            <div>
              <h3 className="mb-1.5 text-xs font-bold uppercase tracking-wide text-[#052E16]">Python 3</h3>
              <pre className="overflow-x-auto rounded-xl border border-[#A7D3B6] bg-[#F0FDF4] p-4 font-mono text-xs">
                {'import uuid\nid = str(uuid.uuid4())'}
              </pre>
            </div>
            <div>
              <h3 className="mb-1.5 text-xs font-bold uppercase tracking-wide text-[#052E16]">PostgreSQL</h3>
              <pre className="overflow-x-auto rounded-xl border border-[#A7D3B6] bg-[#F0FDF4] p-4 font-mono text-xs">
                {'SELECT gen_random_uuid();'}
              </pre>
            </div>
            <div>
              <h3 className="mb-1.5 text-xs font-bold uppercase tracking-wide text-[#052E16]">SQL Server (T-SQL)</h3>
              <pre className="overflow-x-auto rounded-xl border border-[#A7D3B6] bg-[#F0FDF4] p-4 font-mono text-xs">
                {'SELECT NEWID();'}
              </pre>
            </div>
          </div>
          <h3 className={H3}>Security note: IDs are not secrets</h3>
          <p className="mt-1.5">
            Never rely on a UUID alone to protect private records (known as security through obscurity). Always check
            user permissions on the server, and generate passwords, API keys, or session secrets with a dedicated
            256-bit cryptographic secret generator.
          </p>
        </section>

        <section className={CARD}>
          <h2 className={H2}>Where Developers Use UUIDs Every Day</h2>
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
          <h2 className={H2}>Related Developer Tools</h2>
          <ul className="mt-4 list-disc space-y-2.5 pl-5">
            <li>
              <strong>Validate a UUID pattern with regex?</strong> Test matching rules live in the{' '}
              <Link href="/regex-tester" className={LINK}>
                Regex Tester
              </Link>
              .
            </li>
            <li>
              <strong>Building JSON mock fixtures with these IDs?</strong> Format and validate your payload in the{' '}
              <Link href="/json-formatter" className={LINK}>
                JSON Formatter &amp; Validator
              </Link>
              .
            </li>
            <li>
              <strong>Need to encode IDs or tokens?</strong> Convert strings in the{' '}
              <Link href="/base64-tool" className={LINK}>
                Base64 Encoder &amp; Decoder
              </Link>{' '}
              or inspect auth tokens in the{' '}
              <Link href="/jwt-decoder" className={LINK}>
                JWT Decoder
              </Link>
              .
            </li>
            <li>
              <strong>Need a clean URL slug instead of a random ID?</strong> Turn titles into readable paths in the{' '}
              <Link href="/seo-slug-generator" className={LINK}>
                SEO Slug Generator
              </Link>
              .
            </li>
          </ul>
        </section>

        <section className={CARD}>
          <h2 className={H2}>100% Local &amp; Private — Generated in Your Browser</h2>
          <p className="mt-4">
            Every UUID is minted locally using your device’s Web Crypto API. No IDs are sent over the network, logged,
            or reused. Looking for more browser utilities? Browse{' '}
            <Link href="/all-tools" className={LINK}>
              all free tools on VerdiTools
            </Link>
            .
          </p>
        </section>

        <section className="flex flex-col gap-4 rounded-2xl bg-[#052E16] p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-display text-xl font-semibold text-white">Need a regex to validate UUIDs?</h2>
            <p className="mt-1 text-sm text-[#DCFCE7]">
              Test regular expressions with live match highlighting, capture groups, and flags in the Regex Tester.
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