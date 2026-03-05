import { CartView } from '@/components/cart/CartView';
import type { Locale } from '@/types';

export default function CartPage({ params }: { params: { locale: Locale } }) {
  return <CartView locale={params.locale} />;
}
