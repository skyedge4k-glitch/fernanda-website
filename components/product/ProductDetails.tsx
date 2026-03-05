import Image from 'next/image';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import type { Locale, Product } from '@/types';

const Product3DViewer = dynamic(
  () => import('@/components/product/Product3DViewer').then((mod) => mod.Product3DViewer),
  { ssr: false, loading: () => <div className="h-80 animate-pulse rounded-2xl bg-gray-100" /> }
);

export function ProductDetails({ locale, product }: { locale: Locale; product: Product }) {
  return (
    <section className="grid gap-10 py-12 md:grid-cols-2">
      <div className="space-y-6">
        <div className="relative h-80 overflow-hidden rounded-2xl">
          <Image src={product.image} alt={product.name[locale]} fill className="object-cover" />
        </div>
        <Product3DViewer />
      </div>
      <div className="space-y-5">
        <h1 className="text-4xl font-semibold">{product.name[locale]}</h1>
        <p className="text-brand-stone">{product.description[locale]}</p>
        <ul className="space-y-1 text-sm">
          {Object.entries(product.specs).map(([key, value]) => (
            <li key={key}>
              <strong>{key}: </strong>
              {value}
            </li>
          ))}
        </ul>
        <Link href={product.technicalSheetUrl} className="inline-block border border-black/30 px-4 py-2">
          {locale === 'es' ? 'Ficha técnica' : 'Technical sheet'}
        </Link>
        <div className="flex gap-3">
          <button className="bg-brand-black px-5 py-3 text-brand-white">
            {locale === 'es' ? 'Agregar al carrito' : 'Add to cart'}
          </button>
          <Link href={`/${locale}/contact`} className="border border-black/20 px-5 py-3">
            {locale === 'es' ? 'Solicitar cotización' : 'Request quote'}
          </Link>
        </div>
      </div>
    </section>
  );
}
