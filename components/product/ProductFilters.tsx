'use client';

type FilterProps = {
  onChange: (value: string) => void;
};

export function ProductFilters({ onChange }: FilterProps) {
  return (
    <aside className="space-y-4 rounded-2xl border border-black/10 p-4">
      <h3 className="font-medium">Filters</h3>
      <select className="w-full border border-black/20 p-2" onChange={(e) => onChange(e.target.value)}>
        <option value="">Sort by</option>
        <option value="price-asc">Price Low to High</option>
        <option value="price-desc">Price High to Low</option>
      </select>
      <div className="space-y-2 text-sm text-brand-stone">
        <p>Price range placeholder</p>
        <p>Use case placeholder</p>
        <p>Material placeholder</p>
      </div>
    </aside>
  );
}
