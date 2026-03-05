import Link from 'next/link';
import { getDictionary } from '@/lib/i18n';
import type { Locale } from '@/types';

export function Header({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);

  return (
    <header className="border-b border-black/10 bg-white/90 backdrop-blur">
      <div className="container-shell flex h-20 items-center justify-between">
        <Link href={`/${locale}`} className="text-sm font-semibold tracking-[0.2em]">
          FERNANDA SUPPLY
        </Link>
        <nav className="flex items-center gap-6 text-sm text-brand-stone">
          <Link href={`/${locale}`}>{dict.nav.home}</Link>
          <Link href={`/${locale}/category/industrial-valves`}>{dict.nav.categories}</Link>
          <Link href={`/${locale}/contact`}>{dict.nav.contact}</Link>
          <Link href={`/${locale}/cart`}>{dict.nav.cart}</Link>
          <div className="rounded-full border border-black/15 px-3 py-1 text-xs">
            <Link href={`/en`}>EN</Link> / <Link href={`/es`}>ES</Link>
          </div>
        </nav>
      </div>
    </header>
  );
}
