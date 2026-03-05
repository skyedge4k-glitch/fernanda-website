import Link from 'next/link';

export function WhatsAppButton() {
  const phone = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '5215555555555';

  return (
    <Link
      href={`https://wa.me/${phone}`}
      target="_blank"
      className="fixed bottom-6 right-6 rounded-full bg-brand-black px-5 py-3 text-sm text-brand-white shadow-lg"
    >
      WhatsApp
    </Link>
  );
}
