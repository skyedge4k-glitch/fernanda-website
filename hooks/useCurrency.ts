'use client';

import { useMemo } from 'react';
import type { Locale } from '@/types';

export function useCurrency(locale: Locale) {
  return useMemo(() => {
    const currency = locale === 'es' ? 'MXN' : 'USD';
    const formatter = new Intl.NumberFormat(locale === 'es' ? 'es-MX' : 'en-US', {
      style: 'currency',
      currency
    });

    return {
      currency,
      format: (usd: number, mxn: number) => formatter.format(locale === 'es' ? mxn : usd)
    };
  }, [locale]);
}
