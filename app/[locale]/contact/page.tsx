import Link from 'next/link';
import type { Locale } from '@/types';

export default function ContactPage({ params }: { params: { locale: Locale } }) {
  return (
    <section className="py-12">
      <h1 className="text-4xl font-semibold">{params.locale === 'es' ? 'Contacto' : 'Contact'}</h1>
      <form className="mt-8 max-w-2xl space-y-4 rounded-2xl border border-black/10 p-6" action="/api/contact" method="POST">
        <input name="name" required className="w-full border border-black/20 p-3" placeholder="Name" />
        <input name="email" required type="email" className="w-full border border-black/20 p-3" placeholder="Email" />
        <textarea name="message" required className="h-32 w-full border border-black/20 p-3" placeholder="Message" />
        <button className="bg-brand-black px-6 py-3 text-brand-white">Send</button>
      </form>
      <Link href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '5215555555555'}`} target="_blank" className="mt-6 inline-block border border-black/20 px-4 py-2">
        WhatsApp
      </Link>
    </section>
  );
}
