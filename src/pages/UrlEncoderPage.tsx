import {useEffect} from 'react';
import {ArrowRight} from 'lucide-react';
import {AdPlaceholder} from '../components/AdPlaceholder';
import {Breadcrumb} from '../components/Breadcrumb';
import {FAQ, type FAQItem} from '../components/FAQ';
import {Link} from '../components/Router';
import {UrlEncoder} from '../features/url-encoder/UrlEncoder';
import {applyPageSeo} from '../lib/seo';
import {SITE_CONFIG} from '../lib/site';

const H2 = 'border-l-[5px] border-[#166534] pl-3 font-display text-2xl font-semibold text-[#052E16]';
const H3 = 'mt-5 font-display text-lg font-semibold text-[#052E16]';
const CARD = 'rounded-2xl border-2 border-[#A7D3B6] bg-white p-5 shadow-md shadow-[#052E16]/10 sm:p-7';
const LINK = 'font-semibold text-[#14532D] underline underline-offset-2 hover:text-[#052E16]';

const FAQS: FAQItem[] = [
  {
    question: 'Does this URL Encoder & Decoder upload, store, or log my links?',
    answer:
      'No. Encoding and decoding run 100% locally inside your browser using JavaScript. Your URLs, query parameters, OAuth callbacks, and tracking links never leave your device.',
  },
  {
    question: 'What is the difference between Encode value and Encode full URL?',
    answer:
      'Encode value (encodeURIComponent) encodes reserved URL characters like :, /, ?, &, =, and # so you can safely place a search term, filename, or nested redirect URL inside a single query parameter. Encode full URL (encodeURI) leaves those structural characters alone and only encodes unsafe characters like spaces and non-ASCII text so a complete web address stays clickable.',
  },
  {
    question: 'When should I tick "Use + for spaces"?',
    answer:
      'Under RFC 3986, spaces in URL paths and general URIs are encoded as %20. However, HTML form submissions (application/x-www-form-urlencoded) and JavaScript’s URLSearchParams represent spaces as + inside query strings. Tick "Use + for spaces" when encoding form-style query parameters or when decoding a query string that already uses + for spaces.',
  },
  {
    question: 'Why does decoding a URL with "+" sometimes keep the plus signs?',
    answer:
      'Standard decodeURIComponent() treats "+" as a literal plus sign rather than a space. If you paste a query string like q=coffee+beans&sort=top, simply tick "Use + for spaces" in Decode mode and every "+" will decode cleanly into a space.',
  },
  {
    question: 'Why did I get an "Invalid percent-encoding" error when decoding?',
    answer:
      'Every "%" in an encoded URL must be followed by two valid hexadecimal digits (0–9, A–F) that form valid UTF-8 bytes. A stray "%" (such as "50% off"), a cut-off sequence like "%2", or invalid hex like "%ZZ" triggers a decoding error. Encode literal percent signs as "%25".',
  },
  {
    question: 'What is double encoding (like %2520), and how do I fix it?',
    answer:
      'Double encoding happens when an already-encoded string is encoded a second time—turning "%" into "%25", so "%20" becomes "%2520" and "%2F" becomes "%252F". To fix it, decode the string once, copy the output back into the left box, and decode a second time.',
  },
  {
    question: 'Does this tool work with Bangla, Arabic, Chinese, and emojis?',
    answer:
      'Yes. Non-ASCII characters are converted into their UTF-8 byte sequence and each byte is percent-encoded as %XX—and decoded right back to the original script or emoji.',
  },
  {
    question: 'How do international domain names (IDNs) get encoded?',
    answer:
      'Percent-encoding applies to paths, query strings, and fragments. Non-ASCII domain names (hostnames) use Punycode (starting with xn--) rather than %XX sequences so DNS servers can resolve them.',
  },
  {
    question: 'Is URL encoding the same as HTML entity encoding or Base64?',
    answer:
      'No. URL encoding (%20, %26) makes data safe inside web addresses and query strings. HTML entity encoding (&amp;, &lt;) prevents browsers from treating text as HTML tags. Base64 encodes arbitrary binary or text bytes into 64 ASCII characters for headers, tokens, and MIME payloads.',
  },
  {
    question: 'Is the URL Encoder & Decoder free to use?',
    answer:
      'Yes. It is completely free with no account, no sign-up, and no usage limits on desktop or mobile.',
  },
];

const MODES = [
  [
    'Encode value',
    'encodeURIComponent()',
    'Encodes spaces, UTF-8, and reserved symbols (: / ? & = # +) for a single query value or path segment.',
  ],
  [
    'Decode value',
    'decodeURIComponent()',
    'Restores an encoded query value, nested redirect URL, or path segment back to readable plain text.',
  ],
  [
    'Encode full URL',
    'encodeURI()',
    'Encodes spaces and non-ASCII characters while preserving : / ? & = # so a full link remains valid.',
  ],
  [
    'Decode full URL',
    'decodeURI()',
    'Decodes a full URL for reading while leaving percent-encoded structural characters (like %26 or %2F) intact.',
  ],
];

const CHAR_CLASSES = [
  [
    'Unreserved (never need encoding)',
    'A–Z  a–z  0–9  -  _  .  ~',
    'Safe anywhere in a URL; encoders always leave these characters as-is.',
  ],
  [
    'Reserved delimiters',
    ':  /  ?  #  [  ]  @  !  $  &  \'  (  )  *  +  ,  ;  =',
    'Define URL structure. Leave as-is in structure; encode when used inside a value.',
  ],
  [
    'Unsafe & non-ASCII',
    'spaces, ", <, >, %, {, }, |, \\, Bangla, emojis',
    'Always percent-encoded as UTF-8 %XX bytes before sending over HTTP.',
  ],
];

const CODES = [
  ['Space', '%20 (or + in forms)', 'Separates words; raw spaces break links in emails and markdown'],
  ['&', '%26', 'Separates query parameters; an unencoded & splits your value in two'],
  ['=', '%3D', 'Separates parameter keys from values'],
  ['?', '%3F', 'Starts the query string; encode when passing a URL inside another URL'],
  ['#', '%23', 'Starts a client-side fragment (never sent to the server unless encoded)'],
  ['/', '%2F', 'Separates URL path segments'],
  [':', '%3A', 'Separates scheme (https:) and port numbers'],
  ['+', '%2B', 'Must be encoded as %2B in form queries so servers do not read it as a space'],
  ['%', '%25', 'Starts every percent-escape; literal % signs must be encoded as %25'],
  ['@', '%40', 'Userinfo delimiter; often encoded inside email query parameters'],
];

const USES = [
  [
    'Building Query Strings & UTM Links',
    'Safely encode search phrases, product names with "&" (like "Coffee & Tea"), or utm_campaign labels so analytics tools never truncate your parameters.',
  ],
  [
    'Passing Redirect & OAuth Callback URLs',
    'Use Encode value on a full callback link like https://example.com/auth?next=/app before placing it inside ?redirect_uri=... so its own ? and & do not break the outer URL.',
  ],
  [
    'Debugging Encoded API & Tracking Links',
    'Paste long, unreadable links packed with %2F, %3F, and %E0%A6%... into Decode value to inspect the exact parameters and destination in plain text.',
  ],
  [
    'Handling Multilingual & Emoji Links',
    'Convert Bangla, Arabic, Japanese, or accented paths into valid UTF-8 percent-encoded strings for REST calls, cURL commands, and server redirects.',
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

export function UrlEncoderPage() {
  useEffect(() => {
    const url = `${SITE_CONFIG.url}/url-encoder`;
    applyPageSeo({
      title: 'URL Encoder & Decoder Online (Percent-Encoding) | VerdiTools',
      description:
        'Encode or decode URLs and query parameters online with encodeURIComponent, encodeURI, UTF-8, and + space support. Free, instant, and 100% private in your browser.',
      path: '/url-encoder',
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'WebApplication',
          name: 'VerdiTools URL Encoder & Decoder',
          url,
          applicationCategory: 'DeveloperApplication',
          operatingSystem: 'Any',
          description:
            'Free browser-based URL encoder and decoder supporting component encoding, full URI encoding, UTF-8 characters, and form-style + space handling.',
          offers: {'@type': 'Offer', price: '0', priceCurrency: 'USD'},
        },
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            {'@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_CONFIG.url}/`},
            {'@type': 'ListItem', position: 2, name: 'Developer Tools', item: `${SITE_CONFIG.url}/categories#developer`},
            {'@type': 'ListItem', position: 3, name: 'URL Encoder & Decoder', item: url},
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
              {label: 'URL Encoder & Decoder'},
            ]}
          />
          <h1 className="font-display text-[clamp(2rem,4vw,3rem)] font-semibold leading-tight text-[#052E16]">
            URL Encoder and Decoder
          </h1>
          <p className="mb-7 mt-3 max-w-2xl text-base leading-relaxed text-[#374151]">
            Percent-encode query values or full web addresses, or decode unreadable <code>%20</code> links back into
            plain UTF-8 text live—100% locally in your browser.
          </p>
          <UrlEncoder />
        </div>
      </section>

      <div className="mx-auto max-w-[1100px] px-4 sm:px-6 lg:px-8">
        <AdPlaceholder slotId="url-encoder-below-tool" />
      </div>

      <article className="mx-auto max-w-[860px] space-y-6 px-4 py-12 text-base leading-relaxed text-[#1F2937] sm:px-6">
        <section className={CARD}>
          <h2 className={H2}>What Is URL Encoding (Percent-Encoding)?</h2>
          <p className="mt-4">
            Web addresses can only carry a limited set of safe ASCII characters directly. Spaces, non-English scripts,
            emojis, and punctuation marks that have structural meaning in a URL (like <code>?</code>, <code>&amp;</code>,{' '}
            <code>=</code>, and <code>#</code>) can break a link or split a query parameter in the wrong place if left
            raw.
          </p>
          <p className="mt-3">
            <strong>URL encoding</strong>—officially called <strong>percent-encoding</strong> in{' '}
            <strong>RFC 3986</strong>—solves that by replacing each unsafe byte with a <code>%</code> sign followed by
            two hexadecimal digits (for example, a space becomes <code>%20</code> and <code>&amp;</code> becomes{' '}
            <code>%26</code>). Decoding reverses those sequences back into clean, human-readable text.
          </p>
        </section>

        <section className={CARD}>
          <h2 className={H2}>How to Encode or Decode a URL in 3 Steps</h2>
          <ol className="mt-4 list-decimal space-y-2.5 pl-5">
            <li>
              <strong>Pick the right mode:</strong> use <strong>Encode value</strong> for a single query parameter or
              nested URL, <strong>Encode full URL</strong> for a complete link with stray spaces, or choose{' '}
              <strong>Decode value</strong> / <strong>Decode full URL</strong> to read an encoded string.
            </li>
            <li>
              <strong>Paste your text or link</strong> into the left box (or click <strong>Try sample</strong>). Tick{' '}
              <strong>Use + for spaces</strong> if you are working with form-style query strings.
            </li>
            <li>
              <strong>Copy or download</strong> the live output from the right box using <strong>Copy result</strong> or{' '}
              <strong>Download</strong> (saves as <code>url-result.txt</code>).
            </li>
          </ol>
        </section>

        <section className={CARD}>
          <h2 className={H2}>Encode Value vs. Encode Full URL (All 4 Modes)</h2>
          <p className="mt-4">
            The single most common URL-encoding bug is using the wrong mode. Here is how all four buttons behave under
            the hood:
          </p>
          <Table head={['Mode', 'JavaScript equivalent', 'What it does']} rows={MODES} />

          <h3 className={H3}>Quick example: why the difference matters</h3>
          <p className="mt-1.5">
            Suppose a user searches for <code>coffee &amp; tea</code> and you put that inside{' '}
            <code>?q=...</code>:
          </p>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <div>
              <p className="mb-1.5 text-xs font-bold uppercase tracking-wide text-[#991B1B]">
                Encode full URL on a value (wrong)
              </p>
              <pre className="overflow-x-auto whitespace-pre-wrap break-all rounded-xl border border-[#FECACA] bg-[#FEF2F2] p-4 font-mono text-xs">
                {'?q=coffee%20&%20tea  ← "&" splits into a second param!'}
              </pre>
            </div>
            <div>
              <p className="mb-1.5 text-xs font-bold uppercase tracking-wide text-[#14532D]">
                Encode value on the parameter (right)
              </p>
              <pre className="overflow-x-auto whitespace-pre-wrap break-all rounded-xl border border-[#A7D3B6] bg-[#DCFCE7] p-4 font-mono text-xs">
                {'?q=coffee%20%26%20tea  ← server reads "coffee & tea"'}
              </pre>
            </div>
          </div>
          <p className="mt-3 text-sm text-[#374151]">
            <strong>Rule of thumb:</strong> Use <strong>Encode value</strong> almost every time you are inserting data
            into a parameter or path slot—including when passing an entire callback URL inside{' '}
            <code>?redirect=...</code>. Use <strong>Encode full URL</strong> only when fixing up a complete link that
            already has valid structure.
          </p>
        </section>

        <section className={CARD}>
          <h2 className={H2}>Why Spaces Become %20 or +</h2>
          <p className="mt-4">
            Both <code>%20</code> and <code>+</code> are valid in different contexts, which is why this tool gives you
            the <strong>Use + for spaces</strong> toggle:
          </p>
          <h3 className={H3}>%20 — Universal URI standard (RFC 3986)</h3>
          <p className="mt-1.5">
            Works safely everywhere in a URL—both in the path (<code>/docs/user%20guide</code>) and in the query
            string (<code>?q=user%20guide</code>). When in doubt, stick with <code>%20</code>.
          </p>
          <h3 className={H3}>+ — HTML form &amp; query string convention</h3>
          <p className="mt-1.5">
            Used by <code>application/x-www-form-urlencoded</code> forms and JavaScript’s{' '}
            <code>URLSearchParams</code> after the <code>?</code> (for example, <code>?q=word+counter</code>). Never
            use <code>+</code> for spaces inside a URL path—servers treat a <code>+</code> before <code>?</code> as a
            literal plus sign. And if a query value needs a real plus sign (like <code>C++</code>), encode it as{' '}
            <code>%2B</code>.
          </p>
        </section>

        <section className={CARD}>
          <h2 className={H2}>RFC 3986 Character Classes &amp; Common Codes</h2>
          <p className="mt-4">RFC 3986 divides all URL characters into three groups:</p>
          <Table head={['Class', 'Characters', 'Encoding rule']} rows={CHAR_CLASSES} />

          <h3 className={H3}>Most common URL-encoded characters</h3>
          <Table head={['Character', 'Encoded', 'Why it matters in URLs']} rows={CODES} />
        </section>

        <section className={CARD}>
          <h2 className={H2}>Common URL Encoding Pitfalls to Avoid</h2>
          <ul className="mt-4 list-disc space-y-2.5 pl-5">
            <li>
              <strong>Double encoding (%2520):</strong> Encoding a URL that is already encoded turns every{' '}
              <code>%</code> into <code>%25</code>, breaking query values on the server. Encode raw input once, right
              when assembling the URL.
            </li>
            <li>
              <strong>Unencoded # fragments:</strong> Everything after a raw <code>#</code> stays in the browser and is
              never sent to the server. If a value contains a literal hashtag or hex color like <code>#14532D</code>,
              encode it as <code>%2314532D</code>.
            </li>
            <li>
              <strong>Decoding cut-off % sequences:</strong> Copying a truncated link that ends in <code>%2</code> or
              contains a raw <code>50%</code> throws a malformed URI error. Replace literal percent signs with{' '}
              <code>%25</code> before decoding.
            </li>
          </ul>
        </section>

        <section className={CARD}>
          <h2 className={H2}>Where Developers &amp; Marketers Use URL Encoding</h2>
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
          <h2 className={H2}>Related Developer &amp; SEO Tools</h2>
          <ul className="mt-4 list-disc space-y-2.5 pl-5">
            <li>
              <strong>Creating clean, readable page URLs?</strong> Turn titles into lowercase hyphenated slugs with the{' '}
              <Link href="/seo-slug-generator" className={LINK}>
                SEO Slug Generator
              </Link>
              .
            </li>
            <li>
              <strong>Checking where an encoded link redirects?</strong> Trace full 301/302 redirect chains in the{' '}
              <Link href="/redirect-checker" className={LINK}>
                Redirect Checker
              </Link>
              .
            </li>
            <li>
              <strong>Need Base64URL encoding instead?</strong> Convert text to standard or URL-safe Base64 in the{' '}
              <Link href="/base64-tool" className={LINK}>
                Base64 Encoder &amp; Decoder
              </Link>
              .
            </li>
            <li>
              <strong>Escaping HTML tags or attributes?</strong> Use the{' '}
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
            All encoding and decoding happen directly on your own device with zero server uploads. Your OAuth links,
            signed URLs, and campaign parameters never touch an external server. Need another utility? Browse{' '}
            <Link href="/all-tools" className={LINK}>
              all free tools on VerdiTools
            </Link>
            .
          </p>
        </section>

        <section className="flex flex-col gap-4 rounded-2xl bg-[#052E16] p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-display text-xl font-semibold text-white">Turning page titles into clean URLs?</h2>
            <p className="mt-1 text-sm text-[#DCFCE7]">
              Generate SEO-friendly, lowercase, hyphenated URL slugs for single titles or bulk lists in one click.
            </p>
          </div>
          <Link
            href="/seo-slug-generator"
            className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-[#4ADE80] px-6 font-bold text-[#052E16] hover:bg-[#86EFAC]"
          >
            Open SEO Slug Generator <ArrowRight size={17} aria-hidden="true" />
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