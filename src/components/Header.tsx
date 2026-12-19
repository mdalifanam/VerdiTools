import {useEffect, useState} from 'react';
import {Menu, Search, X} from 'lucide-react';
import {SITE_CONFIG} from '../lib/site';
import {BrandLogo} from './BrandLogo';
import {Link, useRouter} from './Router';
import {SearchBar} from './SearchBar';

export function Header() {
  const {pathname, hash} = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
    setSearchOpen(false);
  }, [pathname, hash]);

  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setSearchOpen((open) => !open);
      } else if (event.key === 'Escape') {
        setSearchOpen(false);
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  const isNavActive = (href: string): boolean => {
    if (href === '/') {
      return pathname === '/' && !hash;
    }
    if (href.startsWith('/#')) {
      return pathname === '/' && hash === href.slice(1);
    }
    return pathname === href;
  };

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[#E5E7EB] bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
          {/* Zone 1: Brand mark & wordmark */}
          <Link
            href="/"
            aria-label="VerdiTools home"
            className="inline-flex items-center whitespace-nowrap shrink-0 rounded-md focus-visible:outline-offset-4"
          >
            <BrandLogo />
          </Link>

          {/* Zone 2: Clean single-line navigation links */}
          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#4B5563]"
          >
            {SITE_CONFIG.navLinks.map((item) => {
              const active = isNavActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  data-active={active}
                  className={`vt-nav-link vt-transition whitespace-nowrap shrink-0 ${
                    active ? 'text-[#14532D]' : 'text-[#4B5563] hover:text-[#14532D]'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Zone 3: Search trigger + Primary CTA */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search tools"
              title="Search tools (Ctrl+K)"
              className="vt-transition inline-flex h-9 w-9 items-center justify-center rounded-lg text-[#4B5563] hover:bg-[#F0FDF4] hover:text-[#14532D]"
            >
              <Search size={18} strokeWidth={1.75} />
            </button>

            <Link
              href="/all-tools"
              className="vt-transition hidden sm:inline-flex items-center justify-center whitespace-nowrap shrink-0 rounded-lg bg-[#14532D] px-4 py-2 text-sm font-medium text-white hover:bg-[#166534] active:scale-[0.98]"
            >
              Explore Tools
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((open) => !open)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="vt-transition inline-flex h-10 w-10 items-center justify-center rounded-lg text-[#1F2937] hover:bg-[#F9FAFB] md:hidden"
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile navigation drawer */}
        {mobileOpen && (
          <nav
            aria-label="Mobile"
            className="border-t border-[#E5E7EB] bg-white px-4 pb-5 pt-3 md:hidden"
          >
            <div className="flex flex-col space-y-1">
              {SITE_CONFIG.navLinks.map((item) => {
                const active = isNavActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`vt-transition flex min-h-11 items-center rounded-lg px-3 text-[15px] font-medium ${
                      active
                        ? 'bg-[#F0FDF4] text-[#14532D]'
                        : 'text-[#1F2937] hover:bg-[#F9FAFB] hover:text-[#14532D]'
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <div className="pt-2">
                <Link
                  href="/all-tools"
                  className="vt-transition flex min-h-11 w-full items-center justify-center rounded-lg bg-[#14532D] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#166534]"
                >
                  Explore Tools
                </Link>
              </div>
            </div>
          </nav>
        )}
      </header>

      {/* Lightweight search overlay */}
      {searchOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Search VerdiTools"
          className="fixed inset-0 z-50 flex items-start justify-center bg-[#1F2937]/25 px-4 pt-20 backdrop-blur-[2px] sm:pt-28"
          onClick={() => setSearchOpen(false)}
        >
          <div
            className="w-full max-w-xl rounded-2xl border border-[#E5E7EB] bg-white p-4 shadow-[0_24px_60px_-20px_rgba(17,24,39,0.22)] sm:p-5"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between gap-4">
              <span className="font-display text-sm font-medium text-[#1F2937]">
                Search VerdiTools
              </span>
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                aria-label="Close search"
                className="vt-transition inline-flex h-8 w-8 items-center justify-center rounded-lg text-[#6B7280] hover:bg-[#F9FAFB] hover:text-[#1F2937]"
              >
                <X size={16} />
              </button>
            </div>
            <SearchBar
              autoFocus
              variant="modal"
              onSelect={() => setSearchOpen(false)}
            />
          </div>
        </div>
      )}
    </>
  );
}
