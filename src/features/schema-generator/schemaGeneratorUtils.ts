export type SchemaTypeId =
  | 'article'
  | 'faq'
  | 'organization'
  | 'local-business'
  | 'product';

export interface FaqRow {
  question: string;
  answer: string;
}

export interface SchemaFormData {
  // Article
  articleType: 'Article' | 'BlogPosting' | 'NewsArticle';
  headline: string;
  articleDescription: string;
  articleUrl: string;
  articleImage: string;
  authorName: string;
  publisherName: string;
  datePublished: string;

  // FAQ
  faqs: FaqRow[];

  // Organization
  orgName: string;
  orgUrl: string;
  orgLogo: string;
  orgEmail: string;
  orgSocials: string;

  // Local Business
  bizName: string;
  bizUrl: string;
  bizPhone: string;
  bizStreet: string;
  bizCity: string;
  bizCountry: string;
  bizPriceRange: string;

  // Product
  prodName: string;
  prodDescription: string;
  prodImage: string;
  prodBrand: string;
  prodPrice: string;
  prodCurrency: string;
  prodAvailability: 'InStock' | 'OutOfStock' | 'PreOrder';
}

export const SCHEMA_TYPES: Array<{id: SchemaTypeId; label: string}> = [
  {id: 'article', label: 'Article'},
  {id: 'faq', label: 'FAQ Page'},
  {id: 'organization', label: 'Organization'},
  {id: 'local-business', label: 'Local Business'},
  {id: 'product', label: 'Product'},
];

export const EMPTY_SCHEMA_FORM: SchemaFormData = {
  articleType: 'BlogPosting',
  headline: '',
  articleDescription: '',
  articleUrl: '',
  articleImage: '',
  authorName: '',
  publisherName: '',
  datePublished: '',

  faqs: [{question: '', answer: ''}],

  orgName: '',
  orgUrl: '',
  orgLogo: '',
  orgEmail: '',
  orgSocials: '',

  bizName: '',
  bizUrl: '',
  bizPhone: '',
  bizStreet: '',
  bizCity: '',
  bizCountry: '',
  bizPriceRange: '$$',

  prodName: '',
  prodDescription: '',
  prodImage: '',
  prodBrand: '',
  prodPrice: '',
  prodCurrency: 'USD',
  prodAvailability: 'InStock',
};

export const SAMPLE_SCHEMA_FORM: SchemaFormData = {
  articleType: 'BlogPosting',
  headline: 'How to Write Clean Meta Tags That Improve Click-Through Rate',
  articleDescription:
    'A practical guide to writing concise title tags, meta descriptions, and structured data for modern search engines.',
  articleUrl: 'https://tools.shavesmartly.com/meta-tag-generator',
  articleImage: 'https://tools.shavesmartly.com/og-image.png',
  authorName: 'Alif Anam',
  publisherName: 'VerdiTools',
  datePublished: '2026-12-25',

  faqs: [
    {
      question: 'Are all tools on VerdiTools free to use?',
      answer:
        'Yes. Every tool is completely free and runs locally in your browser with no sign-up required.',
    },
    {
      question: 'Does VerdiTools upload my text or files?',
      answer:
        'No. Everything is processed on your own device so your data stays private.',
    },
  ],

  orgName: 'VerdiTools',
  orgUrl: 'https://tools.shavesmartly.com/',
  orgLogo: 'https://tools.shavesmartly.com/favicon.svg',
  orgEmail: 'hello@example.com',
  orgSocials: 'https://www.facebook.com/your-page',

  bizName: 'Green Leaf Studio',
  bizUrl: 'https://example.com/',
  bizPhone: '+880-1700-000000',
  bizStreet: '12 Station Road',
  bizCity: 'Rangpur',
  bizCountry: 'BD',
  bizPriceRange: '$$',

  prodName: 'Minimalist Mechanical Keyboard',
  prodDescription:
    'Compact wireless mechanical keyboard with quiet tactile switches and aluminum frame.',
  prodImage: 'https://example.com/images/keyboard.png',
  prodBrand: 'VerdiGear',
  prodPrice: '89.00',
  prodCurrency: 'USD',
  prodAvailability: 'InStock',
};

function clean(value: string): string | undefined {
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : undefined;
}

export function buildSchemaObject(
  type: SchemaTypeId,
  form: SchemaFormData,
): Record<string, unknown> {
  switch (type) {
    case 'article': {
      const schema: Record<string, unknown> = {
        '@context': 'https://schema.org',
        '@type': form.articleType,
      };
      if (clean(form.headline)) schema.headline = clean(form.headline);
      if (clean(form.articleDescription)) {
        schema.description = clean(form.articleDescription);
      }
      if (clean(form.articleImage)) schema.image = clean(form.articleImage);
      if (clean(form.articleUrl)) {
        schema.mainEntityOfPage = {
          '@type': 'WebPage',
          '@id': clean(form.articleUrl),
        };
      }
      if (clean(form.authorName)) {
        schema.author = {'@type': 'Person', name: clean(form.authorName)};
      }
      if (clean(form.publisherName)) {
        schema.publisher = {
          '@type': 'Organization',
          name: clean(form.publisherName),
        };
      }
      if (clean(form.datePublished)) {
        schema.datePublished = clean(form.datePublished);
      }
      return schema;
    }

    case 'faq': {
      const validFaqs = form.faqs.filter(
        (item) => item.question.trim() || item.answer.trim(),
      );
      return {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: validFaqs.map((item) => ({
          '@type': 'Question',
          name: item.question.trim(),
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.answer.trim(),
          },
        })),
      };
    }

    case 'organization': {
      const schema: Record<string, unknown> = {
        '@context': 'https://schema.org',
        '@type': 'Organization',
      };
      if (clean(form.orgName)) schema.name = clean(form.orgName);
      if (clean(form.orgUrl)) schema.url = clean(form.orgUrl);
      if (clean(form.orgLogo)) schema.logo = clean(form.orgLogo);
      if (clean(form.orgEmail)) schema.email = clean(form.orgEmail);
      const socials = form.orgSocials
        .replace(/\r\n?/g, '\n')
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean);
      if (socials.length > 0) schema.sameAs = socials;
      return schema;
    }

    case 'local-business': {
      const schema: Record<string, unknown> = {
        '@context': 'https://schema.org',
        '@type': 'LocalBusiness',
      };
      if (clean(form.bizName)) schema.name = clean(form.bizName);
      if (clean(form.bizUrl)) schema.url = clean(form.bizUrl);
      if (clean(form.bizPhone)) schema.telephone = clean(form.bizPhone);
      if (clean(form.bizPriceRange)) schema.priceRange = clean(form.bizPriceRange);

      const address: Record<string, string> = {'@type': 'PostalAddress'};
      if (clean(form.bizStreet)) address.streetAddress = clean(form.bizStreet)!;
      if (clean(form.bizCity)) address.addressLocality = clean(form.bizCity)!;
      if (clean(form.bizCountry)) address.addressCountry = clean(form.bizCountry)!;
      if (Object.keys(address).length > 1) {
        schema.address = address;
      }
      return schema;
    }

    case 'product': {
      const schema: Record<string, unknown> = {
        '@context': 'https://schema.org',
        '@type': 'Product',
      };
      if (clean(form.prodName)) schema.name = clean(form.prodName);
      if (clean(form.prodDescription)) {
        schema.description = clean(form.prodDescription);
      }
      if (clean(form.prodImage)) schema.image = clean(form.prodImage);
      if (clean(form.prodBrand)) {
        schema.brand = {'@type': 'Brand', name: clean(form.prodBrand)};
      }
      if (clean(form.prodPrice)) {
        schema.offers = {
          '@type': 'Offer',
          priceCurrency: clean(form.prodCurrency) || 'USD',
          price: clean(form.prodPrice),
          availability: `https://schema.org/${form.prodAvailability}`,
        };
      }
      return schema;
    }
  }
}

export function formatSchemaOutput(
  type: SchemaTypeId,
  form: SchemaFormData,
  wrapScriptTag: boolean,
): string {
  // Escape < so a value can never close the script tag early
  const json = JSON.stringify(buildSchemaObject(type, form), null, 2).replace(/</g, '\\u003c');
  if (!wrapScriptTag) return json;
  return `<script type="application/ld+json">\n${json}\n</script>`;
}