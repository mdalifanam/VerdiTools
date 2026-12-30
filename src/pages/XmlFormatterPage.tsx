import {useEffect} from 'react';
import {ArrowRight} from 'lucide-react';
import {AdPlaceholder} from '../components/AdPlaceholder';
import {Breadcrumb} from '../components/Breadcrumb';
import {FAQ, type FAQItem} from '../components/FAQ';
import {Link} from '../components/Router';
import {XmlFormatter} from '../features/xml-formatter/XmlFormatter';
import {applyPageSeo} from '../lib/seo';
import {SITE_CONFIG} from '../lib/site';

const H2 = 'border-l-[5px] border-[#166534] pl-3 font-display text-2xl font-semibold text-[#052E16]';
const H3 = 'mt-5 font-display text-lg font-semibold text-[#052E16]';
const CARD = 'rounded-2xl border-2 border-[#A7D3B6] bg-white p-5 shadow-md shadow-[#052E16]/10 sm:p-7';
const LINK = 'font-semibold text-[#14532D] underline underline-offset-2 hover:text-[#052E16]';

const FAQS: FAQItem[] = [
  {
    question: 'Does this XML Formatter upload, store, or log my XML?',
    answer:
      'No. Syntax validation, formatting, and minifying all run locally inside your browser using JavaScript and the browser’s built-in DOMParser. Your XML configs, feeds, SOAP payloads, and sitemaps never leave your device.',
  },
  {
    question: 'How do I format and validate XML online?',
    answer:
      'Paste your XML into the left box. The tool checks well-formedness immediately—showing a green Well-formed XML banner when the syntax is valid, or a red Invalid XML banner with the parser error if something is broken. Pick 2 spaces, 4 spaces, or Minify and copy or download the result.',
  },
  {
    question: 'What is the difference between well-formed XML and valid XML?',
    answer:
      'Well-formed XML follows core XML syntax rules: one single root element, properly nested and closed case-sensitive tags, quoted attribute values, and escaped special characters. Valid XML goes one step further and also conforms to a specific schema such as an XSD (XML Schema Definition) or DTD. This tool checks well-formedness, not custom XSD or DTD rules.',
  },
  {
    question: 'What happens to XML comments and CDATA sections?',
    answer:
      'In Format (2 spaces) and Format (4 spaces) modes, both XML comments (<!-- ... -->) and <![CDATA[...]]> blocks are preserved. In Minify mode, comments and whitespace between tags are stripped to save bytes, while CDATA content is protected and kept verbatim.',
  },
  {
    question: 'Can I format SVG, RSS, Atom, XSD, WSDL, or XML sitemaps here?',
    answer:
      'Yes. SVG graphics, RSS and Atom feeds, XML sitemaps, Maven pom.xml files, Android layout XML, XSD schemas, and SOAP/WSDL envelopes are all XML dialects. As long as the document is well-formed XML, you can check, beautify, or minify it here.',
  },
  {
    question: 'Why does XML throw an error on "&" inside a URL or company name?',
    answer:
      'In XML, the ampersand (&) always marks the start of a character or entity reference like &amp; or &lt;. A bare ampersand—such as "R&D" or a query string like "?a=1&b=2"—causes a parse error. Escape it as &amp; (for example, "R&amp;D") or wrap raw text inside a <![CDATA[...]]> section.',
  },
  {
    question: 'Are XML tag names case-sensitive?',
    answer:
      'Yes. Unlike HTML, XML is strictly case-sensitive. <Item> and </item> do not match and will fail well-formedness checks immediately. Opening and closing tags must use the exact same spelling and capitalization.',
  },
  {
    question: 'Can formatting or minifying XML change meaningful whitespace?',
    answer:
      'Formatting and minifying normalize whitespace between adjacent tags (><). For data-oriented XML like configs, APIs, and sitemaps, that is completely safe. However, if your XML relies on significant whitespace inside mixed-content paragraphs or elements marked xml:space="preserve", always keep your original file and review the output.',
  },
  {
    question: 'Why does my XML fail with "Extra content at the end of the document" or multiple roots?',
    answer:
      'Every XML document must have exactly one top-level root element wrapping everything else. If you paste two sibling elements (like <item>1</item><item>2</item>) or stray text before <?xml version="1.0"?>, the parser rejects it. Wrap sibling elements inside a single parent tag such as <root>...</root>.',
  },
  {
    question: 'Is the XML Formatter & Validator free to use?',
    answer:
      'Yes. It is completely free with no account, no sign-up, and no usage caps on desktop or mobile.',
  },
];

const MODES = [
  [
    'Format (2 spaces)',
    'Compact, readable indentation',
    'XML sitemaps, SVG files, Android layouts, RSS feeds, and quick API payload inspection.',
  ],
  [
    'Format (4 spaces)',
    'Wider nested hierarchy',
    'Deeply nested Maven pom.xml, SOAP/WSDL envelopes, enterprise configs, and documentation snippets.',
  ],
  [
    'Minify',
    'Strips comments & tag-gap spaces',
    'Compacting XML sitemaps, SOAP requests, or SVG markup while keeping CDATA blocks untouched.',
  ],
];

const ERRORS = [
  ['Unclosed tag', '<name>Rahim', '<name>Rahim</name>'],
  ['Wrong nesting', '<a><b></a></b>', '<a><b></b></a>'],
  ['Bare ampersand (&)', '<title>A & B</title>', '<title>A &amp; B</title>'],
  ['Unquoted attribute', '<item id=1/>', '<item id="1"/>'],
  ['Case mismatch', '<Tool>XML</tool>', '<Tool>XML</Tool>'],
  ['Multiple root elements', '<a>1</a><b>2</b>', '<root><a>1</a><b>2</b></root>'],
];

const ENTITIES = [
  ['&', '&amp;', 'Ampersand — must always be escaped in text and attributes'],
  ['<', '&lt;', 'Less-than — opens a tag, so literal "<" must be escaped'],
  ['>', '&gt;', 'Greater-than — recommended in text and required inside "]]>"'],
  ['"', '&quot;', 'Double quote — required inside double-quoted attribute values'],
  ["'", '&apos;', 'Single quote — required inside single-quoted attribute values'],
];

const USES = [
  [
    'SEO Sitemaps & RSS / Atom Feeds',
    'Verify that sitemap.xml, news sitemaps, and RSS feeds are well-formed and properly escape "&" in query URLs before submitting them to Google Search Console.',
  ],
  [
    'SOAP APIs, WSDL & Enterprise Integrations',
    'Pretty-print single-line SOAP responses and banking or shipping XML payloads so deeply nested namespaces and fields are easy to debug.',
  ],
  [
    'App Configs, Maven & Android Layouts',
    'Clean up pom.xml, web.xml, .csproj, and Android XML resource files with consistent 2- or 4-space indentation before code review.',
  ],
  [
    'Inspecting & Compacting SVG Graphics',
    'Because SVG is XML, you can beautify exported vector markup to tweak paths and viewBox attributes—or minify it to trim comments and gaps.',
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

export function XmlFormatterPage() {
  useEffect(() => {
    const url = `${SITE_CONFIG.url}/xml-formatter`;
    applyPageSeo({
      title: 'XML Formatter & Validator Online (Beautify & Minify) | VerdiTools',
      description:
        'Format, minify, and validate XML well-formedness online with 2- or 4-space indentation and CDATA protection. Works with SVG, RSS, SOAP, and sitemaps—100% private in your browser.',
      path: '/xml-formatter',
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'WebApplication',
          name: 'VerdiTools XML Formatter & Validator',
          url,
          applicationCategory: 'DeveloperApplication',
          operatingSystem: 'Any',
          description:
            'Free browser-based XML formatter, well-formedness validator, and minifier supporting 2- or 4-space indentation and verbatim CDATA preservation.',
          offers: {'@type': 'Offer', price: '0', priceCurrency: 'USD'},
        },
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            {'@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_CONFIG.url}/`},
            {'@type': 'ListItem', position: 2, name: 'Developer Tools', item: `${SITE_CONFIG.url}/categories#developer`},
            {'@type': 'ListItem', position: 3, name: 'XML Formatter', item: url},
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
              {label: 'XML Formatter'},
            ]}
          />
          <h1 className="font-display text-[clamp(2rem,4vw,3rem)] font-semibold leading-tight text-[#052E16]">
            XML Formatter and Validator
          </h1>
          <p className="mb-7 mt-3 max-w-2xl text-base leading-relaxed text-[#374151]">
            Validate XML well-formedness live, pretty-print nested tags with 2 or 4 spaces, or minify XML while keeping{' '}
            <code>CDATA</code> blocks intact—100% locally in your browser.
          </p>
          <XmlFormatter />
        </div>
      </section>

      <div className="mx-auto max-w-[1100px] px-4 sm:px-6 lg:px-8">
        <AdPlaceholder slotId="xml-formatter-below-tool" />
      </div>

      <article className="mx-auto max-w-[860px] space-y-6 px-4 py-12 text-base leading-relaxed text-[#1F2937] sm:px-6">
        <section className={CARD}>
          <h2 className={H2}>What Is an XML Formatter &amp; Validator?</h2>
          <p className="mt-4">
            <strong>XML</strong> (Extensible Markup Language) powers XML sitemaps, RSS and Atom feeds, SVG vector
            graphics, Android layout files, Maven/Gradle configs, and enterprise SOAP APIs. In production, XML often
            arrives compressed onto a single line with zero indentation—making it hard to read and even harder to spot a
            mismatched closing tag or bare ampersand.
          </p>
          <p className="mt-3">
            This <strong>XML Formatter &amp; Validator</strong> checks your markup live using the browser’s XML parser.
            If your document is well-formed, you immediately get clean 2-space or 4-space indentation (keeping short{' '}
            <code>&lt;tag&gt;value&lt;/tag&gt;</code> pairs neatly on one line) or a compact minified copy with live
            byte size. If there is a syntax error, the red status banner shows the exact parser message so you can fix
            it right away.
          </p>
        </section>

        <section className={CARD}>
          <h2 className={H2}>How to Format, Check, or Minify XML in 3 Steps</h2>
          <ol className="mt-4 list-decimal space-y-2.5 pl-5">
            <li>
              <strong>Paste your XML</strong> into the left box (or click <strong>Try sample</strong> to test with a
              compact XML catalog).
            </li>
            <li>
              <strong>Check the live status banner:</strong> green confirms <strong>Well-formed XML</strong>; red
              explains the exact syntax issue to fix.
            </li>
            <li>
              <strong>Pick your output style</strong> (<strong>Format 2 spaces</strong>,{' '}
              <strong>Format 4 spaces</strong>, or <strong>Minify</strong>) and click <strong>Copy result</strong> or{' '}
              <strong>Download</strong> (saves as <code>formatted.xml</code>).
            </li>
          </ol>
        </section>

        <section className={CARD}>
          <h2 className={H2}>All 3 Modes Compared</h2>
          <Table head={['Mode', 'Output style', 'Best used for']} rows={MODES} />
        </section>

        <section className={CARD}>
          <h2 className={H2}>Before and After Example</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <div>
              <p className="mb-1.5 text-xs font-bold uppercase tracking-wide text-[#991B1B]">Before (single line)</p>
              <pre className="overflow-x-auto whitespace-pre-wrap break-all rounded-xl border border-[#FECACA] bg-[#FEF2F2] p-4 font-mono text-xs">
                {'<?xml version="1.0" encoding="UTF-8"?><urlset><url><loc>https://example.com/</loc></url></urlset>'}
              </pre>
            </div>
            <div>
              <p className="mb-1.5 text-xs font-bold uppercase tracking-wide text-[#14532D]">After (2-space format)</p>
              <pre className="overflow-x-auto whitespace-pre-wrap rounded-xl border border-[#A7D3B6] bg-[#DCFCE7] p-4 font-mono text-xs">
                {'<?xml version="1.0" encoding="UTF-8"?>\n<urlset>\n  <url>\n    <loc>https://example.com/</loc>\n  </url>\n</urlset>'}
              </pre>
            </div>
          </div>
        </section>

        <section className={CARD}>
          <h2 className={H2}>Well-Formed XML vs. Valid XML</h2>
          <p className="mt-4">
            In XML terminology, “well-formed” and “valid” mean two different things:
          </p>
          <h3 className={H3}>Well-formed XML (what this tool checks)</h3>
          <p className="mt-1.5">
            Every XML document must satisfy the universal W3C syntax rules: a single root element, matching
            case-sensitive start and end tags, proper nesting, quoted attribute values, and properly escaped special
            characters. Any XML parser refuses a document that is not well-formed.
          </p>
          <h3 className={H3}>Valid XML (schema compliance)</h3>
          <p className="mt-1.5">
            A document is “valid” when it is well-formed <em>and</em> obeys a specific contract—such as an{' '}
            <strong>XSD</strong> (XML Schema) or <strong>DTD</strong>—that dictates which tags are required, what order
            they must appear in, and what data types they hold. Schema validation requires the external XSD or DTD file
            itself.
          </p>
        </section>

        <section className={CARD}>
          <h2 className={H2}>6 Common XML Syntax Errors (and How to Fix Them)</h2>
          <p className="mt-4">
            Because XML parsers are far stricter than HTML browsers, a single missing quote or unescaped symbol stops
            parsing completely. Here are the six most frequent culprits:
          </p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {ERRORS.map(([name, wrong, right]) => (
              <div key={name} className="rounded-xl border-t-4 border-[#14532D] bg-[#F0FDF4] p-4">
                <h3 className="font-bold text-[#052E16]">{name}</h3>
                <p className="mt-2 break-words font-mono text-sm text-[#991B1B]">Wrong: {wrong}</p>
                <p className="mt-1 break-words font-mono text-sm text-[#14532D]">Right: {right}</p>
              </div>
            ))}
          </div>
        </section>

        <section className={CARD}>
          <h2 className={H2}>The 5 Predefined XML Entities &amp; CDATA Sections</h2>
          <p className="mt-4">
            Unlike HTML, XML only defines five built-in named entities (HTML entities like <code>&amp;nbsp;</code> or{' '}
            <code>&amp;copy;</code> will trigger an undefined-entity error in plain XML unless declared in a DTD):
          </p>
          <Table head={['Char', 'XML Entity', 'When to escape']} rows={ENTITIES} />
          <h3 className={H3}>When to use CDATA instead of entities</h3>
          <p className="mt-1.5">
            If an element contains code snippets, HTML markup, or URLs full of <code>&lt;</code> and <code>&amp;</code>{' '}
            symbols, wrapping it in <code>{'<![CDATA[ ... ]]>'}</code> tells the XML parser to treat everything inside
            as raw character data. VerdiTools protects every <code>CDATA</code> section verbatim in both Format and
            Minify modes.
          </p>
        </section>

        <section className={CARD}>
          <h2 className={H2}>Where Developers &amp; SEOs Use XML Formatting</h2>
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
          <h2 className={H2}>Related Markup &amp; SEO Tools</h2>
          <ul className="mt-4 list-disc space-y-2.5 pl-5">
            <li>
              <strong>Building a sitemap from scratch?</strong> Generate a valid <code>sitemap.xml</code> with priorities
              and change frequencies in the{' '}
              <Link href="/sitemap-generator" className={LINK}>
                XML Sitemap Generator
              </Link>
              .
            </li>
            <li>
              <strong>Working with JSON APIs instead?</strong> Format, validate, sort keys, and minify in the{' '}
              <Link href="/json-formatter" className={LINK}>
                JSON Formatter &amp; Validator
              </Link>
              .
            </li>
            <li>
              <strong>Formatting web pages or escaping entities?</strong> Use the{' '}
              <Link href="/html-formatter" className={LINK}>
                HTML Formatter &amp; Encoder
              </Link>
              .
            </li>
            <li>
              <strong>Comparing two XML configs?</strong> Format both here with 2 spaces, then inspect changes line by
              line in the{' '}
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
            Every check and transformation happens locally on your own device using your browser’s XML parser. No files
            are uploaded, no external DTDs are fetched, and nothing is logged. Explore more private developer utilities
            in{' '}
            <Link href="/all-tools" className={LINK}>
              all free tools on VerdiTools
            </Link>
            .
          </p>
        </section>

        <section className="flex flex-col gap-4 rounded-2xl bg-[#052E16] p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-display text-xl font-semibold text-white">Need to generate a sitemap.xml file?</h2>
            <p className="mt-1 text-sm text-[#DCFCE7]">
              Turn a list of URLs into a clean, search-engine-ready XML sitemap with lastmod, changefreq, and priority.
            </p>
          </div>
          <Link
            href="/sitemap-generator"
            className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-[#4ADE80] px-6 font-bold text-[#052E16] hover:bg-[#86EFAC]"
          >
            Open XML Sitemap Generator <ArrowRight size={17} aria-hidden="true" />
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