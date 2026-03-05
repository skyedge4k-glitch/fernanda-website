export function CheckoutForm({ locale }: { locale: 'en' | 'es' }) {
  return (
    <section className="py-12">
      <h1 className="text-3xl font-semibold">{locale === 'es' ? 'Checkout' : 'Checkout'}</h1>
      <form className="mt-8 grid gap-4 rounded-2xl border border-black/10 p-6 md:grid-cols-2">
        <input className="border border-black/20 p-3" placeholder="Full Name" />
        <input className="border border-black/20 p-3" placeholder="Company" />
        <input className="border border-black/20 p-3" placeholder="Email" />
        <input className="border border-black/20 p-3" placeholder="Phone" />
        <input className="md:col-span-2 border border-black/20 p-3" placeholder="Shipping Address" />
        <button className="md:col-span-2 bg-brand-black px-6 py-3 text-brand-white">Stripe Checkout Placeholder</button>
      </form>
    </section>
  );
}
