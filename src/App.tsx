import {Footer} from './components/Footer';
import {Header} from './components/Header';
import {RelatedTools} from './components/RelatedTools';
import {RouterProvider, useRouter} from './components/Router';
import {AboutPage} from './pages/AboutPage';
import {AgeCalculatorPage} from './pages/AgeCalculatorPage';
import {AllToolsPage} from './pages/AllToolsPage';
import {CaseConverterPage} from './pages/CaseConverterPage';
import {CategoriesPage} from './pages/CategoriesPage';
import {ContactPage} from './pages/ContactPage';
import {HomePage} from './pages/HomePage';
import {NotFoundPage} from './pages/NotFoundPage';
import {PrivacyPolicyPage} from './pages/PrivacyPolicyPage';
import {TermsPage} from './pages/TermsPage';
import {WordCounterPage} from './pages/WordCounterPage';

const TOOL_PATHS = ['/word-counter', '/case-converter', '/age-calculator'];

function AppRoutes() {
  const {pathname} = useRouter();

  const renderPage = () => {
    switch (pathname) {
      case '/':
        return <HomePage />;
      case '/all-tools':
        return <AllToolsPage />;
      case '/categories':
        return <CategoriesPage />;
      case '/word-counter':
        return <WordCounterPage />;
      case '/case-converter':
        return <CaseConverterPage />;
      case '/age-calculator':
        return <AgeCalculatorPage />;
      case '/about':
        return <AboutPage />;
      case '/contact':
        return <ContactPage />;
      case '/privacy-policy':
        return <PrivacyPolicyPage />;
      case '/terms':
        return <TermsPage />;
      default:
        return <NotFoundPage />;
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#1F2937]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[#14532D] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        Skip to content
      </a>
      <Header />
      <div id="main-content" className="flex-1">
        {renderPage()}
        {TOOL_PATHS.includes(pathname) && <RelatedTools currentHref={pathname} />}
      </div>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <RouterProvider>
      <AppRoutes />
    </RouterProvider>
  );
}