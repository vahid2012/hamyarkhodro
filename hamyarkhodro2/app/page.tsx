import Hero from '@/components/site/Hero';
import TrustBar from '@/components/site/TrustBar';
import ServiceCards from '@/components/site/ServiceCards';
import CityGrid from '@/components/site/CityGrid';
import FAQAccordion from '@/components/site/FAQAccordion';
import CallCTA from '@/components/site/CallCTA';
import { JsonLdScript, homeSchema } from '@/lib/schema';
import { ShieldCheck, Clock, Phone, Car, Truck, BadgeCheck } from 'lucide-react';

const homeFaqs = [
  {
    q: 'امداد خودرو در چه مناطقی خدمات ارائه می‌کند؟',
    a: 'خدمات امداد خودرو، یدک‌کش و حمل خودرو در محدوده‌های تحت پوشش استان تهران، استان سمنان و شیراز و شهرهای اطراف قابل درخواست است. برای اطمینان از پوشش نقطه موردنظر، هنگام تماس موقعیت دقیق را اعلام کنید.',
  },
  {
    q: 'چطور زمان رسیدن امدادگر را بدانم؟',
    a: 'زمان رسیدن به شهر، موقعیت خودرو، فاصله نزدیک‌ترین واحد امدادی، ترافیک و شرایط جاده بستگی دارد. هنگام تماس، موقعیت دقیق خود را اعلام کنید تا زمان تقریبی هماهنگ شود.',
  },
  {
    q: 'شماره تماس امداد خودرو چیست؟',
    a: 'برای هماهنگی امداد خودرو، یدک‌کش، جرثقیل و خودروبر با شماره 09032486073 تماس بگیرید.',
  },
  {
    q: 'چه خدماتی می‌توان درخواست کرد؟',
    a: 'بسته به موقعیت و وضعیت خودرو می‌توانید برای رفع خرابی در محل، باتری به باتری، پنچرگیری، یدک‌کش، خودروبر و جرثقیل درخواست ثبت کنید.',
  },
  {
    q: 'هزینه خدمات چگونه مشخص می‌شود؟',
    a: 'هزینه به نوع خدمت، نوع خودرو، فاصله و شرایط انجام کار بستگی دارد. پیش از اعزام، جزئیات و هزینه را با مرکز هماهنگ کنید.',
  },
];

const whyUs = [
  { icon: Clock, title: 'هماهنگی شبانه‌روزی', text: 'برای ثبت درخواست و هماهنگی خدمات با مرکز تماس بگیرید' },
  { icon: ShieldCheck, title: 'هماهنگی پیش از اعزام', text: 'نوع خدمت، موقعیت و شرایط خودرو پیش از اعزام بررسی می‌شود' },
  { icon: Phone, title: 'ارتباط مستقیم', text: 'ثبت درخواست از طریق شماره تماس مرکز' },
  { icon: BadgeCheck, title: 'اعلام هزینه پیش از کار', text: 'هزینه با توجه به نوع خدمت و مسافت هماهنگ می‌شود' },
  { icon: Car, title: 'خدمات متنوع', text: 'از باتری به باتری و پنچرگیری تا حمل خودرو' },
  { icon: Truck, title: 'سه محدوده خدماتی', text: 'تهران، سمنان و شیراز و شهرهای تحت پوشش اطراف' },
];

const steps = [
  { num: '۱', title: 'تماس بگیرید', text: 'با 09032486073 تماس بگیرید و موقعیت خود را اعلام کنید' },
  { num: '۲', title: 'ثبت درخواست', text: 'کارشناس نوع خرابی و آدرس را ثبت و نزدیک‌ترین واحد را اعزام می‌کند' },
  { num: '۳', title: 'هماهنگی اعزام', text: 'زمان تقریبی و نوع وسیله مورد نیاز با توجه به موقعیت شما هماهنگ می‌شود' },
  { num: '۴', title: 'رفع خرابی', text: 'خرابی در محل رفع می‌شود یا خودرو با یدک کش منتقل می‌گردد' },
];

export default function Home() {
  return (
    <>
      <JsonLdScript data={homeSchema(homeFaqs)} />
      <Hero />
      <TrustBar />

      <ServiceCards />

      <section className="section-pad bg-brand-navy text-white">
        <div className="container-x">
          <div className="mb-12 text-center">
            <h2 className="text-2xl font-extrabold text-white sm:text-3xl">چرا همیار خودرو؟</h2>
            <p className="mt-3 text-slate-300">هماهنگی خدمات امدادی و حمل خودرو در سه محدوده تهران، سمنان و شیراز</p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {whyUs.map((it) => (
              <div key={it.title} className="rounded-2xl bg-white/5 p-6 backdrop-blur transition-colors hover:bg-white/10">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-red text-white">
                  <it.icon className="h-6 w-6" />
                </span>
                <h3 className="mt-4 text-lg font-bold text-white">{it.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">{it.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CityGrid />

      <section className="section-pad bg-white">
        <div className="container-x">
          <div className="mb-12 text-center">
            <h2 className="text-2xl font-extrabold text-brand-navy sm:text-3xl">مراحل دریافت خدمات امداد خودرو</h2>
            <p className="mt-3 text-slate-600">در چهار مرحله ساده، امداد خودرو به محل شما اعزام می‌شود</p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s) => (
              <div key={s.num} className="relative rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm">
                <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-brand-red text-2xl font-extrabold text-white">
                  {s.num}
                </span>
                <h3 className="mt-4 text-base font-bold text-brand-navy">{s.title}</h3>
                <p className="mt-2 text-sm text-slate-600">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FAQAccordion items={homeFaqs} title="سوالات متداول امداد خودرو در تهران، سمنان و شیراز" />

      <CallCTA />
    </>
  );
}
