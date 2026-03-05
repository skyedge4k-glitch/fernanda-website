import type { Metadata } from 'next';
import '@/styles/globals.css';

export const metadata: Metadata = {
  title: 'Fernanda Industrial Supply',
  description: 'Premium B2B supply chain partner for Mexico and USA',
  openGraph: {
    title: 'Fernanda Industrial Supply',
    description: 'Premium B2B supply chain partner for Mexico and USA',
    type: 'website'
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
