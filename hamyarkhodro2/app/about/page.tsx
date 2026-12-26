import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/site/Breadcrumb';
import CallCTA from '@/components/site/CallCTA';
import { JsonLdScript, organizationSchema, breadcrumbSchema } from '@/lib/schema';
import { SITE, NAV_SERVICES, CITIES } from '@/data/site';
import { Clock, Phone, MapPin, Wrench, Route, ClipboardCheck } from 'lucide-react';

export const metadata: Metadata = {
  title: 'درباره همیار خودرو | امداد خودرو و حمل خودرو در سه محدوده',
  description:
    'با همیار خودرو آشنا شوید؛ هماهنگی درخواست امداد خودرو، یدک‌کش، جرثقیل و خودروبر در محدوده‌های تحت پوشش تهران، سمنان و شیراز. تماس: 09032486073.',
  alternates: { canonical: `${SITE.url}/about` },
};

const regions = [
  { key: 'tehran', title: 'استان تهران' },
  { key: 'semnan', title: 'استان سمنان' },
  { key: 'fars', title: 'شیراز و شهرهای تحت پوشش استان فارس' },
] as const;

const process = [
  {
    icon: Phone,
    title: 'ثبت درخواست',
    text: 'نوع خودرو، شرح خرابی، موقعیت دقیق و مقصد احتمالی را اعلام کنید.',
  },
  {
    icon: ClipboardCheck,
    title: 'بررسی و هماهنگی',
    text: 'با توجه به شرایط خودرو، نوع خدمت و امکان پوشش محدوده بررسی می‌شود؛ هزینه پیش از انجام کار هماهنگ خواهد شد.',
  },
  {
    icon: Route,
    title: 'هماهنگی اعزام',
    text: 'وسیله یا نیروی متناسب با درخواست، در صورت امکان ارائه خدمت در محدوده، هماهنگ می‌شود.',
  },
];

export default function AboutPage() {
  return (
    <>
      <JsonLdScript
        data={[
          organizationSchema(),
          breadcrumbSchema([
            { name: 'خانه', url: SITE.url },
            { name: 'درباره ما', url: `${SITE.url}/about` },
          ]),
        ]}
      />
      <Breadcrumb items={[{ name: 'خانه', url: '/' }, { name: 'درباره ما' }]} />

      <section className="bg-brand-navy py-14 text-white">
        <div className="container-x">
          <h1 className="text-3xl font-extrabold text-white sm:text-4xl">درباره همیار خودرو</h1>
          <p className="mt-5 max-w-3xl text-base leading-relaxed text-slate-200 sm:text-lg">
            همیار خودرو برای هماهنگی درخواست‌های امداد خودرو و حمل خودرو فعالیت می‌کند.
            رانندگان می‌توانند برای بررسی امکان ارائه خدمات در محدوده‌های تحت پوشش تهران،
            سمنان و شیراز با شماره {SITE.phone} تماس بگیرند.
          </p>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="container-x grid gap-8 lg:grid-cols-2">
          <div className="space-y-5">
            <h2 className="text-2xl font-extrabold text-brand-navy">چه خدماتی را هماهنگ می‌کنیم؟</h2>
            <p className="text-base leading-8 text-slate-700">
              نوع امدادرسانی به وضعیت خودرو و محل توقف آن بستگی دارد. اگر ایراد با خدمات سیار
              قابل رفع باشد، درخواست همان خدمت بررسی می‌شود؛ اگر خودرو امکان حرکت نداشته باشد،
              روش مناسب انتقال با توجه به نوع خودرو، وضعیت فنی و مسیر انتخاب و هماهنگ می‌شود.
            </p>
            <p className="text-base leading-8 text-slate-700">
              برای جلوگیری از ابهام، هنگام تماس مدل خودرو، نوع خرابی، موقعیت دقیق، مقصد و
              شرایط خاص مانند قفل بودن چرخ‌ها یا آسیب‌دیدگی فرمان را اعلام کنید. هزینه و
              جزئیات خدمت باید پیش از شروع کار با شما هماهنگ شود.
            </p>
            <div className="flex flex-wrap gap-2">
              {NAV_SERVICES.map((service) => (
                <Link
                  key={service.slug}
                  href={`/services/${service.slug}`}
                  className="rounded-lg border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-700 hover:border-brand-red/40 hover:text-brand-red"
                >
                  {service.title}
                </Link>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            {process.map((item) => (
              <div key={item.title} className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-red text-white">
                  <item.icon className="h-6 w-6" />
                </span>
                <h3 className="mt-4 text-lg font-bold text-brand-navy">{item.title}</h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-12">
        <div className="container-x">
          <div className="mb-8 text-center">
            <h2 className="text-2xl font-extrabold text-brand-navy">محدوده‌های خدماتی</h2>
            <p className="mt-3 text-sm text-slate-600">
              پوشش دقیق هر درخواست با دریافت موقعیت خودرو و بررسی امکان اعزام تأیید می‌شود.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {regions.map((region) => (
              <div key={region.key} className="rounded-2xl border border-slate-200 bg-white p-6">
                <h3 className="mb-4 flex items-center gap-2 font-bold text-brand-navy">
                  <MapPin className="h-5 w-5 text-brand-red" />
                  {region.title}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {CITIES.filter((city) => city.province === region.key).map((city) => (
                    <Link
                      key={city.slug}
                      href={`/city/${city.slug}`}
                      className="rounded-md bg-slate-50 px-2.5 py-1.5 text-xs text-slate-700 hover:bg-red-50 hover:text-brand-red"
                    >
                      {city.name}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-12">
        <div className="container-x rounded-2xl border border-slate-200 p-8 text-center">
          <Wrench className="mx-auto h-9 w-9 text-brand-red" />
          <h2 className="mt-4 text-xl font-bold text-brand-navy">هماهنگی پیش از اعزام</h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-slate-600">
            زمان رسیدن، نوع وسیله و هزینه به محل، نوع خودرو و شرایط مسیر وابسته است.
            پیش از اعزام، جزئیات درخواست و برآورد هزینه را تلفنی هماهنگ کنید.
          </p>
          <a href={`tel:${SITE.phone}`} className="btn-call mt-6 inline-flex">
            تماس با همیار خودرو {SITE.phone}
          </a>
        </div>
      </section>

      <CallCTA />
    </>
  );
}
