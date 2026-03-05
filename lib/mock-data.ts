import type { Category, Product } from '@/types';

export const categories: Category[] = [
  {
    id: 'c1',
    slug: 'industrial-valves',
    name: { en: 'Industrial Valves', es: 'Válvulas Industriales' },
    description: {
      en: 'Precision flow control for critical systems.',
      es: 'Control de flujo de precisión para sistemas críticos.'
    }
  },
  {
    id: 'c2',
    slug: 'automation-components',
    name: { en: 'Automation Components', es: 'Componentes de Automatización' },
    description: {
      en: 'High-reliability sensors and control units.',
      es: 'Sensores y unidades de control de alta confiabilidad.'
    }
  },
  {
    id: 'c3',
    slug: 'safety-equipment',
    name: { en: 'Safety Equipment', es: 'Equipo de Seguridad' },
    description: {
      en: 'Certified protective systems for plants and facilities.',
      es: 'Sistemas de protección certificados para plantas e instalaciones.'
    }
  }
];

export const products: Product[] = [
  {
    id: 'p1',
    slug: 'titanium-control-valve-x9',
    name: { en: 'Titanium Control Valve X9', es: 'Válvula de Control Titanio X9' },
    description: {
      en: 'Built for corrosive environments with micron-level precision.',
      es: 'Diseñada para ambientes corrosivos con precisión micrométrica.'
    },
    categorySlug: 'industrial-valves',
    useCase: 'Oil & Gas',
    material: 'Titanium',
    priceUsd: 3200,
    priceMxn: 54400,
    specs: { Pressure: '500 PSI', Connection: '2 in ANSI', Temp: '220°C' },
    technicalSheetUrl: '/technical-sheets/x9.pdf',
    image: 'https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&w=1200&q=80',
    featured: true
  },
  {
    id: 'p2',
    slug: 'smart-sensor-hx',
    name: { en: 'Smart Sensor HX', es: 'Sensor Inteligente HX' },
    description: {
      en: 'Edge-ready telemetry sensor for automation lines.',
      es: 'Sensor de telemetría listo para edge para líneas de automatización.'
    },
    categorySlug: 'automation-components',
    useCase: 'Manufacturing',
    material: 'Carbon Fiber Composite',
    priceUsd: 890,
    priceMxn: 15130,
    specs: { Range: '0-120m', Protocol: 'Modbus/TCP', Ingress: 'IP67' },
    technicalSheetUrl: '/technical-sheets/hx.pdf',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80',
    featured: true
  },
  {
    id: 'p3',
    slug: 'plant-safety-harness-pro',
    name: { en: 'Plant Safety Harness Pro', es: 'Arnés de Seguridad Pro' },
    description: {
      en: 'Ergonomic full-body harness for high-risk operations.',
      es: 'Arnés ergonómico de cuerpo completo para operaciones de alto riesgo.'
    },
    categorySlug: 'safety-equipment',
    useCase: 'Construction',
    material: 'Reinforced Nylon',
    priceUsd: 420,
    priceMxn: 7140,
    specs: { Standard: 'ANSI Z359', Weight: '1.8 kg', Lifespan: '5 years' },
    technicalSheetUrl: '/technical-sheets/harness.pdf',
    image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=80'
  }
];
