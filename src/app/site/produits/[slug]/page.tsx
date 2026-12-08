// app/site/produits/[slug]/page.tsx
import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ChevronRight } from 'lucide-react';
import prisma from '@/lib/prisma';
import { generateSEO, generateBreadcrumbStructuredData, JsonLd, ogImage } from '@/lib/seo';
import { speciesSeo } from '@/lib/species';
import { productImage } from '@/lib/images';
import { whatsappUrl } from '@/lib/contact';
import { ButtonLink, Container, WhatsAppIcon } from '@/components/site/primitives';
import { ProductCard } from '@/components/site/cards';

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = await prisma.product.findUnique({ where: { slug } });

  if (!product) {
    return generateSEO({ title: 'Espèce introuvable', noindex: true });
  }

  const seo = speciesSeo(product.slug);
  return generateSEO({
    title: seo?.title ?? `Achat ${product.name} – prix au kg`,
    description:
      seo?.description ??
      `Nous achetons ${product.name} séché en gros. Prix d'achat indicatif ${product.priceRange ?? 'au kilo'}, offre ferme sous 48 h.`,
    image: ogImage(`produit:${product.slug}`),
    imageAlt: seo ? `${seo.scientific} (${seo.common})` : product.name,
    path: `/site/produits/${product.slug}`,
  });
}

function parseSpecs(specs: string): Array<[string, string]> {
  return specs
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const index = line.indexOf(':');
      return index === -1 ? [line, ''] : [line.slice(0, index).trim(), line.slice(index + 1).trim()];
    });
}

export async function generateStaticParams() {
  const products = await prisma.product.findMany({ where: { isActive: true }, select: { slug: true } });
  return products.map((product) => ({ slug: product.slug }));
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const [product, others] = await Promise.all([
    prisma.product.findUnique({
      where: { slug },
      include: { categories: { include: { category: true } } },
    }),
    prisma.product.findMany({
      where: { isActive: true, slug: { not: slug } },
      take: 3,
      orderBy: [{ featured: 'desc' }, { name: 'asc' }],
    }),
  ]);

  if (!product) {
    notFound();
  }

  const seo = speciesSeo(product.slug);

  const breadcrumbStructuredData = generateBreadcrumbStructuredData([
    { name: 'Accueil', url: '/' },
    { name: 'Espèces achetées', url: '/site/produits' },
    { name: product.name, url: `/site/produits/${product.slug}` },
  ]);

  const facts = [
    { label: 'Prix d’achat indicatif', value: product.priceRange },
    { label: 'Qualité recherchée', value: product.quality },
    { label: 'Origine', value: product.origin },
    { label: 'Quantité minimale', value: product.minQuantity ? `${product.minQuantity} kg` : null },
  ].filter((fact) => fact.value);

  return (
    <>
      <JsonLd data={breadcrumbStructuredData} />

      <Container className="py-6">
        <nav aria-label="Fil d'Ariane" className="flex flex-wrap items-center gap-1.5 text-sm text-stone-500">
          <Link href="/" className="hover:text-ocean-700">Accueil</Link>
          <ChevronRight className="size-3.5" />
          <Link href="/site/produits" className="hover:text-ocean-700">Espèces achetées</Link>
          <ChevronRight className="size-3.5" />
          <span className="text-ocean-950">{product.name}</span>
        </nav>
      </Container>

      <Container className="grid gap-10 pb-16 lg:grid-cols-2 lg:gap-16">
        <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-ocean-50 lg:aspect-square">
          <Image
            src={productImage(product)}
            alt={seo ? `${seo.scientific} (${seo.common}), concombre de mer acheté par Cosmopharmal Industry` : product.name}
            fill
            priority
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>

        <div className="lg:py-4">
          {product.categories.length > 0 && (
            <div className="mb-4 flex flex-wrap gap-2">
              {product.categories.map((pc) => (
                <span key={pc.categoryId} className="rounded-md bg-ocean-50 px-2.5 py-1 text-xs font-medium text-ocean-700">
                  {pc.category.name}
                </span>
              ))}
            </div>
          )}
          <h1 className="font-serif text-4xl font-semibold tracking-tight text-ocean-950 md:text-5xl">
            {product.name}
          </h1>
          {seo && (
            <p className="mt-2 text-stone-500">
              <em>{seo.scientific}</em> · {seo.common} · « {seo.trade} »
            </p>
          )}
          {product.shortDesc && <p className="mt-5 text-lg leading-relaxed text-stone-600">{product.shortDesc}</p>}

          {facts.length > 0 && (
            <dl className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-stone-200 bg-stone-200">
              {facts.map((fact) => (
                <div key={fact.label} className="bg-white p-5">
                  <dt className="text-xs uppercase tracking-wide text-stone-500">{fact.label}</dt>
                  <dd className="mt-1 font-semibold text-ocean-950">{fact.value}</dd>
                </div>
              ))}
            </dl>
          )}

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={`/site/soumissions?product=${product.slug}`} size="lg">
              Proposer un lot de cette espèce
              <ArrowRight />
            </ButtonLink>
            <ButtonLink href={whatsappUrl(product.name)} variant="whatsapp" size="lg">
              <WhatsAppIcon />
              WhatsApp
            </ButtonLink>
          </div>
        </div>
      </Container>

      <section className="border-t border-stone-200 py-16">
        <Container className="grid gap-12 lg:grid-cols-[2fr_1fr]">
          <div>
            <h2 className="font-serif text-2xl font-semibold text-ocean-950 md:text-3xl">Description détaillée</h2>
            <div className="article-content mt-6" dangerouslySetInnerHTML={{ __html: product.description }} />
          </div>
          {product.specs && (
            <aside>
              <div className="rounded-xl bg-ocean-50 p-6 lg:sticky lg:top-28">
                <h3 className="font-serif text-xl font-semibold text-ocean-950">Spécifications recherchées</h3>
                <dl className="mt-4 divide-y divide-ocean-100 text-[15px]">
                  {parseSpecs(product.specs).map(([label, value], index) => (
                    <div key={index} className="flex justify-between gap-4 py-2.5">
                      <dt className="text-stone-600">{label}</dt>
                      {value && <dd className="text-right font-medium text-ocean-950">{value}</dd>}
                    </div>
                  ))}
                </dl>
              </div>
            </aside>
          )}
        </Container>
      </section>

      {others.length > 0 && (
        <section className="bg-stone-50 py-16 md:py-20">
          <Container>
            <h2 className="font-serif text-2xl font-semibold text-ocean-950 md:text-3xl">Autres espèces recherchées</h2>
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {others.map((other) => (
                <ProductCard key={other.id} product={other} />
              ))}
            </div>
          </Container>
        </section>
      )}
    </>
  );
}
