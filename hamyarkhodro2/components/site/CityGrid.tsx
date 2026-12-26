import Link from 'next/link';
import { MapPin } from 'lucide-react';
import { TEHRAN_CITIES, SEMNAN_CITIES, FARS_CITIES } from '@/data/site';

const groups = [
  { title: 'استان تهران', cities: TEHRAN_CITIES },
  { title: 'استان سمنان', cities: SEMNAN_CITIES },
  { title: 'شیراز و شهرهای تحت پوشش استان فارس', cities: FARS_CITIES },
];

export default function CityGrid() {
  return (
    <section className="section-pad bg-slate-50">
      <div className="container-x">
        <div className="mb-10 text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-red-50 px-4 py-1.5 text-xs font-semibold text-brand-red">
            <MapPin className="h-4 w-4" />
            پوشش سه محدوده خدماتی
          </span>
          <h2 className="mt-4 text-2xl font-extrabold text-brand-navy sm:text-3xl">
            شهرهای تحت پوشش امداد خودرو و یدک‌کش
          </h2>
          <p className="mt-3 text-slate-600">
            شهر موردنظر را انتخاب کنید تا جزئیات خدمات همان منطقه را ببینید
          </p>
        </div>
        <div className="space-y-8">
          {groups.map((group) => (
            <div key={group.title}>
              <h3 className="mb-4 text-lg font-bold text-brand-navy">{group.title}</h3>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
                {group.cities.map((c) => (
                  <Link
                    key={c.slug}
                    href={`/city/${c.slug}`}
                    className="group rounded-xl border border-slate-200 bg-white px-4 py-3 text-center text-sm font-semibold text-slate-700 shadow-sm transition-all hover:border-brand-red/40 hover:bg-red-50 hover:text-brand-red"
                  >
                    {c.name}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
        <p className="mt-6 text-center text-sm text-slate-600">
          پوشش هر شهر و امکان اعزام به مسیرهای بین‌شهری هنگام تماس و با اعلام موقعیت دقیق بررسی می‌شود.
        </p>
      </div>
    </section>
  );
}
