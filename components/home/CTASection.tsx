import Link from 'next/link';
import type { Locale } from '@/types';

export function CTASection({ locale }: { locale: Locale }) {
  return (
    <section className="my-16 rounded-3xl bg-brand-black px-10 py-16 text-brand-white">
      <h2 className="text-3xl font-semibold">{locale === 'es' ? 'Abastecimiento Estratégico para Empresas' : 'Strategic Sourcing for Enterprise Teams'}</h2>
      <p className="mt-4 max-w-2xl text-brand-white/80">
        {locale === 'es'
          ? 'Optimiza compras, controla calidad y asegura continuidad operativa con soporte técnico especializado.'
          : 'Optimize procurement, control quality, and secure operational continuity with specialized technical support.'}
      </p>
      <Link href={`/${locale}/contact`} className="mt-8 inline-block border border-white/30 px-6 py-3">
        {locale === 'es' ? 'Solicitar Cotización' : 'Request a Quote'}
      </Link>
    </section>
  );
}
