import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { ButtonLink, Container } from '@/components/site/primitives';

export const metadata = { title: 'Page introuvable | Cosmopharmal Industry', robots: { index: false } };

export default function NotFound() {
  return (
    <>
      <Header />
      <Container className="py-24 text-center md:py-32">
        <p className="font-serif text-6xl font-semibold text-ocean-700">404</p>
        <h1 className="mt-4 font-serif text-3xl font-semibold text-ocean-950">Cette page n&apos;existe pas</h1>
        <p className="mx-auto mt-3 max-w-md text-stone-600">
          Elle a peut-être été déplacée. Retrouvez les espèces que nous achetons ou proposez-nous directement votre lot.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <ButtonLink href="/site/produits">Espèces achetées</ButtonLink>
          <ButtonLink href="/site/soumissions" variant="outline">Proposer un lot</ButtonLink>
        </div>
      </Container>
      <Footer />
    </>
  );
}
