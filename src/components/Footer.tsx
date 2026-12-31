import {SITE_CONFIG} from '../lib/site';
import {getToolsByCategory, TOOL_CATEGORIES} from '../lib/tools';
import {BrandLogo} from './BrandLogo';
import {Link} from './Router';

const linkClass = 'vt-transition inline-block py-1.5 text-sm text-[#BBF7D0] hover:translate-x-1 hover:text-white focus-visible:outline-white';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#052E16]">
      <div className="mx-auto max-w-[1150px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-5 border-b border-white/10 py-10 text-center md:flex-row md:justify-between md:text-left">
          <div>
            <Link href="/" aria-label="VerdiTools home" className="inline-flex">
              <BrandLogo light />
            </Link>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-[#DCFCE7]">Free online tools for everyday tasks. No account needed.</p>
          </div>
          <Link href="/all-tools" className="vt-transition inline-flex min-h-12 items-center rounded-full bg-[#4ADE80] px-7 text-[15px] font-bold text-[#052E16] hover:bg-[#86EFAC] focus-visible:outline-white">
            Explore all tools →
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-x-6 gap-y-8 py-10 md:grid-cols-3 lg:grid-cols-5">
          {TOOL_CATEGORIES.map((category) => (
            <nav key={category.id} aria-label={category.name}>
              <p className="border-b-2 border-[#4ADE80] pb-2 font-display text-base font-semibold text-white">{category.name}</p>
              <ul className="mt-2">
                {getToolsByCategory(category.id).map((tool) => (
                  <li key={tool.id}>
                    <Link href={tool.href} className={linkClass}>{tool.name}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>

      <div className="border-t border-white/10 bg-[#021A0D]">
        <div className="mx-auto flex max-w-[1150px] flex-col items-center gap-3 px-4 py-5 sm:px-6 md:flex-row md:justify-between lg:px-8">
          <p className="text-xs text-[#86EFAC]">&copy; {year} VerdiTools</p>
          <nav aria-label="Information">
            <ul className="flex flex-wrap justify-center gap-x-6">
              {SITE_CONFIG.footerLinks.company.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={linkClass}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  );
}