export const databaseSchemaSuggestion = {
  Product: {
    id: 'string',
    slug: 'string',
    categoryId: 'string',
    priceUsd: 'number',
    priceMxn: 'number'
  },
  Category: {
    id: 'string',
    slug: 'string',
    nameEn: 'string',
    nameEs: 'string'
  },
  User: {
    id: 'string',
    email: 'string',
    company: 'string'
  },
  Order: {
    id: 'string',
    userId: 'string',
    currency: 'USD | MXN',
    total: 'number'
  },
  CartItem: {
    id: 'string',
    productId: 'string',
    quantity: 'number'
  }
};
