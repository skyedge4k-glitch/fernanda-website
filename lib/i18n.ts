import type { Locale } from '@/types';

export const locales: Locale[] = ['en', 'es'];
export const defaultLocale: Locale = 'en';

export const dictionary = {
  en: {
    siteName: 'Fernanda Industrial Supply',
    nav: {
      home: 'Home',
      categories: 'Categories',
      contact: 'Contact',
      cart: 'Cart'
    },
    cta: 'Request a Consultation'
  },
  es: {
    siteName: 'Fernanda Industrial Supply',
    nav: {
      home: 'Inicio',
      categories: 'Categorías',
      contact: 'Contacto',
      cart: 'Carrito'
    },
    cta: 'Solicitar Asesoría'
  }
};

export const getDictionary = (locale: Locale) => dictionary[locale] ?? dictionary.en;
