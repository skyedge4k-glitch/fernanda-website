import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';
import { WhatsAppButton } from '@/components/common/WhatsAppButton';
import { locales } from '@/lib/i18n';
import type { Locale } from '@/types';

export default function LocaleLayout({
  children,
  params
}: {
  children: React.ReactNode;
  params: { locale: Locale };
}) {
  const locale = locales.includes(params.locale) ? params.locale : 'en';

  return (
    <>
      <Header locale={locale} />
      <main className="container-shell">{children}</main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
