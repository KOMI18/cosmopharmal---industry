import { Metadata } from 'next';
import { ArrowRight } from 'lucide-react';
import prisma from '@/lib/prisma';
import { generateSEO } from '@/lib/seo';
import { whatsappUrl } from '@/lib/contact';
import { ButtonLink, Container, PageHeader, WhatsAppIcon } from '@/components/site/primitives';
import { ProductCard } from '@/components/site/cards';

export const metadata: Metadata = generateSEO({
  title: 'Espèces de concombres de mer que nous achetons',
  description:
    'Holothuria scabra, edulis, nobilis, Apostichopus japonicus, Thelenota ananas… Découvrez les espèces de concombres de mer que nous achetons et nos prix indicatifs.',
  keywords: ['concombre de mer', 'holothurie', 'bêche-de-mer', 'prix concombre de mer', 'achat holothurie'],
  url: '/site/produits',
});

export default async function ProductsPage() {
  const products = await prisma.product.findMany({
    where: { isActive: true },
    orderBy: [{ featured: 'desc' }, { name: 'asc' }],
  });

  return (
    <>
      <PageHeader
        eyebrow="Ce que nous achetons"
        title="Espèces de concombres de mer recherchées"
        intro="Prix d'achat indicatifs pour des lots séchés de bonne qualité. Le prix final dépend du calibre, du taux d'humidité et du volume. Votre espèce n'est pas listée ? Proposez-la quand même."
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/site/soumissions">
            Proposer un lot
            <ArrowRight />
          </ButtonLink>
          <ButtonLink href={whatsappUrl()} variant="whatsapp">
            <WhatsAppIcon />
            Nous écrire sur WhatsApp
          </ButtonLink>
        </div>
      </PageHeader>

      <Container className="py-16 md:py-20">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </Container>
    </>
  );
}
