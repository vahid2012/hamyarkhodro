
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';

import Breadcrumb from '@/components/site/Breadcrumb';
import FAQAccordion from '@/components/site/FAQAccordion';
import CallCTA from '@/components/site/CallCTA';
import { JsonLdScript, citySchema, breadcrumbSchema } from '@/lib/schema';

import {
  cityFaqs,
  cityPriceTable,
  cityBodyParagraphs,
  cityWhySection,
  TEHRAN_PAGE_BODY,
  TEHRAN_PAGE_FAQS,
  SHAHRIAR_PAGE_BODY,
  SHAHRIAR_PAGE_FAQS,
  SEMNAN_PAGE_BODY,
  SEMNAN_PAGE_FAQS,
  SHIRAZ_PAGE_BODY,
  SHIRAZ_PAGE_FAQS,
  SERVICES,
} from '@/data/services';

import {
  SITE,
  CITIES,
  cityBySlug,
} from '@/data/site';

import { RichTextBlock } from '@/components/site/RichText';

import {
  Check,
  Phone,
  MapPin,
  Clock,
  Table as TableIcon,
} from 'lucide-react';

export const dynamicParams = false;

export function generateStaticParams() {
  return CITIES.map((city) => ({
    slug: city.slug,
  }));
}

function provinceName(province: 'tehran' | 'semnan' | 'fars') {
  const names = {
    tehran: 'استان تهران',
    semnan: 'استان سمنان',
    fars: 'استان فارس',
  };

  return names[province];
}

function getCityUrl(slug: string) {
  const baseUrl = SITE.url.replace(/\/+$/, '');
  return `${baseUrl}/city/${slug}`;
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const city = cityBySlug(params.slug);

  if (!city) {
    return {
      title: 'صفحه مورد نظر پیدا نشد',
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const province = provinceName(city.province);
  const cityUrl = getCityUrl(city.slug);

  const title = `امداد خودرو ${city.name} | یدک‌کش و خودروبر شبانه‌روزی`;

  const description = city.slug === 'shiraz'
    ? `امداد خودرو در شیراز؛ درخواست بررسی خرابی در محل، باتری به باتری، پنچرگیری، یدک‌کش، خودروبر و جرثقیل. هزینه و امکان اعزام را با اعلام لوکیشن از ${SITE.phone} استعلام کنید.`
    : city.slug === 'semnan'
      ? `امداد خودرو در سمنان و محدوده شهرهای درج‌شده استان؛ بررسی خرابی در محل، باتری به باتری، پنچرگیری، یدک‌کش و خودروبر. امکان اعزام و هزینه: ${SITE.phone}.`
      : `دریافت خدمات امداد خودرو در ${city.name} ${province}؛ بررسی خرابی در محل، یدک‌کش، خودروبر، جرثقیل، باتری به باتری و پنچرگیری. برای استعلام هزینه و امکان اعزام با ${SITE.phone} تماس بگیرید.`;

  return {
    title,
    description,

    alternates: {
      canonical: cityUrl,
    },

    openGraph: {
      type: 'website',
      locale: 'fa_IR',
      title,
      description,
      url: cityUrl,
    },

    twitter: {
      card: 'summary',
      title,
      description,
    },
  };
}

export default function CityPage({
  params,
}: {
  params: { slug: string };
}) {
  const city = cityBySlug(params.slug);

  if (!city) {
    notFound();
  }

  const province = provinceName(city.province);
  const cityUrl = getCityUrl(city.slug);

  const isTehran = city.slug === 'tehran';
  const isShahriar = city.slug === 'shahriar';
  const isSemnan = city.slug === 'semnan';
  const isShiraz = city.slug === 'shiraz';
  const isTehranProvince = city.province === 'tehran';

  const faqs = isTehran
    ? TEHRAN_PAGE_FAQS
    : isShahriar
      ? SHAHRIAR_PAGE_FAQS
      : isSemnan
      ? SEMNAN_PAGE_FAQS
      : isShiraz
      ? SHIRAZ_PAGE_FAQS
      : cityFaqs(city.name);

  const body = isTehran
    ? TEHRAN_PAGE_BODY
    : isShahriar
      ? SHAHRIAR_PAGE_BODY
      : isSemnan
      ? SEMNAN_PAGE_BODY
      : isShiraz
      ? SHIRAZ_PAGE_BODY
      : cityBodyParagraphs(city.name, province);

  const prices = cityPriceTable(city.name);
  const whyList = cityWhySection(city.name);

  const h1 = `امداد خودرو و یدک کش ${city.name}`;

  const answerParagraph =
    `برای درخواست امداد خودرو در ${city.name} ${province} ` +
    `می‌توانید با شماره ${SITE.phone} تماس بگیرید. ` +
    `خدمات شامل بررسی و رفع خرابی خودرو در محل، یدک کش، ` +
    `خودروبر، جرثقیل، باتری به باتری و پنچرگیری است. ` +
    `هزینه و نوع خدمات با توجه به موقعیت خودرو، نوع خرابی ` +
    `و مسافت مورد نظر مشخص می‌شود.`;

  const schema = [
    ...citySchema(city, faqs),

    breadcrumbSchema([
      {
        name: 'خانه',
        url: SITE.url.replace(/\/+$/, ''),
      },
      {
        name: city.name,
        url: cityUrl,
      },
    ]),
  ];

  return (
    <>
      <JsonLdScript data={schema} />

      <Breadcrumb
        items={[
          {
            name: 'خانه',
            url: '/',
          },
          ...(isTehranProvince
            ? [
                {
                  name: 'شهرهای استان تهران',
                  url: '/',
                },
              ]
            : []),
          {
            name: city.name,
          },
        ]}
      />

      {/* Hero */}
      <section className="relative overflow-hidden bg-brand-navy py-14">
        <div className="container-x">
          <h1 className="text-3xl font-extrabold text-white sm:text-4xl">
            {h1}
          </h1>

          <p className="mt-5 max-w-3xl text-base leading-relaxed text-slate-200 sm:text-lg">
            {answerParagraph}
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <a
              href={`tel:${SITE.phone}`}
              className="btn-call"
              aria-label={`تماس با امداد خودرو ${city.name}`}
            >
              <Phone className="h-5 w-5" />
              تماس فوری {SITE.phone}
            </a>
          </div>

          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-300">
            <span className="flex items-center gap-1">
              <Clock className="h-4 w-4 text-brand-red-light" />
              خدمات شبانه‌روزی
            </span>

            <span className="flex items-center gap-1">
              <MapPin className="h-4 w-4 text-brand-red-light" />
              {city.name}، {province}
            </span>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="section-pad bg-white">
        <div className="container-x grid gap-10 lg:grid-cols-3">
          <div className="space-y-5 lg:col-span-2">
            <RichTextBlock paragraphs={body} />
          </div>

          <aside className="space-y-5">
            {/* Contact */}
            <div className="rounded-2xl border border-brand-red/20 bg-red-50 p-6 text-center">
              <p className="text-sm font-semibold text-brand-red">
                درخواست امداد خودرو در {city.name}
              </p>

              <a
                href={`tel:${SITE.phone}`}
                className="mt-2 block text-2xl font-extrabold text-brand-navy"
                aria-label={`تماس تلفنی ${SITE.phone}`}
              >
                {SITE.phone}
              </a>

              <p className="mt-2 text-xs text-slate-600">
                پاسخگویی و ثبت درخواست خدمات
              </p>
            </div>

            {/* Prices */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <h2 className="flex items-center gap-2 text-sm font-bold text-brand-navy">
                <TableIcon className="h-4 w-4 text-brand-red" />
                قیمت خدمات امداد خودرو در {city.name}
              </h2>

              <table className="mt-4 w-full text-xs">
                <tbody>
                  {prices.map((row) => (
                    <tr
                      key={row.service}
                      className="border-b border-slate-100"
                    >
                      <td className="py-2 pl-2 text-right text-slate-700">
                        {row.service}
                      </td>

                      <td className="whitespace-nowrap py-2 text-left font-semibold text-brand-navy">
                        {row.price}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <p className="mt-3 text-[11px] leading-relaxed text-slate-500">
                قیمت نهایی با توجه به نوع خدمت، مسافت، شرایط خودرو
                و محل ارائه خدمات تعیین می‌شود. پیش از اعزام،
                هزینه را استعلام کنید.
              </p>
            </div>
          </aside>
        </div>
      </section>

      {/* Why Us */}
      <section className="bg-slate-50 py-14">
        <div className="container-x">
          <h2 className="mb-8 text-center text-2xl font-extrabold text-brand-navy">
            خدمات امداد خودرو در {city.name}
          </h2>

          <div className="mx-auto grid max-w-4xl gap-3 sm:grid-cols-2">
            {whyList.map((item, index) => (
              <div
                key={`${city.slug}-why-${index}`}
                className="flex items-start gap-2 rounded-xl border border-slate-200 bg-white p-4 text-sm text-slate-700"
              >
                <Check className="mt-0.5 h-5 w-5 shrink-0 text-brand-red" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related service pages */}
      <section className="bg-white py-10">
        <div className="container-x">
          <h2 className="mb-5 text-center text-xl font-bold text-brand-navy">
            خدمات قابل درخواست در {city.name}
          </h2>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="rounded-xl border border-slate-200 p-4 text-sm font-semibold text-brand-navy transition-colors hover:border-brand-red/40 hover:text-brand-red"
              >
                {service.title} در {city.name}
                <span className="mt-1 block text-xs font-normal text-slate-500">{service.short}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Other cities in the same province */}
      <section className="bg-slate-50 py-10">
        <div className="container-x">
          <h2 className="mb-5 text-center text-xl font-bold text-brand-navy">
            امداد خودرو در سایر شهرهای {province}
          </h2>
          <div className="flex flex-wrap justify-center gap-2">
            {CITIES
              .filter((item) => item.province === city.province && item.slug !== city.slug)
              .map((item) => (
                <Link
                  key={item.slug}
                  href={`/city/${item.slug}`}
                  className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:border-brand-red/40 hover:text-brand-red"
                >
                  امداد خودرو {item.name}
                </Link>
              ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <FAQAccordion
        items={faqs}
        title={`سوالات متداول امداد خودرو در ${city.name}`}
      />

      {/* CTA */}
      <CallCTA
        title={`درخواست امداد خودرو فوری در ${city.name}`}
      />
    </>
  );
}
