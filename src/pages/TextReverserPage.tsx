import {useEffect} from 'react';
import {ArrowRight} from 'lucide-react';
import {AdPlaceholder} from '../components/AdPlaceholder';
import {Breadcrumb} from '../components/Breadcrumb';
import {FAQ, type FAQItem} from '../components/FAQ';
import {Link} from '../components/Router';
import {TextReverser} from '../features/text-reverser/TextReverser';
import {applyPageSeo} from '../lib/seo';
import {SITE_CONFIG} from '../lib/site';

const H2 = 'border-l-[5px] border-[#166534] pl-3 font-display text-2xl font-semibold text-[#052E16]';
const H3 = 'mt-5 font-display text-lg font-semibold text-[#052E16]';
const CARD = 'rounded-2xl border-2 border-[#A7D3B6] bg-white p-5 shadow-md shadow-[#052E16]/10 sm:p-7';
const LINK = 'font-semibold text-[#14532D] underline underline-offset-2 hover:text-[#052E16]';

const FAQS: FAQItem[] = [
  {
    question: 'Does this Text Reverser upload, log, or save my text?',
    answer:
      'No. Every reversal and palindrome check runs locally inside your browser using JavaScript. Your text never leaves your device, so it is safe for private notes, logs, usernames, and test strings.',
  },
  {
    question: 'How do I reverse text backwards online?',
    answer:
      'Type or paste your text into the left box. Reverse letters is selected by default, so the backwards version appears live on the right as you type. Click Copy result or Download to save it.',
  },
  {
    question: 'What is the difference between Reverse word order and Flip each word?',
    answer:
      'Reverse word order swaps the position of the words while keeping each word spelled normally ("good morning friend" becomes "friend morning good"). Flip each word keeps the words in their original order but reverses the letters inside every word ("good morning friend" becomes "doog gninrom dneirf").',
  },
  {
    question: 'Does it work with emojis, accented letters, and non-English scripts?',
    answer:
      'Yes. Unlike basic tools that split raw UTF-16 code units and corrupt emojis into broken symbols, this reverser segments text by visible grapheme clusters. Multi-character emojis (like flags or family emojis), accented letters, and non-Latin scripts stay intact when reversed, though final display still depends on the font and app you paste into.',
  },
  {
    question: 'How does the built-in palindrome checker work?',
    answer:
      'Whenever you type or paste text, the tool strips spaces, punctuation, and letter casing in the background and checks whether the remaining letters and numbers read the same forwards and backwards. If they match—such as "level", "racecar", or "A man, a plan, a canal: Panama"—the status bar below the editor automatically lets you know your text is a palindrome.',
  },
  {
    question: 'Does this tool create mirrored or upside-down letters?',
    answer:
      'No. It changes the sequence of characters, words, or lines while keeping standard readable characters. It does not substitute stylized upside-down Unicode glyphs or visually mirror the shape of each letter.',
  },
  {
    question: 'How do I flip the order of a multi-line list or log file?',
    answer:
      'Click the Reverse line order button. That moves the bottom line to the top and the top line to the bottom without changing any letters or words inside each line—handy for turning oldest-first logs or chat exports into newest-first order.',
  },
  {
    question: 'Why does Reverse word order keep my line breaks intact?',
    answer:
      'In Reverse word order and Flip each word modes, each line is processed independently and original spacing between words is preserved. That way multi-line poems, lists, or paragraphs keep their structure instead of collapsing into one block.',
  },
  {
    question: 'Can I reverse backwards text back to normal?',
    answer:
      'Yes. Reversing is completely symmetrical—paste the backwards text into the left box using the same mode (for example, Reverse letters) and the original readable text appears immediately on the right.',
  },
  {
    question: 'Is there a character limit, and is the Text Reverser free?',
    answer:
      'There is no artificial character limit, no sign-up, and no paywall. Everything runs locally on your device, so short captions, puzzles, and long multi-line lists reverse instantly on desktop or mobile.',
  },
];

const MODE_TABLE = [
  [
    'Reverse letters',
    'good morning friend',
    'dneirf gninrom doog',
    'Backwards text, puzzles, palindrome checks, and string testing',
  ],
  [
    'Reverse word order',
    'good morning friend',
    'friend morning good',
    'Swapping name order (First Last → Last First) or playful captions',
  ],
  [
    'Flip each word',
    'good morning friend',
    'doog gninrom dneirf',
    'Readable-order riddles where every individual word is spelled backwards',
  ],
  [
    'Reverse line order',
    'Line 1 ↵ Line 2 ↵ Line 3',
    'Line 3 ↵ Line 2 ↵ Line 1',
    'Flipping chronological logs, chat exports, or lists top-to-bottom',
  ],
];

const PALINDROME_EXAMPLES = [
  ['Single words', 'level, civic, radar, kayak, madam, racecar', 'Classic word palindromes that read identically either way'],
  ['Numbers & dates', '12321, 2002, 12/02/2021', 'Numeric palindromes; punctuation and slashes are ignored'],
  ['Short phrases', 'Never odd or even · Was it a car or a cat I saw?', 'Spaces and capitals are ignored during the palindrome check'],
  ['Famous sentences', 'A man, a plan, a canal: Panama', 'Colons, commas, and spaces are skipped so sentence palindromes match'],
];

const USES = [
  [
    'Word Puzzles, Riddles & Games',
    'Encode clues for scavenger hunts, classroom quizzes, escape rooms, or playful group chats where readers have to flip the message to read it.',
  ],
  [
    'Flipping Lists & Chronological Logs',
    'Use Reverse line order to turn oldest-at-the-top server logs, chat histories, or to-do lists into newest-first order in one click.',
  ],
  [
    'Palindrome Checking & Wordplay',
    'Test candidate words, names, and full sentences instantly—the live status bar flags palindromes automatically without manual comparison.',
  ],
  [
    'Developer String & Unicode Testing',
    'Verify how your app, database, or UI handles reversed input, right-to-left text direction, combining accents, and multi-byte emoji sequences.',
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

export function TextReverserPage() {
  useEffect(() => {
    const url = `${SITE_CONFIG.url}/text-reverser`;
    applyPageSeo({
      title: 'Text Reverser: Reverse Text & Words Online | VerdiTools',
      description:
        'Reverse text backwards, flip word order, reverse each word, or invert line order live. Emoji-safe Unicode text reverser with built-in palindrome check.',
      path: '/text-reverser',
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'WebApplication',
          name: 'VerdiTools Text Reverser',
          url,
          applicationCategory: 'UtilitiesApplication',
          operatingSystem: 'Any',
          description:
            'Free browser-based text reverser to reverse letters, reverse word order, flip each word, or reverse line order with grapheme-safe Unicode support and automatic palindrome detection.',
          offers: {'@type': 'Offer', price: '0', priceCurrency: 'USD'},
        },
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            {'@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_CONFIG.url}/`},
            {'@type': 'ListItem', position: 2, name: 'Text Tools', item: `${SITE_CONFIG.url}/categories#text`},
            {'@type': 'ListItem', position: 3, name: 'Text Reverser', item: url},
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
              {label: 'Text Reverser'},
            ]}
          />
          <h1 className="font-display text-[clamp(2rem,4vw,3rem)] font-semibold leading-tight text-[#052E16]">
            Text Reverser: Write Text Backwards
          </h1>
          <p className="mb-7 mt-3 max-w-2xl text-base leading-relaxed text-[#374151]">
            Reverse letters, flip word order, mirror individual words, or invert a multi-line list live—with emoji-safe
            Unicode handling and automatic palindrome detection.
          </p>
          <TextReverser />
        </div>
      </section>

      <div className="mx-auto max-w-[1100px] px-4 sm:px-6 lg:px-8">
        <AdPlaceholder slotId="text-reverser-below-tool" />
      </div>

      <article className="mx-auto max-w-[860px] space-y-6 px-4 py-12 text-base leading-relaxed text-[#1F2937] sm:px-6">
        <section className={CARD}>
          <h2 className={H2}>What Is an Online Text Reverser?</h2>
          <p className="mt-4">
            A <strong>Text Reverser</strong> flips the order of characters, words, or lines in any passage of text.
            Sometimes you want a full backwards string for a puzzle, social caption, or palindrome check. Other times
            you only want to flip the order of lines in a chronological log, or swap word order on every line without
            scrambling the spelling.
          </p>
          <p className="mt-3">
            Type or paste your text on the left, pick one of the four modes above, and the reversed version updates
            instantly on the right. There is no button to hunt for, no account wall, and nothing is sent to a server.
          </p>
        </section>

        <section className={CARD}>
          <h2 className={H2}>How to Reverse Text in 3 Steps</h2>
          <ol className="mt-4 list-decimal space-y-2.5 pl-5">
            <li>
              <strong>Enter or paste your text</strong> into the <strong>Your text</strong> box on the left (or click{' '}
              <strong>Try sample</strong> to preview how multi-line text reverses).
            </li>
            <li>
              <strong>Pick a reverse mode:</strong> choose <strong>Reverse letters</strong>,{' '}
              <strong>Reverse word order</strong>, <strong>Flip each word</strong>, or{' '}
              <strong>Reverse line order</strong>.
            </li>
            <li>
              <strong>Copy or download</strong> your output with <strong>Copy result</strong> or{' '}
              <strong>Download</strong> (saves as a plain UTF-8 <code>.txt</code> file).
            </li>
          </ol>
        </section>

        <section className={CARD}>
          <h2 className={H2}>All 4 Reverse Modes Compared</h2>
          <p className="mt-4">
            Different tasks need different kinds of reversal. Here is how each mode transforms the exact same input:
          </p>
          <Table head={['Mode', 'Input', 'Output', 'Best used for']} rows={MODE_TABLE} />
        </section>

        <section className={CARD}>
          <h2 className={H2}>Why Emoji-Safe (Grapheme) Reversal Matters</h2>
          <p className="mt-4">
            Many older online text reversers simply split a string on raw UTF-16 code units. That works fine for plain
            English letters, but the moment you include an emoji, a country flag, a skin-tone modifier, or an accented
            letter built with a combining mark, naive reversal splits the character in half and spits out garbled
            question marks.
          </p>
          <p className="mt-3">
            VerdiTools reverses text by <strong>visible grapheme clusters</strong> using the browser’s{' '}
            <code>Intl.Segmenter</code> API. That keeps compound emojis, accented European characters, and non-Latin
            scripts intact when flipped, and the output box uses automatic text direction (<code>dir=&quot;auto&quot;</code>)
            so mixed-language lines display cleanly.
          </p>
        </section>

        <section className={CARD}>
          <h2 className={H2}>Built-In Palindrome Checker</h2>
          <p className="mt-4">
            A <strong>palindrome</strong> is a word, number, or phrase that reads the same forwards and backwards once
            you ignore capitalization, spaces, and punctuation. As you type into the Text Reverser, it checks your input
            automatically and shows a confirmation note in the status line whenever it detects a match.
          </p>
          <Table head={['Type', 'Examples to try', 'How it checks']} rows={PALINDROME_EXAMPLES} />
        </section>

        <section className={CARD}>
          <h2 className={H2}>Backwards Text vs. Mirrored or Upside-Down Letters</h2>
          <p className="mt-4">
            It is easy to mix up three different styles when searching for “mirror text”:
          </p>
          <h3 className={H3}>1. Backwards text (what this tool produces)</h3>
          <p className="mt-1.5">
            Reverses the sequence of normal characters so <code>hello</code> becomes <code>olleh</code>. Because every
            character remains a standard letter, it pastes reliably into any website, database, spreadsheet, or chat
            app without font glitches.
          </p>
          <h3 className={H3}>2. Upside-down Unicode text</h3>
          <p className="mt-1.5">
            Swaps letters for unrelated phonetic Unicode symbols that visually resemble rotated letters (like{' '}
            <code>oʃʃǝɥ</code>). That is purely decorative and often breaks screen readers and search.
          </p>
          <h3 className={H3}>3. True mirror-image graphics</h3>
          <p className="mt-1.5">
            Flips the visual shape of each glyph horizontally (like the word “AMBULANCE” on the front of an emergency
            vehicle). That requires CSS transforms (<code>transform: scaleX(-1)</code>) or an image editor rather than
            plain text.
          </p>
        </section>

        <section className={CARD}>
          <h2 className={H2}>What People Use a Text Reverser For</h2>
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
          <h2 className={H2}>Pair With Other Free Text Tools</h2>
          <ul className="mt-4 list-disc space-y-2.5 pl-5">
            <li>
              <strong>Need alphabetical or random order instead?</strong> Sort lines A–Z, Z–A, by length, or shuffle
              them in the{' '}
              <Link href="/text-sorter" className={LINK}>
                Text Sorter &amp; Duplicate Remover
              </Link>
              .
            </li>
            <li>
              <strong>Tidy spaces before reversing:</strong> Strip extra spaces, blank lines, or HTML tags first in the{' '}
              <Link href="/text-cleaner" className={LINK}>
                Text Cleaner
              </Link>
              .
            </li>
            <li>
              <strong>Change letter capitalization:</strong> Switch to UPPER CASE, lower case, Title Case, or camelCase
              in the{' '}
              <Link href="/case-converter" className={LINK}>
                Case Converter
              </Link>
              .
            </li>
            <li>
              <strong>Check character and word counts:</strong> Measure length and reading time in the{' '}
              <Link href="/word-counter" className={LINK}>
                Word Counter
              </Link>
              .
            </li>
          </ul>
        </section>

        <section className={CARD}>
          <h2 className={H2}>Private by Design — Runs 100% in Your Browser</h2>
          <p className="mt-4">
            All text reversal and palindrome detection happen locally on your own device with zero server uploads or
            tracking. Looking for more browser utilities? Browse{' '}
            <Link href="/all-tools" className={LINK}>
              all free tools on VerdiTools
            </Link>
            .
          </p>
        </section>

        <section className="flex flex-col gap-4 rounded-2xl bg-[#052E16] p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-display text-xl font-semibold text-white">Need to sort or deduplicate a list?</h2>
            <p className="mt-1 text-sm text-[#DCFCE7]">
              Alphabetize lines A–Z, sort by length, shuffle randomly, and remove duplicate lines in one click.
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