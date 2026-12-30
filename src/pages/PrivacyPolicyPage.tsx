import {useEffect} from 'react';
import {Breadcrumb} from '../components/Breadcrumb';
import {Link} from '../components/Router';
import {applyPageSeo} from '../lib/seo';
import {SITE_CONFIG} from '../lib/site';

const EMAIL = 'alifanam3210@gmail.com';
const LINK = 'font-semibold text-[#14532D] underline underline-offset-2';

const SECTIONS: {title: string; body: string[]}[] = [
  {title: '1. Who we are', body: ['VerdiTools operates tools.shavesmartly.com, a collection of free online tools. No account is needed to use them.']},
  {title: '2. What you type into our tools', body: ['Text, code, dates and files you enter into our tools are processed in your browser. We do not upload or store them.', 'The Redirect Checker is the exception. When you use “Check a URL”, the address you enter is sent to our server, which requests that address and returns the result. Do not enter private links or links containing passwords or tokens.', 'Some preview features load an image from an address you provide. The website hosting that image can then see the request from your browser.']},
  {title: '3. Server logs', body: ['Our hosting provider, Vercel, may record technical information such as IP address, browser type, requested page and time, including the address sent to the Redirect Checker. This is used to run and protect the website.']},
  {title: '4. Search Console', body: ['We use Google Search Console to see how our pages perform in Google Search. It gives us combined search statistics and does not add tracking code or cookies to this website. We do not use Google Analytics.']},
  {title: '5. Advertising and cookies', body: ['We plan to show ads through Google AdSense. When ads are enabled, third-party vendors, including Google, use cookies to serve ads based on your earlier visits to this and other websites.', 'Google’s advertising cookies let it and its partners show ads based on your visits to this site and other sites on the internet. Where the law requires consent, we will ask for it before those cookies are used.']},
  {title: '6. When you contact us', body: ['If you email us, we receive your email address and message and use them only to reply and to handle your request.']},
  {title: '7. Your choices', body: ['You can block or delete cookies in your browser settings. You can ask us what personal information we hold from your messages, or ask us to delete it.']},
  {title: '8. Children', body: ['This website is for a general audience and is not directed at children under 13. We do not knowingly collect their personal information.']},
  {title: '9. Changes', body: ['We may update this policy. The date at the top shows the latest version.']},
];

export function PrivacyPolicyPage() {
  useEffect(() => {
    applyPageSeo({
      title: 'Privacy Policy — VerdiTools',
      description: 'How VerdiTools handles your data, server logs, cookies and advertising.',
      path: '/privacy-policy',
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          {'@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_CONFIG.url}/`},
          {'@type': 'ListItem', position: 2, name: 'Privacy Policy', item: `${SITE_CONFIG.url}/privacy-policy`},
        ],
      },
    });
  }, []);

  return (
    <main className="bg-[#E8F3EC]">
      <article className="mx-auto max-w-[860px] px-4 py-10 sm:px-6 sm:py-14">
        <Breadcrumb items={[{label: 'Home', href: '/'}, {label: 'Privacy Policy'}]} />
        <h1 className="font-display text-[clamp(2rem,4vw,3rem)] font-semibold leading-tight text-[#052E16]">Privacy Policy</h1>
        <p className="mt-3 text-sm text-[#374151]">Last updated: December 30, 2026</p>

        <div className="mt-8 space-y-4 leading-relaxed text-[#1F2937]">
          {SECTIONS.map((s) => (
            <section key={s.title} className="rounded-2xl border-2 border-[#A7D3B6] bg-white p-5 sm:p-7">
              <h2 className="font-display text-xl font-semibold text-[#052E16]">{s.title}</h2>
              {s.body.map((p) => <p key={p} className="mt-3">{p}</p>)}
            </section>
          ))}

          <section className="rounded-2xl bg-[#052E16] p-5 text-white sm:p-7">
            <h2 className="font-display text-xl font-semibold">10. Contact</h2>
            <p className="mt-3">Questions about privacy: <a href={`mailto:${EMAIL}`} className="break-all font-bold text-[#86EFAC] underline">{EMAIL}</a></p>
          </section>

          <p>
            Learn how <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer" className={LINK}>Google uses data from partner sites</a>, or turn off personalised ads in <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer" className={LINK}>Google Ads Settings</a>. See also our <Link href="/terms" className={LINK}>Terms</Link>.
          </p>
        </div>
      </article>
    </main>
  );
}