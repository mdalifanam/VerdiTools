import React, {createContext, useCallback, useContext, useEffect, useState} from 'react';

interface RouterContextValue {
  pathname: string;
  hash: string;
  navigate: (to: string) => void;
}

const RouterContext = createContext<RouterContextValue>({
  pathname: '/',
  hash: '',
  navigate: () => {},
});

function parseLocation(): {pathname: string; hash: string} {
  if (typeof window === 'undefined') {
    return {pathname: '/', hash: ''};
  }
  const rawPath = window.location.pathname || '/';
  const normalized = rawPath === '/' ? '/' : rawPath.replace(/\/+$/, '');
  return {
    pathname: normalized,
    hash: window.location.hash || '',
  };
}

function scrollToHash(hash: string) {
  const id = hash.replace(/^#/, '');
  if (!id) {
    window.scrollTo({top: 0, behavior: 'auto'});
    return;
  }
  requestAnimationFrame(() => {
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({behavior: 'smooth', block: 'start'});
    } else {
      window.scrollTo({top: 0, behavior: 'auto'});
    }
  });
}

export function RouterProvider({children}: {children: React.ReactNode}) {
  const [location, setLocation] = useState(parseLocation);

  useEffect(() => {
    const handlePopState = () => {
      const next = parseLocation();
      setLocation(next);
      if (next.hash) {
        scrollToHash(next.hash);
      } else {
        window.scrollTo({top: 0, behavior: 'auto'});
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = useCallback((to: string) => {
    if (to.startsWith('http://') || to.startsWith('https://') || to.startsWith('mailto:')) {
      window.location.href = to;
      return;
    }

    const url = new URL(to, window.location.origin);
    const nextPath = url.pathname === '/' ? '/' : url.pathname.replace(/\/+$/, '');
    const nextHash = url.hash || '';
    const fullTarget = `${nextPath}${url.search}${nextHash}`;

    const samePath = nextPath === window.location.pathname.replace(/\/+$/, '') ||
      (nextPath === '/' && window.location.pathname === '/');

    if (samePath && nextHash) {
      window.history.pushState({}, '', fullTarget);
      setLocation({pathname: nextPath, hash: nextHash});
      scrollToHash(nextHash);
      return;
    }

    window.history.pushState({}, '', fullTarget);
    setLocation({pathname: nextPath, hash: nextHash});

    if (nextHash) {
      // Allow target route to render before scrolling to anchor
      setTimeout(() => scrollToHash(nextHash), 40);
    } else {
      window.scrollTo({top: 0, behavior: 'auto'});
    }
  }, []);

  return (
    <RouterContext.Provider value={{pathname: location.pathname, hash: location.hash, navigate}}>
      {children}
    </RouterContext.Provider>
  );
}

export function useRouter(): RouterContextValue {
  return useContext(RouterContext);
}

interface LinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
}

export function Link({href, onClick, children, ...rest}: LinkProps) {
  const {navigate} = useRouter();

  const handleClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (onClick) {
      onClick(event);
    }
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.altKey ||
      event.ctrlKey ||
      event.shiftKey ||
      rest.target === '_blank' ||
      href.startsWith('mailto:') ||
      href.startsWith('http://') ||
      href.startsWith('https://')
    ) {
      return;
    }
    event.preventDefault();
    navigate(href);
  };

  return (
    <a href={href} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
}
