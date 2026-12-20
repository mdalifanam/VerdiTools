import {useEffect} from 'react';
import {ArrowRight} from 'lucide-react';
import {AdPlaceholder} from '../components/AdPlaceholder';
import {Breadcrumb} from '../components/Breadcrumb';
import {FAQ, type FAQItem} from '../components/FAQ';
import {Link} from '../components/Router';
import {CaseConverter} from '../features/case-converter/CaseConverter';
import {applyPageSeo} from '../lib/seo';
import {SITE_CONFIG} from '../lib/site';

const H2_CLASS =
  'font-display text-[26px] font-medium tracking-[0.005em] text-[#14532D]';
const H3_CLASS = 'font-display text-[20px] font-medium text-[#14532D]';
const LINK_CLASS =
  'font-medium text-[#14532D] underline decoration-[#14532D]/30 underline-offset-2 hover:decoration-[#14532D]';
const TABLE_WRAP_CLASS = 'mt-5 overflow-x-auto rounded-xl border border-[#E5E7EB]';
const TABLE_CLASS = 'w-full border-collapse text-left text-[15px]';
const THEAD_CLASS = 'bg-[#F9FAFB] text-[#14532D]';
const TH_CLASS = 'px-4 py-3 font-medium';
const TBODY_CLASS = 'divide-y divide-[#E5E7EB]';

const CASE_CONVERTER_FAQS: FAQItem[] = [
  {
    question: 'Does the Case Converter upload my text to a server?',
    answer:
      'No. The conversion happens in your browser, on your own device. Your text isn’t sent anywhere, saved, or logged, so it’s fine to paste in drafts, client work, or code.',
  },
  {
    question: 'How does Title Case decide which words stay lowercase?',
    answer:
      'Small words in the middle of a headline stay lowercase: articles like a, an and the, short conjunctions like and, but and or, and short prepositions like in, on, of, to and with. The first word, the last word, and the first word after a colon are always capitalized. Style guides such as AP, Chicago, APA and MLA disagree on some of these small words, so if you’re following one guide strictly, give the result a quick check.',
  },
  {
    question: 'What is the difference between Title Case and Sentence case?',
    answer:
      'Title Case capitalizes most words in a heading, like “How to Bake Bread at Home”. Sentence case capitalizes only the first word and any proper nouns, like “How to bake bread at home”. Sentence case is the one most websites and apps use today.',
  },
  {
    question: 'Can I turn a phrase into a URL slug or a variable name?',
    answer:
      'Yes. Open the Developer tab in the results and copy what you need: kebab-case for URL slugs and CSS classes, camelCase or PascalCase for code, snake_case for Python and databases, and CONSTANT_CASE for environment variables.',
  },
  {
    question: 'What is the difference between snake_case and kebab-case?',
    answer:
      'They look almost the same. Both use lowercase words, but snake_case joins them with underscores (user_name) and kebab-case joins them with hyphens (user-name). Python and databases lean towards snake_case. URLs and CSS lean towards kebab-case.',
  },
  {
    question: 'How do I change ALL CAPS text to lowercase?',
    answer:
      'Paste the text, click Convert Text, and copy the lower case version. If you want proper sentences instead, copy the Sentence case version, which lowercases everything and then capitalizes the start of each sentence. Names and the word “I” may need a quick manual fix afterwards.',
  },
  {
    question: 'Will my line breaks and paragraphs stay the same?',
    answer:
      'Yes. The writing formats keep your line breaks and paragraph spacing, so you can convert a long document in one go and paste it straight back.',
  },
  {
    question: 'Is there a limit on how much text I can convert?',
    answer:
      'There’s no set limit, but because everything runs in your browser, very large documents depend on how fast your device is. For normal use, such as essays, articles and long lists, it’s instant.',
  },
  {
    question: 'Is the Case Converter free?',
    answer:
      'Yes, it’s free. There’s no account to create and nothing to install. It works the same on a phone, tablet or computer.',
  },
];

const CASE_ROWS: Array<{name: string; example: string; usage: string}> = [
  {
    name: 'Sentence case',
    example: 'How to bake bread at home',
    usage: 'Body text, app labels, most modern headlines',
  },
  {
    name: 'Title Case',
    example: 'How to Bake Bread at Home',
    usage: 'Blog titles, book titles, slide headings',
  },
  {
    name: 'UPPER CASE',
    example: 'HOW TO BAKE BREAD AT HOME',
    usage: 'Acronyms, labels, short warnings',
  },
  {
    name: 'lower case',
    example: 'how to bake bread at home',
    usage: 'Fixing Caps Lock mistakes, casual text',
  },
  {
    name: 'Capitalized Case',
    example: 'How To Bake Bread At Home',
    usage: 'Names, product lists, simple headings',
  },
  {
    name: 'Inverse case',
    example: 'hOW TO BAKE BREAD AT HOME',
    usage: 'Swaps every letter, mostly for fun',
  },
  {
    name: 'Alternating case',
    example: 'Capitals and small letters take turns',
    usage: 'Memes and sarcastic posts',
  },
  {
    name: 'camelCase',
    example: 'howToBakeBread',
    usage: 'Variables and functions in JavaScript and Java',
  },
  {
    name: 'PascalCase',
    example: 'HowToBakeBread',
    usage: 'Class names and React components',
  },
  {
    name: 'snake_case',
    example: 'how_to_bake_bread',
    usage: 'Python, Ruby, database columns',
  },
  {
    name: 'kebab-case',
    example: 'how-to-bake-bread',
    usage: 'URL slugs, CSS classes, file names',
  },
  {
    name: 'CONSTANT_CASE',
    example: 'HOW_TO_BAKE_BREAD',
    usage: 'Constants and environment variables',
  },
];

const HEADLINE_ROWS: Array<{label: string; result: string}> = [
  {label: 'What you pasted', result: 'THE BEST FREE TOOLS FOR WRITERS'},
  {label: 'Sentence case', result: 'The best free tools for writers'},
  {label: 'Title Case', result: 'The Best Free Tools for Writers'},
  {label: 'camelCase', result: 'theBestFreeToolsForWriters'},
  {label: 'snake_case', result: 'the_best_free_tools_for_writers'},
  {label: 'kebab-case', result: 'the-best-free-tools-for-writers'},
  {label: 'CONSTANT_CASE', result: 'THE_BEST_FREE_TOOLS_FOR_WRITERS'},
];

const LANGUAGE_ROWS: Array<{where: string; style: string}> = [
  {where: 'JavaScript and TypeScript variables, functions', style: 'camelCase'},
  {where: 'React components and classes', style: 'PascalCase'},
  {where: 'Python functions and variables', style: 'snake_case'},
  {where: 'Python and Java constants', style: 'CONSTANT_CASE'},
  {where: 'Java methods and variables', style: 'camelCase'},
  {where: 'Ruby methods and variables', style: 'snake_case'},
  {where: 'CSS classes and HTML file names', style: 'kebab-case'},
  {where: 'Database tables and columns (very common choice)', style: 'snake_case'},
  {where: 'Environment variables', style: 'CONSTANT_CASE'},
];

export function CaseConverterPage() {
  useEffect(() => {
    applyPageSeo({
      title: 'Free Online Case Converter: 12 Formats at Once | VerdiTools',
      description:
        'Convert text to Title Case, UPPERCASE, lowercase, camelCase, snake_case and more in one click. Free, private, and runs in your browser.',
      path: '/case-converter',
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'WebApplication',
          name: 'VerdiTools Case Converter',
          url: `${SITE_CONFIG.url}/case-converter`,
          applicationCategory: 'UtilitiesApplication',
          operatingSystem: 'Any',
          description:
            'Free online case converter for Title Case, Sentence case, UPPERCASE, lowercase, camelCase, snake_case, kebab-case and more. Runs locally in your browser.',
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
              name: 'Case Converter',
              item: `${SITE_CONFIG.url}/case-converter`,
            },
          ],
        },
        {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: CASE_CONVERTER_FAQS.map((item) => ({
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
      <section className="border-b border-[#E5E7EB] bg-[#F9FAFB]/40">
        <div className="mx-auto max-w-[1200px] px-4 pb-16 pt-10 sm:px-6 sm:pb-20 sm:pt-12 lg:px-8">
          <Breadcrumb
            items={[
              {label: 'Home', href: '/'},
              {label: 'Text Tools', href: '/categories#text'},
              {label: 'Case Converter'},
            ]}
          />

          <div className="max-w-2xl">
            <h1 className="font-display text-[clamp(2.25rem,4vw,3.1rem)] font-medium leading-[1.1] tracking-[-0.005em] text-[#14532D]">
              Free Online Case Converter
            </h1>
            <p className="mt-3 text-[16px] leading-relaxed text-[#6B7280]">
              Paste your text once and click Convert Text to generate 12 clean writing
              and developer formats immediately.
            </p>
          </div>

          <div className="mt-9">
            <CaseConverter />
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <AdPlaceholder slotId="case-converter-below-tool" />
      </div>

      <article className="mx-auto max-w-[820px] px-4 py-16 sm:px-6 sm:py-22 lg:px-8">
        <div className="space-y-12 text-[16px] leading-[1.78] text-[#374151]">
          <section>
            <h2 className={H2_CLASS}>What Is a Case Converter?</h2>
            <p className="mt-3.5">
              A case converter changes how your text is capitalized. You paste
              something in, and you get it back as UPPERCASE, lowercase, Title Case,
              camelCase or any of the other styles, without retyping a single word.
            </p>
            <p className="mt-3.5">
              Most people land on a tool like this for one of two reasons. Either
              they typed a whole paragraph with Caps Lock on, or they have a heading
              and can’t remember if “for” should have a capital F. Developers come
              with a different problem: they have a plain phrase and need it as a
              variable name, a CSS class or a URL slug.
            </p>
            <p className="mt-3.5">
              This converter handles all of that in one go. You don’t pick a style
              first. You click the button, look through the twelve results, and copy
              the one you want. Nothing leaves your browser, so there’s nothing to
              upload and nothing to sign up for.
            </p>
          </section>

          <section>
            <h2 className={H2_CLASS}>The 12 Cases at a Glance</h2>
            <p className="mt-3.5">
              Here’s every format the tool produces, with an example and the kind of
              place you’d normally use it.
            </p>
            <div className={TABLE_WRAP_CLASS}>
              <table className={`${TABLE_CLASS} min-w-[560px]`}>
                <thead className={THEAD_CLASS}>
                  <tr>
                    <th className={TH_CLASS}>Case</th>
                    <th className={TH_CLASS}>Example</th>
                    <th className={TH_CLASS}>Where it’s used</th>
                  </tr>
                </thead>
                <tbody className={TBODY_CLASS}>
                  {CASE_ROWS.map((row) => (
                    <tr key={row.name}>
                      <td className="px-4 py-3 font-medium text-[#1F2937]">
                        {row.name}
                      </td>
                      <td className="px-4 py-3">
                        <code className="text-[14px]">{row.example}</code>
                      </td>
                      <td className="px-4 py-3 text-[#6B7280]">{row.usage}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section>
            <h2 className={H2_CLASS}>One Headline, Seven Ways</h2>
            <p className="mt-3.5">
              It’s easier to see the difference than to read about it. Here’s one
              headline that was pasted in all caps and what comes out the other side.
            </p>
            <div className={TABLE_WRAP_CLASS}>
              <table className={`${TABLE_CLASS} min-w-[480px]`}>
                <thead className={THEAD_CLASS}>
                  <tr>
                    <th className={TH_CLASS}>Format</th>
                    <th className={TH_CLASS}>Result</th>
                  </tr>
                </thead>
                <tbody className={TBODY_CLASS}>
                  {HEADLINE_ROWS.map((row) => (
                    <tr key={row.label}>
                      <td className="px-4 py-3 font-medium text-[#1F2937]">
                        {row.label}
                      </td>
                      <td className="px-4 py-3">
                        <code className="text-[14px]">{row.result}</code>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section>
            <h2 className={H2_CLASS}>Which Writing Case Should You Use?</h2>
            <p className="mt-3.5">
              <strong>Sentence case</strong> is the easiest to read, which is why most
              apps, help centers and news sites have moved to it for headlines. Only
              the first word and proper nouns get a capital letter.
            </p>
            <p className="mt-3.5">
              <strong>Title Case</strong> still rules in book titles, formal
              articles, presentation slides and a lot of blog posts. It looks more
              polished, but it needs a little care, which we get to in the next
              section.
            </p>
            <p className="mt-3.5">
              <strong>UPPER CASE</strong> works for short things like acronyms, tags
              and warning labels. A whole paragraph in capitals is tiring to read and
              feels like shouting, so avoid it for anything longer than a line.
            </p>
            <p className="mt-3.5">
              <strong>lower case</strong> is mainly useful as a rescue tool. If you
              typed half a page before noticing Caps Lock was on, paste it in and
              copy the lowercase version.
            </p>
            <p className="mt-3.5">
              <strong>Capitalized Case</strong> puts a capital on every word, with no
              exceptions. It’s fine for names and product lists, but it looks clumsy
              in a real headline because even “of” and “the” get capitals. Inverse
              and alternating case are there for fun and social posts.
            </p>
          </section>

          <section>
            <h2 className={H2_CLASS}>Why Title Case Is Trickier Than It Looks</h2>
            <p className="mt-3.5">
              Ask three editors how to capitalize a headline and you might get three
              different answers. There isn’t one universal rule, because each style
              guide draws the line in a slightly different place.
            </p>
            <p className="mt-3.5">
              They all agree on the basics. The first and last words are capitalized.
              So are nouns, verbs, adjectives, adverbs and pronouns. Short articles
              like “a”, “an” and “the” stay lowercase. The disagreement is about
              prepositions and conjunctions:
            </p>
            <ul className="mt-4 list-disc space-y-2 pl-5 marker:text-[#14532D]">
              <li>
                <strong>AP</strong> capitalizes prepositions with four or more
                letters.
              </li>
              <li>
                <strong>Chicago</strong> waits until a preposition has five or more
                letters.
              </li>
              <li>
                <strong>APA</strong> capitalizes any word with four or more letters.
              </li>
              <li>
                <strong>MLA</strong> capitalizes the major words and keeps
                prepositions lowercase.
              </li>
            </ul>
            <p className="mt-3.5">
              In practice that means “with” gets a capital in AP and APA headlines but
              stays lowercase in Chicago and MLA. Neither is a mistake. They’re just
              different house rules.
            </p>
            <p className="mt-3.5">
              This tool keeps short minor words (a, an, the, and, but, or, in, on,
              of, to, with) lowercase in the middle of a headline, and always
              capitalizes the first word, the last word, and the first word after a
              colon. That matches what most blogs and websites do. If a teacher or
              publisher insists on one specific guide, compare the result against it.
              Automatic converters can also trip over brand names like iPhone or
              acronyms like NASA, so read the output once before you publish it.
            </p>
            <p className="mt-3.5">
              If you’d like to read the rules at the source, the{' '}
              <a
                href="https://apastyle.apa.org/style-grammar-guidelines/capitalization/title-case"
                target="_blank"
                rel="noopener noreferrer"
                className={LINK_CLASS}
              >
                APA title case guidelines
              </a>{' '}
              are short and clear, and{' '}
              <a
                href="https://en.wikipedia.org/wiki/Title_case"
                target="_blank"
                rel="noopener noreferrer"
                className={LINK_CLASS}
              >
                Wikipedia’s title case page
              </a>{' '}
              compares several guides side by side.
            </p>
          </section>

          <section>
            <h2 className={H2_CLASS}>Developer Cases and Where They Belong</h2>
            <p className="mt-3.5">
              Code can’t have spaces in names, so programmers invented a few ways to
              glue words together. None of them is “correct” in general. The right
              one is whatever your language and your team already use.
            </p>

            <h3 className={`${H3_CLASS} mt-6`}>camelCase</h3>
            <p className="mt-2">
              The first word is lowercase and every word after it starts with a
              capital, like <code>userName</code>. It’s the default for variables
              and functions in JavaScript, TypeScript, Java and Swift. The capitals
              in the middle look like a camel’s humps, hence the name.
            </p>

            <h3 className={`${H3_CLASS} mt-6`}>PascalCase</h3>
            <p className="mt-2">
              Same idea, but the first word is capitalized too, like{' '}
              <code>UserProfile</code>. Most languages use it for class names, and
              React uses it for components.
            </p>

            <h3 className={`${H3_CLASS} mt-6`}>snake_case</h3>
            <p className="mt-2">
              All lowercase with underscores between words, like{' '}
              <code>user_name</code>. Python and Ruby developers use it every day,
              and it’s a popular choice for database tables and columns.
            </p>

            <h3 className={`${H3_CLASS} mt-6`}>kebab-case</h3>
            <p className="mt-2">
              All lowercase with hyphens, like <code>user-name</code>. You’ll see it
              in URLs, CSS class names and file names. You usually can’t use it for
              variable names, because many languages read the hyphen as a minus sign.
            </p>

            <h3 className={`${H3_CLASS} mt-6`}>CONSTANT_CASE</h3>
            <p className="mt-2">
              All capitals with underscores, like <code>MAX_RETRY_COUNT</code>. It
              signals a value that shouldn’t change, and it’s the standard format
              for environment variables.
            </p>

            <p className="mt-6">A quick cheat sheet:</p>
            <div className={TABLE_WRAP_CLASS}>
              <table className={`${TABLE_CLASS} min-w-[420px]`}>
                <thead className={THEAD_CLASS}>
                  <tr>
                    <th className={TH_CLASS}>Where</th>
                    <th className={TH_CLASS}>Usual style</th>
                  </tr>
                </thead>
                <tbody className={TBODY_CLASS}>
                  {LANGUAGE_ROWS.map((row) => (
                    <tr key={row.where}>
                      <td className="px-4 py-3">{row.where}</td>
                      <td className="px-4 py-3">
                        <code className="text-[14px]">{row.style}</code>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4">
              Consistency matters more than the style you pick. A project that mixes
              all of them is harder to read than one that sticks to a single choice.
              For rarer styles such as Train-Case and dot.case, the{' '}
              <a
                href="https://en.wikipedia.org/wiki/Naming_convention_(programming)"
                target="_blank"
                rel="noopener noreferrer"
                className={LINK_CLASS}
              >
                naming convention page on Wikipedia
              </a>{' '}
              has a full list.
            </p>
          </section>

          <section>
            <h2 className={H2_CLASS}>Making a Clean URL Slug</h2>
            <p className="mt-3.5">
              A slug is the readable part at the end of a web address, like{' '}
              <code>/the-best-free-tools-for-writers</code>. The simplest way to get
              one is to paste your headline and copy the kebab-case result.
            </p>
            <p className="mt-3.5">
              Search engines generally treat hyphens as word separators and
              underscores less cleanly, so hyphens are the safer choice for URLs. Keep
              slugs short, readable and lowercase, and don’t change them after the
              page is published unless you set up a redirect.
            </p>
          </section>

          <section>
            <h2 className={H2_CLASS}>Fixing Text Typed With Caps Lock On</h2>
            <p className="mt-3.5">
              It happens to everyone. You look up after a few minutes and the whole
              email is in capitals. Instead of deleting it, paste it into the box,
              click Convert Text, and copy either the lower case or the Sentence case
              version.
            </p>
            <p className="mt-3.5">
              Sentence case is usually the better pick, since it brings back the
              capital at the start of each sentence. Skim it afterwards for names and
              for the word “I”, because those may need a capital put back by hand.
            </p>
          </section>

          <section>
            <h2 className={H2_CLASS}>How to Use the Case Converter</h2>
            <ol className="mt-4 list-decimal space-y-2.5 pl-5 marker:font-medium marker:text-[#14532D]">
              <li>Type or paste your text into the editor above.</li>
              <li>
                Click <strong>Convert Text</strong>, or press <code>Ctrl+Enter</code>.
                All 12 versions appear at the top and your original text moves
                underneath.
              </li>
              <li>
                Use the <strong>Writing</strong> and <strong>Developer</strong> tabs
                to narrow the list, then copy any result with one click.
              </li>
              <li>
                Need everything at once? <strong>Copy all</strong> and{' '}
                <strong>Download TXT</strong> export every version together.
              </li>
            </ol>
          </section>

          <section>
            <h2 className={H2_CLASS}>Your Text Stays on Your Device</h2>
            <p className="mt-3.5">
              Every conversion runs inside your browser. The text isn’t sent to a
              server, stored, or logged, and you don’t need an account. That makes it
              safe for unpublished drafts, work documents and private code.
            </p>
            <p className="mt-3.5">
              Looking for something else? Have a look at our other{' '}
              <Link href="/categories#text" className={LINK_CLASS}>
                text tools
              </Link>{' '}
              or browse{' '}
              <Link href="/all-tools" className={LINK_CLASS}>
                everything on VerdiTools
              </Link>
              .
            </p>
          </section>

          <section className="flex flex-col gap-4 rounded-2xl border border-[#E5E7EB] bg-[#F0FDF4]/60 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-7">
            <div>
              <h2 className="font-display text-xl font-medium tracking-[0.005em] text-[#14532D]">
                Need to check word count or reading time?
              </h2>
              <p className="mt-1 text-sm text-[#4B5563]">
                The Word Counter shows words, characters, sentences, reading time and
                common character limits for titles and social posts.
              </p>
            </div>
            <Link
              href="/word-counter"
              className="vt-transition inline-flex min-h-11 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#14532D] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#166534]"
            >
              <span>Open Word Counter</span>
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </section>

          <section id="faq" className="pt-2">
            <h2 className={H2_CLASS}>Frequently Asked Questions</h2>
            <div className="mt-6">
              <FAQ items={CASE_CONVERTER_FAQS} defaultOpenIndex={0} />
            </div>
          </section>
        </div>
      </article>
    </main>
  );
}