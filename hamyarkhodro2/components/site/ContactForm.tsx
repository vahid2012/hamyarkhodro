'use client';

import { useState } from 'react';
import { Phone, Send } from 'lucide-react';
import { SITE } from '@/data/site';

export default function ContactForm() {
  const [form, setForm] = useState({ name: '', phone: '', service: '', message: '' });

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const body = [
      `نام: ${form.name}`,
      `شماره تماس: ${form.phone}`,
      `نوع خدمت: ${form.service || 'اعلام نشده'}`,
      `توضیحات و موقعیت: ${form.message || 'اعلام نشده'}`,
    ].join('\n');
    const subject = encodeURIComponent('درخواست خدمات همیار خودرو');
    window.location.href = `mailto:${SITE.email}?subject=${subject}&body=${encodeURIComponent(body)}`;
  };

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div>
        <label className="mb-1 block text-sm font-medium text-slate-700">نام و نام خانوادگی</label>
        <input
          required
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm focus:border-brand-red focus:outline-none"
          placeholder="نام خود را وارد کنید"
        />
      </div>
      <div>
        <label className="mb-1 block text-sm font-medium text-slate-700">شماره تماس</label>
        <input
          required
          type="tel"
          inputMode="tel"
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
          className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm focus:border-brand-red focus:outline-none"
          placeholder="۰۹۱۲۳۴۵۶۷۸۹"
        />
      </div>
      <div>
        <label className="mb-1 block text-sm font-medium text-slate-700">نوع خدمت</label>
        <select
          value={form.service}
          onChange={(e) => setForm({ ...form, service: e.target.value })}
          className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm focus:border-brand-red focus:outline-none"
        >
          <option value="">انتخاب کنید</option>
          <option>امداد خودرو</option>
          <option>یدک کش</option>
          <option>جرثقیل</option>
          <option>خودروبر</option>
          <option>باتری به باتری</option>
          <option>پنچرگیری</option>
          <option>حمل خودرو صفر</option>
        </select>
      </div>
      <div>
        <label className="mb-1 block text-sm font-medium text-slate-700">توضیحات و موقعیت خودرو</label>
        <textarea
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          rows={4}
          className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm focus:border-brand-red focus:outline-none"
          placeholder="شهر، آدرس دقیق، مدل خودرو و شرح خرابی را وارد کنید"
        />
      </div>
      <p className="text-xs leading-6 text-slate-500">
        با انتخاب دکمه، برنامه ایمیل دستگاه شما باز می‌شود و متن درخواست آماده خواهد شد؛
        ارسال نهایی باید در همان برنامه تأیید شود. برای درخواست فوری با {SITE.phone} تماس بگیرید.
      </p>
      <button
        type="submit"
        className="flex w-full items-center justify-center gap-2 rounded-xl bg-brand-red px-6 py-3.5 font-bold text-white shadow-lg shadow-red-500/30 transition-all hover:bg-brand-red-dark active:scale-[0.98]"
      >
        <Send className="h-5 w-5" />
        آماده‌سازی ایمیل درخواست
      </button>
      <a href={`tel:${SITE.phone}`} className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 px-6 py-3 text-sm font-bold text-brand-navy">
        <Phone className="h-4 w-4" />
        تماس مستقیم {SITE.phone}
      </a>
    </form>
  );
}
