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
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#052E16]/95 backdrop-blur">
        <div className="mx-auto flex h-[72px] max-w-[1150px] items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          <Link href="/" aria-label="VerdiTools home" className="inline-flex shrink-0 rounded-md focus-visible:outline-white">
            <BrandLogo light />
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-1 rounded-full border border-white/10 bg-white/5 p-1 md:flex">
            {SITE_CONFIG.navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`vt-transition inline-flex min-h-10 items-center whitespace-nowrap rounded-full px-3 text-sm font-semibold focus-visible:outline-white lg:px-5 ${
                  isNavActive(item.href) ? 'bg-[#4ADE80] text-[#052E16]' : 'text-[#DCFCE7] hover:bg-white/10 hover:text-white'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search tools"
              title="Search tools (Ctrl+K)"
              className="vt-transition inline-flex h-11 w-11 items-center justify-center gap-2 rounded-full bg-white text-[#14532D] hover:bg-[#DCFCE7] focus-visible:outline-white lg:w-52 lg:justify-start lg:px-4"
            >
              <Search size={18} aria-hidden="true" />
              <span className="hidden text-sm font-medium text-[#4B5563] lg:inline">Search tools...</span>
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen((open) => !open)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="vt-transition inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#4ADE80] text-[#052E16] focus-visible:outline-white md:hidden"
            >
              {mobileOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <nav aria-label="Mobile" className="border-t border-white/10 bg-[#052E16] px-4 pb-5 pt-3 md:hidden">
            <div className="grid gap-2">
              {SITE_CONFIG.navLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex min-h-12 items-center justify-between rounded-xl px-4 text-[15px] font-semibold ${
                    isNavActive(item.href) ? 'bg-[#4ADE80] text-[#052E16]' : 'bg-white/5 text-[#DCFCE7]'
                  }`}
                >
                  {item.label}
                  <span aria-hidden="true">→</span>
                </Link>
              ))}
            </div>
          </nav>
        )}
      </header>

{searchOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Search VerdiTools"
          className="fixed inset-0 z-50 flex items-start justify-center bg-[#021A0D]/70 px-4 pt-20 backdrop-blur-sm sm:pt-28"
          onClick={() => setSearchOpen(false)}
        >
          <div className="w-full max-w-xl rounded-3xl border-t-4 border-[#4ADE80] bg-white p-4 shadow-2xl sm:p-5" onClick={(event) => event.stopPropagation()}>
            <div className="mb-3 flex items-center justify-between gap-4">
              <span className="font-display text-lg font-semibold text-[#052E16]">Find a tool</span>
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                aria-label="Close search"
                className="vt-transition inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#DCFCE7] text-[#052E16] hover:bg-[#BBF7D0]"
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