import type { Metadata } from 'next';
import Breadcrumb from '@/components/site/Breadcrumb';
import CallCTA from '@/components/site/CallCTA';
import { JsonLdScript, organizationSchema, breadcrumbSchema } from '@/lib/schema';
import { SITE } from '@/data/site';
import { Phone, MapPin, Clock } from 'lucide-react';

export const metadata: Metadata = {
  title: 'تماس فوری با همیار خودرو | شماره امداد خودرو و یدک‌کش',
  description:
    'برای درخواست فوری امداد خودرو، یدک‌کش، جرثقیل و خودروبر در محدوده‌های تحت پوشش تهران، سمنان و شیراز مستقیم تماس بگیرید: 09032486073.',
  alternates: { canonical: `${SITE.url}/contact` },
};

export default function ContactPage() {
  return (
    <>
      <JsonLdScript
        data={[
          organizationSchema(),
          breadcrumbSchema([
            { name: 'خانه', url: SITE.url },
            { name: 'تماس فوری', url: `${SITE.url}/contact` },
          ]),
        ]}
      />
      <Breadcrumb items={[{ name: 'خانه', url: '/' }, { name: 'تماس فوری' }]} />

      <section className="bg-brand-navy py-14 text-white sm:py-20">
        <div className="container-x mx-auto max-w-3xl text-center">
          <p className="text-sm font-bold text-slate-300">همیار خودرو | پاسخ‌گویی شبانه‌روزی</p>
          <h1 className="mt-3 text-3xl font-extrabold text-white sm:text-4xl">برای درخواست امداد، مستقیم تماس بگیرید</h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
            نوع مشکل و موقعیت خودرو را تلفنی اعلام کنید تا امکان ارائه خدمت و زمان تقریبی اعزام بررسی و هماهنگ شود.
          </p>
          <a
            href={`tel:${SITE.phone}`}
            className="mx-auto mt-8 flex min-h-16 w-full max-w-md items-center justify-center gap-3 rounded-2xl bg-brand-red px-6 py-4 text-xl font-extrabold text-white shadow-xl shadow-red-950/30 transition hover:bg-brand-red-dark active:scale-[0.98]"
            aria-label={`تماس فوری با همیار خودرو به شماره ${SITE.phone}`}
          >
            <Phone className="h-6 w-6" />
            تماس فوری: {SITE.phone}
          </a>
          <p className="mt-3 text-sm text-slate-300">با لمس دکمه، شماره‌گیر تلفن باز می‌شود.</p>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="container-x mx-auto grid max-w-3xl gap-4 sm:grid-cols-2">
          <div className="flex items-start gap-4 rounded-2xl border border-slate-200 p-6">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-brand-navy">
              <MapPin className="h-6 w-6" />
            </span>
            <div>
              <p className="font-bold text-brand-navy">محدوده خدمات</p>
              <p className="mt-1 text-sm leading-6 text-slate-600">تهران، سمنان و شیراز و شهرهای اطراف تحت پوشش؛ پوشش دقیق با اعلام موقعیت بررسی می‌شود.</p>
            </div>
          </div>
          <div className="flex items-start gap-4 rounded-2xl border border-slate-200 p-6">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-brand-navy">
              <Clock className="h-6 w-6" />
            </span>
            <div>
              <p className="font-bold text-brand-navy">ساعت پاسخ‌گویی</p>
              <p className="mt-1 text-sm leading-6 text-slate-600">۲۴ ساعته، ۷ روز هفته</p>
            </div>
          </div>
        </div>
      </section>

      <CallCTA />
    </>
  );
}
