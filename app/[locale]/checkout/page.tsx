import { CheckoutForm } from '@/components/checkout/CheckoutForm';
import type { Locale } from '@/types';

export default function CheckoutPage({ params }: { params: { locale: Locale } }) {
  return <CheckoutForm locale={params.locale} />;
}
