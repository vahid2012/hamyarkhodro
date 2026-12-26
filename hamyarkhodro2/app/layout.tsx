import './globals.css';
import type { Metadata } from 'next';
import { Vazirmatn } from 'next/font/google';
import Header from '@/components/site/Header';
import Footer from '@/components/site/Footer';
import StickyCallButton from '@/components/site/StickyCallButton';
import { SITE } from '@/data/site';

const vazirmatn = Vazirmatn({
  subsets: ['arabic', 'latin'],
  display: 'swap',
  variable: '--font-vazirmatn',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: 'همیار خودرو | امداد خودرو، یدک‌کش و خودروبر در تهران، سمنان و شیراز',
    template: '%s | همیار خودرو',
  },
  description:
    'همیار خودرو؛ هماهنگی امداد خودرو، یدک‌کش، جرثقیل و خودروبر در تهران، سمنان و شیراز. برای بررسی پوشش منطقه و زمان تقریبی اعزام تماس بگیرید: 09032486073',
  keywords: [
    'امداد خودرو تهران',
    'یدک کش تهران',
    'جرثقیل تهران',
    'خودروبر تهران',
    'امداد خودرو شبانه‌روزی',
    'یدک کش فوری',
    'باتری به باتری',
    'پنچرگیری',
    'حمل خودرو صفر',
  ],
  verification: {
    google: '5W-5H3xGLrLtZA90a1MoEy4pwuuVueeQcDc52K6nyJI',
  },
  openGraph: {
    type: 'website',
    locale: 'fa_IR',
    url: SITE.url,
    siteName: SITE.name,
    title: 'همیار خودرو | امداد خودرو و یدک‌کش در تهران، سمنان و شیراز',
    description:
      'امداد خودرو، یدک‌کش، جرثقیل و خودروبر در تهران، سمنان و شیراز؛ برای هماهنگی خدمات با 09032486073 تماس بگیرید.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=1200&q=80',
        width: 1200,
        height: 630,
        alt: 'امداد خودرو و یدک کش خودرو استان تهران ۲۴ ساعته',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'همیار خودرو | امداد خودرو و یدک‌کش در سه محدوده',
    description:
      'امداد خودرو، یدک‌کش، جرثقیل و خودروبر در تهران، سمنان و شیراز — 09032486073',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
  },
  alternates: { canonical: SITE.url },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fa" dir="rtl" className={vazirmatn.variable}>
      <body className="font-vazirmatn bg-white text-slate-800 antialiased">
        <Header />
        <main className="min-h-[60vh]">{children}</main>
        <Footer />
        <StickyCallButton />
      </body>
    </html>
  );
}
