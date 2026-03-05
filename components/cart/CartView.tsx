import { products } from '@/lib/mock-data';
import type { Locale } from '@/types';

export function CartView({ locale }: { locale: Locale }) {
  const item = products[0];

  return (
    <section className="grid gap-8 py-12 md:grid-cols-[1fr_360px]">
      <div className="rounded-2xl border border-black/10 p-6">
        <h1 className="mb-4 text-3xl font-semibold">{locale === 'es' ? 'Carrito' : 'Cart'}</h1>
        <div className="flex items-center justify-between border-t border-black/10 py-4">
          <p>{item.name[locale]}</p>
          <input type="number" min={1} defaultValue={1} className="w-20 border border-black/20 p-2" />
        </div>
      </div>
      <div className="h-fit rounded-2xl border border-black/10 p-6">
        <h2 className="text-xl font-semibold">Summary</h2>
        <p className="mt-4 text-sm text-brand-stone">Subtotal placeholder</p>
        <p className="text-sm text-brand-stone">Tax (MX / US logic ready)</p>
      </div>
    </section>
  );
}
