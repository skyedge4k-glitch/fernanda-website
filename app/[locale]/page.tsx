import { CTASection } from '@/components/home/CTASection';
import { CategoryGrid } from '@/components/home/CategoryGrid';
import { FeaturedProducts } from '@/components/home/FeaturedProducts';
import { Hero } from '@/components/home/Hero';
import { buildMetadata } from '@/lib/seo';
import type { Locale } from '@/types';

export const generateMetadata = ({ params }: { params: { locale: Locale } }) =>
  buildMetadata('Fernanda Industrial Supply', 'Premium industrial sourcing for enterprise buyers.', `/${params.locale}`);

export default function HomePage({ params }: { params: { locale: Locale } }) {
  return (
    <>
      <Hero locale={params.locale} />
      <CategoryGrid locale={params.locale} />
      <FeaturedProducts locale={params.locale} />
      <CTASection locale={params.locale} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Organization', name: 'Fernanda Industrial Supply' })
        }}
      />
    </>
  );
}
