import {SITE_CONFIG} from '../lib/site';
import {BrandLogo} from './BrandLogo';
import {Link} from './Router';

const linkClass =
  'vt-transition inline-block py-1.5 text-sm text-[#BBF7D0] hover:text-white hover:underline focus-visible:outline-white';

export function Footer() {
  const year = new Date().getFullYear();
  const {platform, company} = SITE_CONFIG.footerLinks;

  return (
    <footer className="border-t-4 border-[#4ADE80] bg-[#021A0D]">
      <div className="mx-auto max-w-[1200px] px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 border-b border-[#14532D] pb-10 md:flex-row md:items-center md:justify-between">
          <div>
            <Link href="/" aria-label="VerdiTools home" className="inline-flex">
              <BrandLogo light />
            </Link>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-[#DCFCE7]">{SITE_CONFIG.description}</p>
          </div>
          <Link
            href="/all-tools"
            className="vt-transition inline-flex min-h-12 items-center justify-center rounded-xl bg-[#4ADE80] px-6 text-[15px] font-bold text-[#052E16] hover:bg-[#86EFAC] focus-visible:outline-white"
          >
            Explore all tools
          </Link>
        </div>

        <nav aria-label="Tools" className="pt-10">
          <p className="font-display text-base font-semibold text-white">Tools</p>
          <ul className="mt-3 grid grid-cols-2 gap-x-6 md:grid-cols-3 lg:grid-cols-4">
            {platform.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={linkClass}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Information" className="mt-8 border-t border-[#14532D] pt-6">
          <ul className="flex flex-wrap gap-x-6">
            {company.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={linkClass}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <p className="mt-6 text-xs text-[#86EFAC]">&copy; {year} VerdiTools. Free tools, no account required.</p>
      </div>
    </footer>
  );
}