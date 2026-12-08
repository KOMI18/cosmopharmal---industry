// app/page.tsx
import Image from 'next/image';
import { generateSEO } from '@/lib/seo';
import prisma from '@/lib/prisma';
import {
  ArrowRight,
  BadgeCheck,
  Banknote,
  Check,
  Clock,
  Mail,
  Phone,
  Ship,
} from 'lucide-react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { ButtonLink, Container, Eyebrow, SectionHeading, WhatsAppIcon } from '@/components/site/primitives';
import { PostCard, ProductCard } from '@/components/site/cards';
import { CONTACT, whatsappUrl } from '@/lib/contact';
import { SITE_IMAGES } from '@/lib/images';

export const metadata = generateSEO({
  title: 'Achat de concombres de mer en gros, partout dans le monde',
  description:
    'Cosmopharmal Industry achète vos stocks de concombres de mer (holothuries, bêches-de-mer) : évaluation sous 48 h, offre ferme, paiement sécurisé.',
  keywords: [
    'achat concombre de mer',
    'acheteur holothurie',
    'vendre bêche-de-mer',
    'acheteur de concombres de mer pharmaceutiques',
    'concombre de mer séché',
  ],
});

async function getHomeData() {
  const [products, recentPosts] = await Promise.all([
    prisma.product.findMany({
      where: { isActive: true },
      orderBy: [{ featured: 'desc' }, { name: 'asc' }],
      take: 6,
    }),
    prisma.blogPost.findMany({
      where: { published: true },
      take: 3,
      orderBy: { publishedAt: 'desc' },
    }),
  ]);
  return { products, recentPosts };
}

const reassurance = [
  { icon: Clock, title: 'Réponse sous 48 h', text: 'Chaque offre est étudiée et reçoit une réponse chiffrée.' },
  { icon: Banknote, title: 'Paiement sécurisé', text: 'Conditions de paiement claires, fixées avant l’expédition.' },
  { icon: BadgeCheck, title: 'Contrôle qualité', text: 'Vérification du lot à réception selon les critères convenus.' },
  { icon: Ship, title: 'Logistique export', text: 'Nous organisons l’enlèvement et le transport international.' },
];

const steps = [
  { title: 'Vous proposez votre lot', text: 'Espèce, quantité, origine, état de séchage et photos, via le formulaire ou WhatsApp.' },
  { title: 'Nous évaluons', text: 'Nos acheteurs analysent l’offre et peuvent demander échantillons ou documents.' },
  { title: 'Offre ferme', text: 'Vous recevez un prix au kilo et des conditions de paiement écrites.' },
  { title: 'Enlèvement et paiement', text: 'Le lot est contrôlé, expédié et réglé selon les termes convenus.' },
];

const criteria = [
  'Séchage complet, humidité résiduelle faible',
  'Calibre homogène et nombre de pièces au kilo indiqué',
  'Sans sel ajouté, sable ni impuretés',
  'Espèce identifiée et origine traçable',
  'Documents d’exportation et certificats sanitaires disponibles',
];

export default async function HomePage() {
  const { products, recentPosts } = await getHomeData();

  return (
    <div className="bg-white">
      <Header />

      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-ocean-950">
        <Image
          src={SITE_IMAGES.hero}
          alt="Concombres de mer séchés prêts à l'export"
          fill
          priority
          sizes="100vw"
          className="-z-10 object-cover opacity-60"
        />
        <div className="absolute inset-0 -z-10 bg-ocean-950/45" aria-hidden="true" />
        <Container className="py-24 md:py-36">
          <div className="max-w-3xl">
            <Eyebrow className="text-sand-500">Acheteur international de bêches-de-mer</Eyebrow>
            <h1 className="mt-5 font-serif text-4xl font-semibold leading-[1.1] tracking-tight text-white md:text-6xl">
              Nous achetons vos concombres de mer, partout dans le monde.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/80 md:text-xl">
              Pêcheurs, transformateurs, exportateurs : proposez-nous vos stocks d&apos;holothuries séchées.
              Évaluation rapide, offre ferme et paiement sécurisé.
            </p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/site/soumissions" variant="light" size="lg">
                Proposer un lot
                <ArrowRight />
              </ButtonLink>
              <ButtonLink href={whatsappUrl()} variant="outlineLight" size="lg">
                <WhatsAppIcon />
                Écrire sur WhatsApp
              </ButtonLink>
            </div>
          </div>
          <dl className="mt-16 grid max-w-2xl grid-cols-3 gap-4 sm:gap-6 border-t border-white/15 pt-8">
            {[
              { value: '50+', label: 'pays d’approvisionnement' },
              { value: '48 h', label: 'pour une réponse chiffrée' },
              { value: `${products.length}`, label: 'espèces recherchées' },
            ].map((stat) => (
              <div key={stat.label}>
                <dt className="sr-only">{stat.label}</dt>
                <dd className="font-serif text-3xl font-semibold text-white md:text-4xl">{stat.value}</dd>
                <dd className="mt-1 text-xs leading-snug text-white/60 sm:text-sm">{stat.label}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* Réassurance */}
      <section className="border-b border-stone-200">
        <Container className="grid gap-8 py-12 sm:grid-cols-2 lg:grid-cols-4">
          {reassurance.map((item) => (
            <div key={item.title} className="flex gap-4">
              <item.icon className="mt-0.5 size-6 shrink-0 text-ocean-700" strokeWidth={1.75} />
              <div>
                <h3 className="font-semibold text-ocean-950">{item.title}</h3>
                <p className="mt-1 text-[15px] text-stone-600">{item.text}</p>
              </div>
            </div>
          ))}
        </Container>
      </section>

      {/* Espèces */}
      <section className="py-20 md:py-28">
        <Container>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              eyebrow="Ce que nous achetons"
              title="Espèces recherchées"
              intro="Les principales espèces commerciales, séchées ou transformées. Votre espèce n'est pas listée ? Proposez-la quand même."
            />
            <ButtonLink href="/site/produits" variant="outline" className="shrink-0">
              Toutes les espèces
              <ArrowRight />
            </ButtonLink>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </Container>
      </section>

      {/* Processus */}
      <section id="processus" className="scroll-mt-24 bg-ocean-50 py-20 md:py-28">
        <Container>
          <SectionHeading
            eyebrow="Comment ça marche"
            title="Vendre votre lot en quatre étapes"
            intro="Un processus simple et transparent, du premier contact jusqu'au paiement."
          />
          <ol className="mt-14 grid gap-px overflow-hidden rounded-xl border border-ocean-100 bg-ocean-100 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => (
              <li key={step.title} className="bg-white p-7">
                <span className="font-serif text-3xl font-semibold text-sand-500">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-4 font-semibold text-ocean-950">{step.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-stone-600">{step.text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* Critères qualité */}
      <section className="py-20 md:py-28">
        <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-ocean-50 lg:order-last">
            <Image
              src={SITE_IMAGES.market}
              alt="Lots de concombres de mer séchés classés par calibre"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div>
            <SectionHeading
              eyebrow="Qualité"
              title="Ce que nous vérifions sur chaque lot"
              intro="Le prix dépend de l'espèce, du calibre et surtout de la qualité de transformation. Voici nos critères."
            />
            <ul className="mt-8 space-y-4">
              {criteria.map((item) => (
                <li key={item} className="flex gap-3 text-stone-700">
                  <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-ocean-50 text-ocean-700">
                    <Check className="size-4" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
            <ButtonLink href="/site/soumissions" className="mt-10">
              Soumettre une offre
              <ArrowRight />
            </ButtonLink>
          </div>
        </Container>
      </section>

      {/* Blog */}
      {recentPosts.length > 0 && (
        <section className="border-t border-stone-200 py-20 md:py-28">
          <Container>
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <SectionHeading eyebrow="Ressources" title="Guides et actualités du marché" />
              <ButtonLink href="/site/blog" variant="outline" className="shrink-0">
                Tous les articles
                <ArrowRight />
              </ButtonLink>
            </div>
            <div className="mt-12 grid gap-10 md:grid-cols-2 lg:grid-cols-3">
              {recentPosts.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          </Container>
        </section>
      )}

      {/* Contact */}
      <section className="bg-ocean-900">
        <Container className="grid gap-12 py-20 md:py-24 lg:grid-cols-[1.3fr_1fr] lg:items-center">
          <div>
            <h2 className="font-serif text-3xl font-semibold tracking-tight text-white md:text-4xl">
              Vous avez un stock à vendre ?
            </h2>
            <p className="mt-4 max-w-xl text-lg text-white/70">
              Décrivez votre lot : nous revenons vers vous sous 48 h avec une proposition.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/site/soumissions" variant="light" size="lg">
                Proposer un lot
                <ArrowRight />
              </ButtonLink>
              <ButtonLink href={whatsappUrl()} variant="whatsapp" size="lg">
                <WhatsAppIcon />
                WhatsApp
              </ButtonLink>
            </div>
          </div>
          <div className="space-y-3">
            <a
              href={CONTACT.phoneHref}
              className="flex items-center gap-4 rounded-xl border border-white/10 p-5 text-white transition-colors hover:bg-white/5"
            >
              <Phone className="size-5 text-sand-500" />
              <span>
                <span className="block text-sm text-white/60">Téléphone</span>
                {CONTACT.phoneDisplay}
              </span>
            </a>
            <a
              href={CONTACT.emailHref}
              className="flex items-center gap-4 rounded-xl border border-white/10 p-5 text-white transition-colors hover:bg-white/5"
            >
              <Mail className="size-5 text-sand-500" />
              <span className="min-w-0">
                <span className="block text-sm text-white/60">E-mail</span>
                <span className="break-all">{CONTACT.email}</span>
              </span>
            </a>
          </div>
        </Container>
      </section>

      <Footer />
    </div>
  );
}
