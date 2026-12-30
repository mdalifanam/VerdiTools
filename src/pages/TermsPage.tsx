import {useEffect} from 'react';
import {Breadcrumb} from '../components/Breadcrumb';
import {Link} from '../components/Router';
import {applyPageSeo} from '../lib/seo';
import {SITE_CONFIG} from '../lib/site';

const LINK = 'font-semibold text-[#14532D] underline underline-offset-2';

const SECTIONS: [string, string][] = [
  ['1. Acceptance', 'By using VerdiTools at tools.shavesmartly.com, you agree to these terms. If you do not agree, please do not use the website.'],
  ['2. Permitted use', 'The tools are free for personal, educational and commercial work. Use the site lawfully. Do not try to disrupt it, send excessive automated requests or bypass its safeguards.'],
  ['3. Redirect Checker', 'Only check addresses you are allowed to request. Do not use the checker to attack, probe or overload other systems. We may limit or block its use.'],
  ['4. Your content', 'You keep ownership of, and responsibility for, the text, code and other material you enter. We claim no rights over it.'],
  ['5. Accuracy', 'The tools are provided as they are, without warranties. Counts, conversions, formatting, previews and date results can be wrong or differ from other software. Check important results, and keep a copy of your original data.'],
  ['6. Advertising and external links', 'The site may show ads and link to other websites. We do not control their content or practices.'],
  ['7. Limitation of liability', 'To the fullest extent permitted by law, VerdiTools is not liable for indirect, incidental or consequential damages from using, or being unable to use, the website.'],
  ['8. Changes', 'We may change the tools or these terms. The date at the top shows the latest version. Continued use means you accept the updated terms.'],
];

export function TermsPage() {
  useEffect(() => {
    applyPageSeo({
      title: 'Terms & Conditions — VerdiTools',
      description: 'The terms for using the free online tools on VerdiTools.',
      path: '/terms',
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          {'@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_CONFIG.url}/`},
          {'@type': 'ListItem', position: 2, name: 'Terms', item: `${SITE_CONFIG.url}/terms`},
        ],
      },
    });
  }, []);

  return (
    <main className="bg-[#E8F3EC]">
      <article className="mx-auto max-w-[860px] px-4 py-10 sm:px-6 sm:py-14">
        <Breadcrumb items={[{label: 'Home', href: '/'}, {label: 'Terms'}]} />
        <h1 className="font-display text-[clamp(2rem,4vw,3rem)] font-semibold leading-tight text-[#052E16]">Terms &amp; Conditions</h1>
        <p className="mt-3 text-sm text-[#374151]">Last updated: December 30, 2026</p>

        <div className="mt-8 space-y-4 leading-relaxed text-[#1F2937]">
          {SECTIONS.map(([title, text]) => (
            <section key={title} className="rounded-2xl border-2 border-[#A7D3B6] bg-white p-5 sm:p-7">
              <h2 className="font-display text-xl font-semibold text-[#052E16]">{title}</h2>
              <p className="mt-3">{text}</p>
            </section>
          ))}
          <p>Questions? Use the <Link href="/contact" className={LINK}>Contact page</Link>. See also the <Link href="/privacy-policy" className={LINK}>Privacy Policy</Link>.</p>
        </div>
      </article>
    </main>
  );
}