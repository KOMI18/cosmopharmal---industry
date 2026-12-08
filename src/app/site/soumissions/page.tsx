// app/site/soumissions/page.tsx
import { Mail, Phone } from 'lucide-react';
import { generateSEO } from '@/lib/seo';
import prisma from '@/lib/prisma';
import { CONTACT, whatsappUrl } from '@/lib/contact';
import SubmissionForm from '@/components/forms/SubmissionForm';
import { ButtonLink, Container, PageHeader, WhatsAppIcon } from '@/components/site/primitives';

export const metadata = generateSEO({
  title: 'Proposer un lot de concombres de mer',
  description:
    'Vendez votre stock de concombres de mer : décrivez votre lot (espèce, quantité, origine) et recevez une offre chiffrée sous 48 h.',
  keywords: ['vendre concombre de mer', 'proposer lot holothurie', 'acheteur bêche-de-mer', 'offre concombre de mer'],
  url: '/site/soumissions',
});

const steps = [
  { title: 'Envoi de l’offre', text: 'Formulaire ou WhatsApp, avec photos si possible.' },
  { title: 'Évaluation', text: 'Analyse de votre lot sous 48 h.' },
  { title: 'Proposition', text: 'Prix au kilo et conditions écrites.' },
  { title: 'Enlèvement', text: 'Contrôle, expédition et paiement.' },
];

interface SubmissionPageProps {
  searchParams: Promise<{ product?: string }>;
}

export default async function SubmissionPage({ searchParams }: SubmissionPageProps) {
  const [{ product: productSlug }, products] = await Promise.all([
    searchParams,
    prisma.product.findMany({ where: { isActive: true }, orderBy: { name: 'asc' } }),
  ]);

  const defaultProductId = products.find((p) => p.slug === productSlug)?.id.toString() ?? '';

  return (
    <>
      <PageHeader
        eyebrow="Vendre votre stock"
        title="Proposer un lot de concombres de mer"
        intro="Décrivez votre marchandise : espèce, quantité, origine et état. Notre équipe vous répond sous 48 h avec une proposition."
      />

      <Container className="grid gap-10 py-14 md:py-20 lg:grid-cols-[1fr_360px] lg:gap-14">
        <div className="rounded-xl border border-stone-200 p-6 sm:p-8 md:p-10">
          <h2 className="font-serif text-2xl font-semibold text-ocean-950">Votre offre</h2>
          <p className="mt-2 text-stone-600">Les champs marqués d&apos;un astérisque sont obligatoires.</p>
          <div className="mt-8">
            <SubmissionForm products={products} defaultProductId={defaultProductId} />
          </div>
        </div>

        <aside className="space-y-6">
          <div id="contact" className="scroll-mt-28 rounded-xl bg-ocean-950 p-7 text-white">
            <h2 className="font-serif text-xl font-semibold">Contact direct</h2>
            <p className="mt-2 text-[15px] text-white/70">Préférez-vous échanger de vive voix ou par message ?</p>
            <ul className="mt-6 space-y-4 text-[15px]">
              <li>
                <a href={CONTACT.phoneHref} className="flex items-center gap-3 hover:text-sand-500">
                  <Phone className="size-4 shrink-0 text-sand-500" />
                  {CONTACT.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={CONTACT.emailHref} className="flex items-center gap-3 break-all hover:text-sand-500">
                  <Mail className="size-4 shrink-0 text-sand-500" />
                  {CONTACT.email}
                </a>
              </li>
            </ul>
            <ButtonLink href={whatsappUrl()} variant="whatsapp" className="mt-6 w-full">
              <WhatsAppIcon />
              Écrire sur WhatsApp
            </ButtonLink>
          </div>

          <div className="rounded-xl border border-stone-200 p-7">
            <h2 className="font-serif text-xl font-semibold text-ocean-950">Comment ça se passe</h2>
            <ol className="mt-6 space-y-5">
              {steps.map((step, index) => (
                <li key={step.title} className="flex gap-4">
                  <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-ocean-50 text-sm font-semibold text-ocean-700">
                    {index + 1}
                  </span>
                  <div>
                    <p className="font-medium text-ocean-950">{step.title}</p>
                    <p className="text-sm text-stone-600">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </aside>
      </Container>
    </>
  );
}
