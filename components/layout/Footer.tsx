export function Footer() {
  return (
    <footer className="mt-20 border-t border-black/10 py-10 text-sm text-brand-stone">
      <div className="container-shell flex flex-col justify-between gap-4 md:flex-row">
        <p>© {new Date().getFullYear()} Fernanda Industrial Supply</p>
        <p>Premium B2B solutions for Mexico & USA</p>
      </div>
    </footer>
  );
}
