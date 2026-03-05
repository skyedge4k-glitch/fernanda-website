'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import type { Locale, Product } from '@/types';
import { ProductFilters } from './ProductFilters';

type Props = {
  locale: Locale;
  products: Product[];
};

export function ProductGrid({ locale, products }: Props) {
  const [sort, setSort] = useState('');

  const sortedProducts = useMemo(() => {
    const copy = [...products];
    if (sort === 'price-asc') copy.sort((a, b) => a.priceUsd - b.priceUsd);
    if (sort === 'price-desc') copy.sort((a, b) => b.priceUsd - a.priceUsd);
    return copy;
  }, [products, sort]);

  return (
    <section className="grid gap-8 py-12 md:grid-cols-[280px_1fr]">
      <ProductFilters onChange={setSort} />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {sortedProducts.map((product) => (
          <Link key={product.id} href={`/${locale}/product/${product.slug}`} className="rounded-xl border border-black/10 p-4">
            <div className="relative h-44 overflow-hidden rounded-lg">
              <Image src={product.image} alt={product.name[locale]} fill className="object-cover" />
            </div>
            <h3 className="mt-4 font-medium">{product.name[locale]}</h3>
          </Link>
        ))}
      </div>
    </section>
  );
}
