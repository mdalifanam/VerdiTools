import {useEffect} from 'react';
import {Breadcrumb} from '../components/Breadcrumb';
import {Link} from '../components/Router';
import {applyPageSeo} from '../lib/seo';
import {SITE_CONFIG} from '../lib/site';

const CARD = 'rounded-2xl border-2 border-[#A7D3B6] bg-white p-5 shadow-md sm:p-7';
const H2 = 'font-display text-xl font-semibold text-[#052E16]';
const BTN = 'inline-flex min-h-12 items-center justify-center rounded-xl px-6 text-[15px] font-bold';

const TOPICS = [
  ['Report a bug', 'Bug report'],
  ['Suggest a tool', 'Tool suggestion'],
  ['Privacy question', 'Privacy question'],
  ['Something else', 'Message'],
];

export function ContactPage() {
  useEffect(() => {
    applyPageSeo({
      title: 'Contact VerdiTools',
      description: 'Email VerdiTools to report a bug, suggest a tool or ask a question.',
      path: '/contact',
      jsonLd: [
        {'@context': 'https://schema.org', '@type': 'ContactPage', name: 'Contact VerdiTools', url: `${SITE_CONFIG.url}/contact`},
        {'@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
          {'@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_CONFIG.url}/`},
          {'@type': 'ListItem', position: 2, name: 'Contact', item: `${SITE_CONFIG.url}/contact`},
        ]},
      ],
    });
  }, []);

  const email = SITE_CONFIG.contactEmail;

  return (
    <main className="bg-[#E8F3EC]">
      <article className="mx-auto max-w-[860px] space-y-4 px-4 py-10 leading-relaxed text-[#1F2937] sm:px-6 sm:py-14">
        <Breadcrumb items={[{label: 'Home', href: '/'}, {label: 'Contact'}]} />
        <h1 className="font-display text-[clamp(2rem,4vw,3rem)] font-semibold leading-tight text-[#052E16]">Contact</h1>
        <p className="text-lg">Choose a topic and your email app will open with the subject filled in.</p>

        <div className="grid gap-3 sm:grid-cols-2">
          {TOPICS.map(([label, subject]) => (
            <a key={subject} href={`mailto:${email}?subject=${encodeURIComponent(`VerdiTools: ${subject}`)}`} className={`${BTN} bg-[#14532D] text-white hover:bg-[#052E16]`}>{label}</a>
          ))}
        </div>

        <section className={CARD}>
          <h2 className={H2}>Email</h2>
          <p className="mt-3 break-all text-lg font-bold text-[#14532D]">{email}</p>
          <p className="mt-3">For a bug, please include the tool name, what you did, what happened and your browser. Do not send passwords, tokens or private documents.</p>
        </section>
      </article>
    </main>
  );
}