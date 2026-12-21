export const SITE_CONFIG = {
  name: 'VerdiTools',
  tagline: 'Simple Tools. Better Work.',
  description: 'Free online tools designed to make everyday tasks easier.',
  url: 'https://tools.shavesmartly.com',
  contactEmail: 'alifanam3210@gmail.com',
  locale: 'en_US',
  /** 1200x630 PNG placed in /public. Used for Google Discover, WhatsApp, Facebook, X, LinkedIn previews. */
  ogImage: '/og-image.png',
  /**
   * Future AdSense integration flag.
   * Keep false until approved and configured with real publisher/slot IDs.
   */
  adsEnabled: false,
  adsenseClientId: '',
  navLinks: [
    {label: 'Home', href: '/'},
    {label: 'All Tools', href: '/all-tools'},
    {label: 'Categories', href: '/categories'},
    {label: 'About', href: '/about'},
  ],
  footerLinks: {
    platform: [
      {label: 'Home', href: '/'},
      {label: 'All Tools', href: '/all-tools'},
      {label: 'Categories', href: '/categories'},
      {label: 'Word Counter', href: '/word-counter'},
      {label: 'Case Converter', href: '/case-converter'},
      {label: 'Age Calculator', href: '/age-calculator'},
    ],
    company: [
      {label: 'About', href: '/about'},
      {label: 'Contact', href: '/contact'},
      {label: 'Privacy Policy', href: '/privacy-policy'},
      {label: 'Terms & Conditions', href: '/terms'},
    ],
  },
} as const;