import { ArrowRight, Clock, Mail, Phone } from 'lucide-react';
import { generateSEO, ogImage } from '@/lib/seo';
import { CONTACT, whatsappUrl } from '@/lib/contact';
import { ButtonLink, Container, PageHeader, WhatsAppIcon } from '@/components/site/primitives';

export const metadata = generateSEO({
  title: 'Contact : vendre vos concombres de mer',
  description: `Contactez notre équipe d'achat de concombres de mer : téléphone et WhatsApp ${CONTACT.phoneDisplay}, ou e-mail. Réponse sous 48 h.`,
  path: '/site/contact',
  image: ogImage('contact'),
});

const channels = [
  {
    icon: Phone,
    title: 'Téléphone',
    value: CONTACT.phoneDisplay,
    href: CONTACT.phoneHref,
    action: 'Appeler',
  },
  {
    icon: Mail,
    title: 'E-mail',
    value: CONTACT.email,
    href: CONTACT.emailHref,
    action: 'Écrire un e-mail',
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHeader
        title="Contactez-nous"
        intro="Une question, un lot à proposer ? Appelez-nous, écrivez-nous sur WhatsApp ou par e-mail : nous répondons sous 48 h."
      />

      <Container className="grid gap-6 py-14 md:grid-cols-3 md:py-20">
        <a
          href={whatsappUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col rounded-xl bg-ocean-950 p-7 text-white transition-colors hover:bg-ocean-900"
        >
          <WhatsAppIcon className="size-7 text-[#25D366]" />
          <h2 className="mt-5 font-serif text-xl font-semibold">WhatsApp</h2>
          <p className="mt-1 text-white/70">{CONTACT.phoneDisplay}</p>
          <span className="mt-6 inline-flex items-center gap-1.5 font-medium">
            Démarrer la conversation
            <ArrowRight className="size-4" />
          </span>
        </a>

        {channels.map((channel) => (
          <a
            key={channel.title}
            href={channel.href}
            className="flex flex-col rounded-xl border border-stone-200 p-7 transition-colors hover:border-ocean-700"
          >
            <channel.icon className="size-7 text-ocean-700" strokeWidth={1.75} />
            <h2 className="mt-5 font-serif text-xl font-semibold text-ocean-950">{channel.title}</h2>
            <p className="mt-1 break-all text-stone-600">{channel.value}</p>
            <span className="mt-6 inline-flex items-center gap-1.5 font-medium text-ocean-700">
              {channel.action}
              <ArrowRight className="size-4" />
            </span>
          </a>
        ))}
      </Container>

      <Container className="pb-20">
        <div className="flex flex-col gap-6 rounded-xl bg-ocean-50 p-8 md:flex-row md:items-center md:justify-between md:p-10">
          <div className="flex gap-4">
            <Clock className="mt-1 size-6 shrink-0 text-ocean-700" strokeWidth={1.75} />
            <div>
              <h2 className="font-serif text-2xl font-semibold text-ocean-950">Vous avez un stock à vendre ?</h2>
              <p className="mt-2 text-stone-600">
                Décrivez votre lot dans le formulaire : espèce, quantité, origine. Réponse chiffrée sous 48 h.
              </p>
            </div>
          </div>
          <ButtonLink href="/site/soumissions" size="lg" className="shrink-0">
            Proposer un lot
            <ArrowRight />
          </ButtonLink>
        </div>
      </Container>
    </>
  );
}
