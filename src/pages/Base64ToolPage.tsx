import {useEffect} from 'react';
import {ArrowRight} from 'lucide-react';
import {AdPlaceholder} from '../components/AdPlaceholder';
import {Breadcrumb} from '../components/Breadcrumb';
import {FAQ, type FAQItem} from '../components/FAQ';
import {Link} from '../components/Router';
import {Base64Tool} from '../features/base64-tool/Base64Tool';
import {applyPageSeo} from '../lib/seo';
import {SITE_CONFIG} from '../lib/site';

const H2 = 'border-l-[5px] border-[#166534] pl-3 font-display text-2xl font-semibold text-[#052E16]';
const H3 = 'mt-5 font-display text-lg font-semibold text-[#052E16]';
const CARD = 'rounded-2xl border-2 border-[#A7D3B6] bg-white p-5 shadow-md shadow-[#052E16]/10 sm:p-7';
const LINK = 'font-semibold text-[#14532D] underline underline-offset-2 hover:text-[#052E16]';

const FAQS: FAQItem[] = [
  {
    question: 'Does this Base64 tool upload, log, or save my text?',
    answer:
      'No. Encoding and decoding run 100% locally inside your browser using JavaScript. Nothing you type or paste is sent to a server, stored, or logged, so you can safely work with API payloads, headers, and private notes.',
  },
  {
    question: 'How do I encode plain text to Base64 online?',
    answer:
      'Select Encode (active by default) and type or paste your text into the left box. The Base64 output updates live on the right as you type, along with its exact byte size. Tick URL-safe if you need Base64URL output for links or tokens.',
  },
  {
    question: 'How do I decode a Base64 or Base64URL string?',
    answer:
      'Switch to Decode and paste your Base64 string into the left box. You do not need to pick a dialect—the decoder automatically accepts both standard Base64 (+ / =) and URL-safe Base64URL (- _ without padding), and ignores line breaks or spaces.',
  },
  {
    question: 'Is Base64 a form of encryption?',
    answer:
      'No. Base64 uses no secret key and provides zero security—anyone who sees a Base64 string can decode it back to the original text in one second. Never use Base64 alone to hide passwords, API keys, or personal data. Always encrypt sensitive data first (or transmit over HTTPS) and treat Base64 purely as a transport encoding.',
  },
  {
    question: 'Why does Base64 often end with one or two "=" signs?',
    answer:
      'Base64 converts input in 3-byte (24-bit) blocks into 4 characters. When the final block only has 1 or 2 bytes left over, standard Base64 adds one or two "=" padding characters so the total length is always a multiple of 4. URL-safe Base64URL typically omits those "=" signs because the decoder can infer them from the length.',
  },
  {
    question: 'Why is Base64 output about 33% larger than the original text?',
    answer:
      'Every 3 bytes of input (24 bits) are mapped into 4 ASCII characters (6 bits per character), which creates a fixed 4/3 size ratio—roughly a 33% overhead, plus up to two padding characters. That overhead is the trade-off for safely carrying arbitrary bytes through text-only systems.',
  },
  {
    question: 'Does it support UTF-8 text like Bangla, accented letters, and emojis?',
    answer:
      'Yes. Naive browser encoders that call btoa() directly on raw strings crash with an InvalidCharacterError as soon as they hit non-Latin characters or emojis. This tool encodes and decodes bytes through TextEncoder and TextDecoder in UTF-8, so Bangla, Arabic, accented European letters, and emojis round-trip cleanly.',
  },
  {
    question: 'What is URL-safe Base64 (Base64URL), and when should I use it?',
    answer:
      'Standard Base64 uses "+" and "/" plus "=" padding, which have special meanings in URLs and filenames. URL-safe Base64 (RFC 4648 Section 5) swaps "+" for "-", swaps "/" for "_", and omits trailing "=" padding so you can place the encoded value directly in query strings, URL paths, filenames, and JSON Web Tokens (JWTs) without percent-encoding.',
  },
  {
    question: 'Why did my decoded Base64 output look like garbled symbols?',
    answer:
      'Base64 carries raw bytes without labeling what kind of data they represent. If the original payload was a binary file (like a PNG image, PDF, or gzip archive) or text encoded in a legacy non-UTF-8 charset, decoding it as UTF-8 text will display unreadable replacement symbols.',
  },
  {
    question: 'Is the Base64 Encoder & Decoder free to use?',
    answer:
      'Yes. It is completely free with no account, no sign-up, and no usage limits on desktop or mobile.',
  },
];

const DIALECT_COMPARISON = [
  ['Specification', 'RFC 4648 §4 (Standard Base64)', 'RFC 4648 §5 (Base64URL)'],
  ['Alphabet (0–61)', 'A–Z, a–z, 0–9', 'A–Z, a–z, 0–9'],
  ['Characters 62 & 63', '+ and /', '- (hyphen) and _ (underscore)'],
  ['Trailing "=" padding', 'Included (length is a multiple of 4)', 'Omitted by this tool (shorter, no %3D)'],
  ['Safe in URLs & filenames', 'No (+ becomes space, / splits paths)', 'Yes — no percent-encoding needed'],
  ['Where you see it', 'Email (MIME), Data URIs, HTTP Basic Auth', 'JWT headers/payloads, OAuth PKCE, WebAuthn'],
];

const PADDING_TABLE = [
  ['3 bytes (e.g. "Man")', '24 bits → four 6-bit groups', 'TWFu', '0 padding (=)'],
  ['2 bytes (e.g. "Ma")', '16 bits → three 6-bit groups + 1 pad', 'TWE=', '1 padding (=)'],
  ['1 byte (e.g. "M")', '8 bits → two 6-bit groups + 2 pads', 'TQ==', '2 padding (==)'],
  ['5 bytes (e.g. "Hello")', '3 bytes + 2-byte tail', 'SGVsbG8=', '1 padding (=)'],
];

const SECURITY_TABLE = [
  [
    'Encoding (Base64, URL)',
    'Data transport & compatibility',
    'Yes — instantly reversible by anyone',
    'None (no secret key)',
  ],
  [
    'Hashing (SHA-256, bcrypt)',
    'Integrity checks & password storage',
    'No — one-way fingerprint',
    'Verifies data without exposing the original',
  ],
  [
    'Encryption (AES-GCM, RSA)',
    'Confidentiality & secrecy',
    'Only with the secret/private key',
    'Protects secrets in transit or at rest',
  ],
];

const USES = [
  [
    'HTTP Basic Auth & API Headers',
    'Inspect or generate the username:password Base64 string sent in an Authorization: Basic header while testing REST APIs.',
  ],
  [
    'JSON Web Tokens (JWTs)',
    'Decode or build Base64URL header and payload segments for authentication debugging—or inspect a full token in one step with our JWT Decoder.',
  ],
  [
    'Data URIs in HTML & CSS',
    'Embed tiny SVG icons, short text payloads, or small assets directly inside data:text/plain;base64,... or CSS background strings.',
  ],
  [
    'Config Files, Webhooks & MIME Email',
    'Carry multi-line certificates, JSON blobs, or Unicode strings safely through environment variables, YAML/JSON configs, and email protocols.',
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

export function Base64ToolPage() {
  useEffect(() => {
    const url = `${SITE_CONFIG.url}/base64-tool`;
    applyPageSeo({
      title: 'Base64 Encode & Decode Online (UTF-8 & URL-Safe) | VerdiTools',
      description:
        'Encode plain UTF-8 text to Base64 or decode standard and URL-safe Base64URL strings back to readable text live. Supports Bangla, emojis, and runs 100% locally in your browser.',
      path: '/base64-tool',
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'WebApplication',
          name: 'VerdiTools Base64 Encoder & Decoder',
          url,
          applicationCategory: 'DeveloperApplication',
          operatingSystem: 'Any',
          description:
            'Free browser-based UTF-8 Base64 encoder and decoder supporting standard Base64 and RFC 4648 URL-safe Base64URL.',
          offers: {'@type': 'Offer', price: '0', priceCurrency: 'USD'},
        },
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            {'@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_CONFIG.url}/`},
            {'@type': 'ListItem', position: 2, name: 'Developer Tools', item: `${SITE_CONFIG.url}/categories#developer`},
            {'@type': 'ListItem', position: 3, name: 'Base64 Encoder & Decoder', item: url},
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
              {label: 'Base64 Encoder & Decoder'},
            ]}
          />
          <h1 className="font-display text-[clamp(2rem,4vw,3rem)] font-semibold leading-tight text-[#052E16]">
            Base64 Encoder and Decoder
          </h1>
          <p className="mb-7 mt-3 max-w-2xl text-base leading-relaxed text-[#374151]">
            Encode UTF-8 text to Base64 or decode standard and URL-safe Base64URL strings back to readable text
            live—including Bangla, accented scripts, and emojis, 100% locally in your browser.
          </p>
          <Base64Tool />
        </div>
      </section>

      <div className="mx-auto max-w-[1100px] px-4 sm:px-6 lg:px-8">
        <AdPlaceholder slotId="base64-below-tool" />
      </div>

      <article className="mx-auto max-w-[860px] space-y-6 px-4 py-12 text-base leading-relaxed text-[#1F2937] sm:px-6">
        <section className={CARD}>
          <h2 className={H2}>What Is Base64 Encoding?</h2>
          <p className="mt-4">
            <strong>Base64</strong> (defined in <strong>RFC 4648</strong>) is a binary-to-text encoding scheme that
            represents arbitrary bytes using 64 safe, printable ASCII characters: <code>A–Z</code>, <code>a–z</code>,{' '}
            <code>0–9</code>, <code>+</code>, and <code>/</code> (plus <code>=</code> for padding). It was created so
            binary data and special characters can travel intact through text-only channels like email (MIME), HTTP
            headers, JSON payloads, and XML files without being mangled along the way.
          </p>
          <p className="mt-3">
            Because every 3 bytes of input (24 bits) are split into four 6-bit characters, Base64 output is always about{' '}
            <strong>33% larger</strong> than the original bytes.
          </p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <div>
              <p className="mb-1.5 text-xs font-bold uppercase tracking-wide text-[#052E16]">Plain UTF-8 text</p>
              <pre className="overflow-x-auto whitespace-pre-wrap rounded-xl border border-[#A7D3B6] bg-[#F0FDF4] p-4 font-mono text-sm">
                {'Hello, VerdiTools!'}
              </pre>
            </div>
            <div>
              <p className="mb-1.5 text-xs font-bold uppercase tracking-wide text-[#14532D]">Base64 encoded</p>
              <pre className="overflow-x-auto whitespace-pre-wrap break-all rounded-xl border border-[#A7D3B6] bg-[#DCFCE7] p-4 font-mono text-sm">
                {'SGVsbG8sIFZlcmRpVG9vbHMh'}
              </pre>
            </div>
          </div>
        </section>

        <section className={CARD}>
          <h2 className={H2}>How to Encode or Decode Base64 in 3 Steps</h2>
          <ol className="mt-4 list-decimal space-y-2.5 pl-5">
            <li>
              <strong>Choose Encode or Decode</strong> at the top. If you are encoding a value for a URL, filename, or
              JWT, tick the <strong>URL-safe</strong> checkbox.
            </li>
            <li>
              <strong>Type or paste your input</strong> into the left box (or click <strong>Try sample</strong> to test
              UTF-8 encoding immediately). The result updates live on the right with its exact byte count.
            </li>
            <li>
              <strong>Copy or save</strong> the output with <strong>Copy result</strong> or <strong>Download</strong>{' '}
              (exports as <code>base64-result.txt</code>).
            </li>
          </ol>
        </section>

        <section className={CARD}>
          <h2 className={H2}>Standard Base64 vs. URL-Safe Base64 (Base64URL)</h2>
          <p className="mt-4">
            Standard Base64 works great inside JSON or email bodies, but its <code>+</code>, <code>/</code>, and{' '}
            <code>=</code> characters conflict with URL syntax. Enabling <strong>URL-safe</strong> switches to RFC 4648
            Section 5 (Base64URL), while <strong>Decode</strong> automatically accepts both formats:
          </p>
          <Table head={['Feature', 'Standard Base64', 'URL-Safe Base64URL']} rows={DIALECT_COMPARISON} />
        </section>

        <section className={CARD}>
          <h2 className={H2}>How "=" Padding Works in Base64</h2>
          <p className="mt-4">
            Base64 always groups input into 3-byte chunks. If your input length is not divisible by 3, standard Base64
            pads the end with one or two <code>=</code> signs so the encoded string length stays a multiple of 4:
          </p>
          <Table head={['Input tail', 'Bit grouping', 'Encoded output', 'Padding']} rows={PADDING_TABLE} />
          <p className="mt-4 text-sm text-[#374151]">
            Quick sanity check when debugging: a valid unpadded Base64 string can have a length remainder of 0, 2, or 3
            when divided by 4—never 1, because a single 6-bit Base64 character cannot form a full 8-bit byte.
          </p>
        </section>

        <section className={CARD}>
          <h2 className={H2}>Why UTF-8 Safe Encoding Matters (and Why Plain btoa() Breaks)</h2>
          <p className="mt-4">
            JavaScript’s built-in <code>btoa()</code> function only accepts single-byte Latin-1 characters (code points
            0–255). Passing Bangla text, accented characters, or emojis directly into <code>btoa()</code> throws an{' '}
            <code>InvalidCharacterError</code>.
          </p>
          <p className="mt-3">
            This tool converts your string to UTF-8 bytes first with <code>TextEncoder</code> before encoding, and
            reverses the process with <code>TextDecoder</code> when decoding—so multilingual text and emojis survive
            encoding and decoding with zero corruption.
          </p>
        </section>

        <section className={CARD}>
          <h2 className={H2}>Encoding vs. Hashing vs. Encryption</h2>
          <p className="mt-4">
            A common security mistake is treating Base64 as a way to “hide” passwords or API tokens. Keep these three
            concepts clearly separated:
          </p>
          <Table head={['Method', 'Purpose', 'Reversible?', 'Security level']} rows={SECURITY_TABLE} />
          <h3 className={H3}>Practical rule for developers</h3>
          <p className="mt-1.5">
            Base64 is an envelope, not a lock. For example, HTTP Basic Auth sends{' '}
            <code>Authorization: Basic base64(user:pass)</code>—which is why Basic Auth must always run over HTTPS.
          </p>
        </section>

        <section className={CARD}>
          <h2 className={H2}>Where Base64 Is Used Every Day</h2>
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
          <h2 className={H2}>Connected Developer Tools</h2>
          <ul className="mt-4 list-disc space-y-2.5 pl-5">
            <li>
              <strong>Decoding a JSON Web Token?</strong> Inspect header, payload claims, and expiration timestamps in
              one step with the{' '}
              <Link href="/jwt-decoder" className={LINK}>
                JWT Decoder
              </Link>
              .
            </li>
            <li>
              <strong>Encoding query parameters or full links?</strong> Use percent-encoding in the{' '}
              <Link href="/url-encoder" className={LINK}>
                URL Encoder &amp; Decoder
              </Link>
              .
            </li>
            <li>
              <strong>Decoded a JSON string from Base64?</strong> Pretty-print and validate it immediately in the{' '}
              <Link href="/json-formatter" className={LINK}>
                JSON Formatter &amp; Validator
              </Link>
              .
            </li>
            <li>
              <strong>Escaping HTML tags instead?</strong> Convert <code>&lt;</code>, <code>&gt;</code>, and{' '}
              <code>&amp;</code> in the{' '}
              <Link href="/html-formatter" className={LINK}>
                HTML Formatter &amp; Encoder
              </Link>
              .
            </li>
          </ul>
        </section>

        <section className={CARD}>
          <h2 className={H2}>100% Local &amp; Private — Runs in Your Browser</h2>
          <p className="mt-4">
            Every conversion runs strictly on your own device with zero network requests for your input. Your strings,
            headers, and decoded payloads are never uploaded, stored, or logged. Looking for more browser utilities?
            Browse{' '}
            <Link href="/all-tools" className={LINK}>
              all free tools on VerdiTools
            </Link>
            .
          </p>
        </section>

        <section className="flex flex-col gap-4 rounded-2xl bg-[#052E16] p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-display text-xl font-semibold text-white">Inspecting a Base64URL JWT token?</h2>
            <p className="mt-1 text-sm text-[#DCFCE7]">
              Decode the full header, payload, and expiry status locally in one click with the JWT Decoder.
            </p>
          </div>
          <Link
            href="/jwt-decoder"
            className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-[#4ADE80] px-6 font-bold text-[#052E16] hover:bg-[#86EFAC]"
          >
            Open JWT Decoder <ArrowRight size={17} aria-hidden="true" />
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