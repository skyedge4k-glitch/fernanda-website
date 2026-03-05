import Image from 'next/image';
import Link from 'next/link';
import { products } from '@/lib/mock-data';
import type { Locale } from '@/types';

export function FeaturedProducts({ locale }: { locale: Locale }) {
  return (
    <section className="space-y-6 py-16">
      <h2 className="text-3xl font-semibold">{locale === 'es' ? 'Productos Destacados' : 'Featured Products'}</h2>
      <div className="grid gap-6 md:grid-cols-3">
        {products
          .filter((item) => item.featured)
          .map((product) => (
            <Link
              key={product.id}
              href={`/${locale}/product/${product.slug}`}
              className="space-y-3 rounded-2xl border border-black/10 p-4"
            >
              <div className="relative h-56 overflow-hidden rounded-xl">
                <Image src={product.image} alt={product.name[locale]} fill className="object-cover" />
              </div>
              <h3 className="text-lg font-medium">{product.name[locale]}</h3>
              <p className="text-sm text-brand-stone">{product.description[locale]}</p>
            </Link>
          ))}
      </div>
    </section>
  );
}
