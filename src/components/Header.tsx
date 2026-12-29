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
      <header className="sticky top-0 z-40 border-b border-[#166534] bg-[#052E16] shadow-lg shadow-black/20">
        <div className="mx-auto flex h-[68px] max-w-[1200px] items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          <Link href="/" aria-label="VerdiTools home" className="inline-flex shrink-0 items-center rounded-md focus-visible:outline-white">
            <BrandLogo light />
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
            {SITE_CONFIG.navLinks.map((item) => {
              const active = isNavActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`vt-transition inline-flex min-h-10 items-center whitespace-nowrap rounded-lg px-3 text-sm font-semibold focus-visible:outline-white lg:px-4 ${
                    active ? 'bg-[#166534] text-white' : 'text-[#DCFCE7] hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search tools"
              title="Search tools (Ctrl+K)"
              className="vt-transition inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/25 text-white hover:bg-white/10 focus-visible:outline-white"
            >
              <Search size={19} aria-hidden="true" />
            </button>

            <Link
              href="/all-tools"
              className="vt-transition hidden h-11 items-center whitespace-nowrap rounded-xl bg-[#4ADE80] px-5 text-sm font-bold text-[#052E16] shadow-md hover:bg-[#86EFAC] focus-visible:outline-white active:scale-[0.97] sm:inline-flex md:hidden lg:inline-flex"
            >
              Explore Tools
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((open) => !open)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="vt-transition inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#166534] text-white focus-visible:outline-white md:hidden"
            >
              {mobileOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <nav aria-label="Mobile" className="border-t border-[#166534] bg-[#052E16] px-4 pb-5 pt-3 md:hidden">
            <div className="flex flex-col gap-1.5">
              {SITE_CONFIG.navLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex min-h-12 items-center rounded-xl px-4 text-[15px] font-semibold ${
                    isNavActive(item.href) ? 'bg-[#166534] text-white' : 'text-[#DCFCE7] hover:bg-white/10'
                  }`}
                >
                  {item.label}
                </Link>
              ))}
              <Link href="/all-tools" className="mt-2 flex min-h-12 items-center justify-center rounded-xl bg-[#4ADE80] text-[15px] font-bold text-[#052E16]">
                Explore Tools
              </Link>
            </div>
          </nav>
        )}
      </header>

      {/* Search overlay */}
      {searchOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Search VerdiTools"
          className="fixed inset-0 z-50 flex items-start justify-center bg-[#021A0D]/70 px-4 pt-20 backdrop-blur-[2px] sm:pt-28"
          onClick={() => setSearchOpen(false)}
        >
          <div
            className="w-full max-w-xl rounded-2xl border-2 border-[#14532D] bg-white p-4 shadow-2xl sm:p-5"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between gap-4">
              <span className="font-display text-sm font-semibold text-[#052E16]">Search VerdiTools</span>
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                aria-label="Close search"
                className="vt-transition inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#DCFCE7] text-[#052E16] hover:bg-[#BBF7D0]"
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>
            <SearchBar autoFocus variant="modal" onSelect={() => setSearchOpen(false)} />
          </div>
        </div>
      )}
    </>
  );
}