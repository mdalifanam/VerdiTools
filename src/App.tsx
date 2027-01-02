import {Footer} from './components/Footer';
import {Header} from './components/Header';
import {RelatedTools} from './components/RelatedTools';
import {RouterProvider, useRouter} from './components/Router';
import {AboutPage} from './pages/AboutPage';
import {ProfitMarginCalculatorPage} from './pages/ProfitMarginCalculatorPage';
import {LoanCalculatorPage} from './pages/LoanCalculatorPage';
import {GpaCalculatorPage} from './pages/GpaCalculatorPage';
import {BmiCalculatorPage} from './pages/BmiCalculatorPage';
import {PercentageCalculatorPage} from './pages/PercentageCalculatorPage';
import {ImageRotatorPage} from './pages/ImageRotatorPage';
import {ImageColorPickerPage} from './pages/ImageColorPickerPage';
import {FaviconGeneratorPage} from './pages/FaviconGeneratorPage';
import {ImageBase64Page} from './pages/ImageBase64Page';
import {ImageConverterPage} from './pages/ImageConverterPage';
import {ImageResizerPage} from './pages/ImageResizerPage';
import {ImageCompressorPage} from './pages/ImageCompressorPage';
import {AgeCalculatorPage} from './pages/AgeCalculatorPage';
import {AllToolsPage} from './pages/AllToolsPage';
import {Base64ToolPage} from './pages/Base64ToolPage';
import {CaseConverterPage} from './pages/CaseConverterPage';
import {CategoriesPage} from './pages/CategoriesPage';
import {ContactPage} from './pages/ContactPage';
import {CssFormatterPage} from './pages/CssFormatterPage';
import {CsvJsonConverterPage} from './pages/CsvJsonConverterPage';
import {HomePage} from './pages/HomePage';
import {HtmlFormatterPage} from './pages/HtmlFormatterPage';
import {JsFormatterPage} from './pages/JsFormatterPage';
import {JsonFormatterPage} from './pages/JsonFormatterPage';
import {JwtDecoderPage} from './pages/JwtDecoderPage';
import {KeywordDensityPage} from './pages/KeywordDensityPage';
import {MarkdownEditorPage} from './pages/MarkdownEditorPage';
import {MetaTagGeneratorPage} from './pages/MetaTagGeneratorPage';
import {NotFoundPage} from './pages/NotFoundPage';
import {OgTwitterGeneratorPage} from './pages/OgTwitterGeneratorPage';
import {PrivacyPolicyPage} from './pages/PrivacyPolicyPage';
import {RedirectCheckerPage} from './pages/RedirectCheckerPage';
import {RegexTesterPage} from './pages/RegexTesterPage';
import {RobotsTxtGeneratorPage} from './pages/RobotsTxtGeneratorPage';
import {SchemaGeneratorPage} from './pages/SchemaGeneratorPage';
import {SeoSlugGeneratorPage} from './pages/SeoSlugGeneratorPage';
import {SerpPreviewPage} from './pages/SerpPreviewPage';
import {SitemapGeneratorPage} from './pages/SitemapGeneratorPage';
import {TermsPage} from './pages/TermsPage';
import {TextCleanerPage} from './pages/TextCleanerPage';
import {TextDiffPage} from './pages/TextDiffPage';
import {TextReverserPage} from './pages/TextReverserPage';
import {TextSorterPage} from './pages/TextSorterPage';
import {UrlEncoderPage} from './pages/UrlEncoderPage';
import {UuidGeneratorPage} from './pages/UuidGeneratorPage';
import {WordCounterPage} from './pages/WordCounterPage';
import {XmlFormatterPage} from './pages/XmlFormatterPage';

const TOOL_PATHS = [
  '/word-counter',
  '/case-converter',
  '/text-cleaner',
  '/text-sorter',
  '/text-diff',
  '/text-reverser',
  '/json-formatter',
  '/html-formatter',
  '/css-formatter',
  '/js-formatter',
  '/base64-tool',
  '/url-encoder',
  '/xml-formatter',
  '/csv-json-converter',
  '/uuid-generator',
  '/regex-tester',
  '/jwt-decoder',
  '/markdown-editor',
  '/meta-tag-generator',
  '/serp-preview',
  '/robots-txt-generator',
  '/sitemap-generator',
  '/keyword-density',
  '/schema-generator',
  '/og-twitter-generator',
  '/redirect-checker',
  '/seo-slug-generator',
  '/age-calculator',
  '/image-compressor',
  '/image-resizer',
  '/image-converter',
  '/image-base64',
  '/favicon-generator',
  '/image-color-picker',
  '/image-rotator',
  '/percentage-calculator',
  '/bmi-calculator',
  '/gpa-calculator',
  '/loan-calculator',
  '/profit-margin-calculator',
];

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
      case '/text-cleaner':
        return <TextCleanerPage />;
      case '/text-sorter':
        return <TextSorterPage />;
      case '/text-diff':
        return <TextDiffPage />;
      case '/text-reverser':
        return <TextReverserPage />;
      case '/json-formatter':
        return <JsonFormatterPage />;
      case '/html-formatter':
        return <HtmlFormatterPage />;
      case '/css-formatter':
        return <CssFormatterPage />;
      case '/js-formatter':
        return <JsFormatterPage />;
      case '/base64-tool':
        return <Base64ToolPage />;
      case '/url-encoder':
        return <UrlEncoderPage />;
      case '/xml-formatter':
        return <XmlFormatterPage />;
      case '/csv-json-converter':
        return <CsvJsonConverterPage />;
      case '/uuid-generator':
        return <UuidGeneratorPage />;
      case '/regex-tester':
        return <RegexTesterPage />;
      case '/jwt-decoder':
        return <JwtDecoderPage />;
      case '/markdown-editor':
        return <MarkdownEditorPage />;
      case '/meta-tag-generator':
        return <MetaTagGeneratorPage />;
      case '/serp-preview':
        return <SerpPreviewPage />;
      case '/robots-txt-generator':
        return <RobotsTxtGeneratorPage />;
      case '/sitemap-generator':
        return <SitemapGeneratorPage />;
      case '/keyword-density':
        return <KeywordDensityPage />;
      case '/schema-generator':
        return <SchemaGeneratorPage />;
      case '/og-twitter-generator':
        return <OgTwitterGeneratorPage />;
      case '/redirect-checker':
        return <RedirectCheckerPage />;
      case '/seo-slug-generator':
        return <SeoSlugGeneratorPage />;
      case '/profit-margin-calculator':
        return <ProfitMarginCalculatorPage />;
      case '/loan-calculator':
        return <LoanCalculatorPage />;
      case '/gpa-calculator':
        return <GpaCalculatorPage />;
      case '/bmi-calculator':
        return <BmiCalculatorPage />;
      case '/percentage-calculator':
        return <PercentageCalculatorPage />;
      case '/image-rotator':
        return <ImageRotatorPage />;
      case '/image-color-picker':
        return <ImageColorPickerPage />;
      case '/favicon-generator':
        return <FaviconGeneratorPage />;
      case '/image-base64':
        return <ImageBase64Page />;
      case '/image-converter':
        return <ImageConverterPage />;
      case '/image-resizer':
        return <ImageResizerPage />;
      case '/image-compressor':
        return <ImageCompressorPage />;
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