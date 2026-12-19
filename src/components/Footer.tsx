import {SITE_CONFIG} from '../lib/site';
import {BrandLogo} from './BrandLogo';
import {Link} from './Router';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#E5E7EB] bg-[#F9FAFB]">
      <div className="mx-auto max-w-[1200px] px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link href="/" className="inline-flex items-center">
              <BrandLogo size="sm" />
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#6B7280]">
              {SITE_CONFIG.tagline} {SITE_CONFIG.description}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:gap-12 md:col-span-7 md:justify-items-end">
            <div>
              <h2 className="font-display text-sm font-semibold text-[#1F2937]">
                Tools &amp; Platform
              </h2>
              <ul className="mt-4 space-y-2.5">
                {SITE_CONFIG.footerLinks.platform.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="vt-transition text-sm text-[#6B7280] hover:text-[#14532D]"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="font-display text-sm font-semibold text-[#1F2937]">
                Information
              </h2>
              <ul className="mt-4 space-y-2.5">
                {SITE_CONFIG.footerLinks.company.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="vt-transition text-sm text-[#6B7280] hover:text-[#14532D]"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-[#E5E7EB] pt-7 text-xs text-[#6B7280] sm:flex-row sm:items-center">
          <p>&copy; {year} VerdiTools. All rights reserved.</p>
          <p>Runs locally in your browser. No account required.</p>
        </div>
      </div>
    </footer>
  );
}
