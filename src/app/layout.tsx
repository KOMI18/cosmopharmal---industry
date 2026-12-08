// app/layout.tsx
import type { Metadata, Viewport } from 'next';
import { Inter, Fraunces } from 'next/font/google';
import './globals.css';
import { generateSEO, generateOrganizationStructuredData } from '@/lib/seo';
import WhatsAppButton from '@/components/ui/WhatsAppButton';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });
const fraunces = Fraunces({ subsets: ['latin'], variable: '--font-fraunces', display: 'swap' });

export const metadata: Metadata = {
  ...generateSEO(),
  icons: {
    icon: '/favicon.jpeg',
  },
};

export const viewport: Viewport = {
  themeColor: '#0b2530',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const organizationStructuredData = generateOrganizationStructuredData();

  return (
    <html lang="fr" className={`scroll-smooth ${inter.variable} ${fraunces.variable}`}>
      <body className="font-sans antialiased bg-white text-stone-800">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationStructuredData) }}
        />
        <div className="flex flex-col min-h-screen">
          <main className="flex-1">{children}</main>
          <WhatsAppButton />
        </div>
      </body>
    </html>
  );
}
