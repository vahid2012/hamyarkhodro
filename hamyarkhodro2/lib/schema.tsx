
import { SITE, type CityInfo } from '@/data/site';
import { type CityFAQ } from '@/data/services';

export type JsonLd = Record<string, unknown>;

const BASE_URL = SITE.url.replace(/\/+$/, '');

const ORGANIZATION_ID = `${BASE_URL}/#organization`;
const LOCAL_BUSINESS_ID = `${BASE_URL}/#localbusiness`;

function absoluteUrl(path: string): string {
  return `${BASE_URL}${path.startsWith('/') ? path : `/${path}`}`;
}

/**
 * Organization Schema
 */
export function organizationSchema(): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': ORGANIZATION_ID,
    name: SITE.name,
    url: BASE_URL,
    telephone: SITE.phoneIntl,
    logo: {
      '@type': 'ImageObject',
      url: absoluteUrl('/logo.png'),
    },
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: SITE.phoneIntl,
      contactType: 'customer service',
      areaServed: 'IR',
      availableLanguage: ['Persian'],
    },
  };
}

/**
 * Website Schema
 */
export function websiteSchema(): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${BASE_URL}/#website`,
    name: SITE.name,
    url: BASE_URL,
    inLanguage: 'fa-IR',
    publisher: {
      '@id': ORGANIZATION_ID,
    },
  };
}

/**
 * Local Business Schema
 * فقط در صورتی استفاده شود که کسب‌وکار واقعاً شرایط معرفی به‌عنوان
 * کسب‌وکار محلی را داشته باشد و اطلاعات آن قابل تأیید باشد.
 */
export function localBusinessSchema(opts?: {
  areaServed?: string;
  description?: string;
  name?: string;
}): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'AutomotiveBusiness',
    '@id': LOCAL_BUSINESS_ID,
    name: opts?.name ?? SITE.name,
    url: BASE_URL,
    telephone: SITE.phoneIntl,
    parentOrganization: {
      '@id': ORGANIZATION_ID,
    },
    ...(opts?.areaServed
      ? { areaServed: opts.areaServed }
      : {}),
    ...(opts?.description
      ? { description: opts.description }
      : {}),
  };
}

/**
 * Service Schema
 */
export function serviceSchema(opts: {
  slug: string;
  name: string;
  description: string;
  serviceType: string[];
  areaServed?: string;
}): JsonLd {
  const pageUrl = absoluteUrl(`/services/${opts.slug}`);

  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${pageUrl}#service`,
    name: opts.name,
    description: opts.description,
    serviceType: opts.serviceType,
    url: pageUrl,
    provider: {
      '@id': ORGANIZATION_ID,
    },
    ...(opts.areaServed
      ? { areaServed: opts.areaServed }
      : {}),
  };
}

/**
 * FAQ Schema
 */
export function faqSchema(faqs: CityFAQ[]): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.a,
      },
    })),
  };
}

/**
 * Breadcrumb Schema
 */
export function breadcrumbSchema(
  items: { name: string; url?: string }[]
): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      ...(item.url ? { item: item.url } : {}),
    })),
  };
}

/**
 * Breadcrumb Helper
 */
export function breadcrumbFor(
  path: string,
  lastName: string
): JsonLd {
  return breadcrumbSchema([
    {
      name: 'خانه',
      url: BASE_URL,
    },
    {
      name: lastName,
      url: absoluteUrl(path),
    },
  ]);
}

/**
 * JSON-LD Script
 */
export function JsonLdScript({
  data,
}: {
  data: JsonLd | JsonLd[];
}) {
  const items = Array.isArray(data) ? data : [data];

  return (
    <>
      {items.map((item, index) => {
        const safeJson = JSON.stringify(item).replace(/</g, '\\u003c');

        return (
          <script
            key={`${String(item['@type'] ?? 'schema')}-${index}`}
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: safeJson,
            }}
          />
        );
      })}
    </>
  );
}

/**
 * Homepage Schema
 */
export function homeSchema(homeFaqs: CityFAQ[]): JsonLd[] {
  return [
    organizationSchema(),
    websiteSchema(),
    faqSchema(homeFaqs),
  ];
}

/* Previous homepage schema used hard-coded FAQ content that differed from the visible page. */
export function legacyHomeSchema(): JsonLd[] {
  const homeFaqs: CityFAQ[] = [
    {
      q: 'امداد خودرو استان تهران در چند دقیقه به محل می‌رسد؟',
      a: 'زمان رسیدن امداد خودرو به محل به موقعیت جغرافیایی، ترافیک و فاصله تا نزدیک‌ترین نیروی امدادی بستگی دارد. برای اطلاع از زمان تقریبی اعزام با مرکز تماس بگیرید.',
    },
    {
      q: 'آیا امداد خودرو و یدک کش استان تهران شبانه‌روزی فعال است؟',
      a: 'برای ثبت درخواست خدمات امداد خودرو، یدک کش و حمل خودرو می‌توانید با شماره مرکز تماس بگیرید و درباره امکان ارائه خدمات در ساعت مورد نظر استعلام کنید.',
    },
    {
      q: 'شماره امداد خودرو استان تهران چیست؟',
      a: `شماره تماس امداد خودرو و یدک کش ${SITE.name} برابر با ${SITE.phone} است.`,
    },
    {
      q: 'خدمات مرکز امداد خودرو شامل چه مواردی است؟',
      a: 'خدمات قابل درخواست شامل امداد خودرو، یدک کش، جرثقیل، خودروبر، باتری به باتری و پنچرگیری است. نوع خدمت با توجه به وضعیت خودرو مشخص می‌شود.',
    },
    {
      q: 'هزینه امداد خودرو چگونه محاسبه می‌شود؟',
      a: 'هزینه خدمات با توجه به نوع خرابی، نوع خودرو، مسافت حمل و تجهیزات مورد نیاز تعیین می‌شود. پیش از ثبت سفارش، هزینه را استعلام کنید.',
    },
  ];

  return [
    organizationSchema(),
    websiteSchema(),
    localBusinessSchema(),
    faqSchema(homeFaqs),
  ];
}

/**
 * City Page Schema
 */
export function citySchema(
  city: CityInfo,
  faqs: CityFAQ[]
): JsonLd[] {
  const provinceName =
    city.province === 'tehran'
      ? 'استان تهران'
      : city.province === 'semnan'
        ? 'استان سمنان'
        : 'استان فارس';

  const cityUrl = absoluteUrl(`/city/${city.slug}`);

  const service: JsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${cityUrl}#service`,
    name: `خدمات امداد خودرو و یدک کش در ${city.name}`,
    serviceType: [
      'امداد خودرو',
      'یدک کش',
      'خودروبر',
      'جرثقیل',
      'باتری به باتری',
      'پنچرگیری',
    ],
    provider: {
      '@id': ORGANIZATION_ID,
    },
    areaServed: {
      '@type': 'City',
      name: city.name,
      containedInPlace: {
        '@type': 'AdministrativeArea',
        name: provinceName,
      },
    },
    url: cityUrl,
    description:
      `خدمات امداد خودرو، یدک کش، خودروبر و جرثقیل در ${city.name}، ${provinceName}. ` +
      `برای ثبت درخواست خدمات با شماره ${SITE.phone} تماس بگیرید.`,
  };

  return [
    service,
    faqSchema(faqs),
  ];
}
