import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ProductDetails } from '@/components/product/ProductDetails';
import { products } from '@/lib/mock-data';
import type { Locale } from '@/types';

export default function ProductPage({ params }: { params: { locale: Locale; slug: string } }) {
  const product = products.find((item) => item.slug === params.slug);

  if (!product) return notFound();

  return (
    <>
      <ProductDetails locale={params.locale} product={product} />
      <Link href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '5215555555555'}`} target="_blank" className="mb-12 inline-block border border-black/20 px-4 py-2">
        WhatsApp contact
      </Link>
    </>
  );
}
