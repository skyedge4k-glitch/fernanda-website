import Link from 'next/link';
import { categories } from '@/lib/mock-data';
import type { Locale } from '@/types';

export function CategoryGrid({ locale }: { locale: Locale }) {
  return (
    <section className="space-y-6 py-16">
      <h2 className="text-3xl font-semibold">{locale === 'es' ? 'Categorías' : 'Categories'}</h2>
      <div className="grid gap-4 md:grid-cols-3">
        {categories.map((category) => (
          <Link
            key={category.id}
            href={`/${locale}/category/${category.slug}`}
            className="space-y-3 rounded-2xl border border-black/10 bg-white p-6"
          >
            <h3 className="text-xl font-medium">{category.name[locale]}</h3>
            <p className="text-sm text-brand-stone">{category.description[locale]}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
