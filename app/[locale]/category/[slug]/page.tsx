import { ProductGrid } from '@/components/product/ProductGrid';
import { products } from '@/lib/mock-data';
import type { Locale } from '@/types';

export default function CategoryPage({ params }: { params: { locale: Locale; slug: string } }) {
  const scopedProducts = products.filter((product) => product.categorySlug === params.slug);

  return (
    <>
      <section className="py-12">
        <h1 className="text-4xl font-semibold">{params.slug.replace('-', ' ')}</h1>
      </section>
      <ProductGrid locale={params.locale} products={scopedProducts} />
    </>
  );
}
