import Link from 'next/link';
import type { Locale } from '@/types';

export function Hero({ locale }: { locale: Locale }) {
  return (
    <section className="grid gap-10 py-20 md:grid-cols-2 md:items-center">
      <div className="space-y-6">
        <p className="text-sm uppercase tracking-[0.3em] text-brand-stone">B2B Industrial Supply</p>
        <h1 className="text-5xl font-semibold leading-tight">
          Premium Components for Mission-Critical Operations
        </h1>
        <p className="max-w-xl text-brand-stone">
          Trusted procurement for industrial buyers in Mexico and the United States.
          Engineered quality, reliable delivery, and technical expertise.
        </p>
        <Link href={`/${locale}/contact`} className="inline-block bg-brand-black px-6 py-3 text-brand-white">
          {locale === 'es' ? 'Hablar con ventas' : 'Speak with sales'}
        </Link>
      </div>
      <div className="flex h-[420px] items-center justify-center rounded-3xl border border-black/10 bg-gradient-to-b from-[#F4F1EA] to-white">
        <p className="text-center text-brand-stone">3D Hero Product Placeholder (React Three Fiber)</p>
      </div>
    </section>
  );
}
