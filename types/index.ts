export type Locale = 'en' | 'es';

export type Category = {
  id: string;
  slug: string;
  name: Record<Locale, string>;
  description: Record<Locale, string>;
};

export type Product = {
  id: string;
  slug: string;
  name: Record<Locale, string>;
  description: Record<Locale, string>;
  categorySlug: string;
  useCase: string;
  material: string;
  priceUsd: number;
  priceMxn: number;
  specs: Record<string, string>;
  technicalSheetUrl: string;
  image: string;
  featured?: boolean;
};

export type CartItem = {
  productId: string;
  quantity: number;
};

export type Order = {
  id: string;
  items: CartItem[];
  currency: 'USD' | 'MXN';
  subtotal: number;
  tax: number;
  total: number;
};
