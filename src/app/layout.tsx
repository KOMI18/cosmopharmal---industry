// app/layout.tsx
import type { Metadata, Viewport } from 'next';
import { Inter, Fraunces } from 'next/font/google';
import './globals.css';
import { generateSEO, generateOrganizationStructuredData, JsonLd } from '@/lib/seo';
import WhatsAppButton from '@/components/ui/WhatsAppButton';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });
const fraunces = Fraunces({ subsets: ['latin'], variable: '--font-fraunces', display: 'swap' });

// Pas de canonique ici : chaque page déclare la sienne via generateSEO.
// eslint-disable-next-line @typescript-eslint/no-unused-vars
const { alternates: _rootCanonical, ...rootSeo } = generateSEO({ title: 'Acheteur de concombres de mer' });

export const metadata: Metadata = {
  ...rootSeo,
  manifest: '/manifest.webmanifest',
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: '#0b2530',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" className={`scroll-smooth ${inter.variable} ${fraunces.variable}`}>
      <body className="font-sans antialiased bg-white text-stone-800">
        <JsonLd data={generateOrganizationStructuredData()} />
        <div className="flex flex-col min-h-screen">
          <main className="flex-1">{children}</main>
          <WhatsAppButton />
        </div>
      </body>
    </html>
  );
}
