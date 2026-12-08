import Link from 'next/link';
import Image from 'next/image';
import { Mail, Phone } from 'lucide-react';
import prisma from '@/lib/prisma';
import { CONTACT, whatsappUrl } from '@/lib/contact';
import { WhatsAppIcon } from '@/components/site/primitives';

const navigation = [
  { name: 'Accueil', href: '/' },
  { name: 'Espèces achetées', href: '/site/produits' },
  { name: 'Comment ça marche', href: '/#processus' },
  { name: 'Blog', href: '/site/blog' },
  { name: 'Proposer un lot', href: '/site/soumissions' },
  { name: 'Contact', href: '/site/contact' },
];

export default async function Footer() {
  const products = await prisma.product.findMany({
    where: { isActive: true },
    select: { name: true, slug: true },
    orderBy: { name: 'asc' },
    take: 6,
  });

  return (
    <footer className="bg-ocean-950 text-white/70">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <Link href="/" className="flex items-center gap-3">
              <Image src="/images/logo.jpeg" alt="" width={44} height={44} className="size-11 rounded-full object-cover" />
              <span className="font-serif text-lg font-semibold text-white">Cosmopharmal Industry</span>
            </Link>
            <p className="mt-5 max-w-sm text-[15px] leading-relaxed">
              Nous achetons des stocks de concombres de mer (holothuries, bêches-de-mer) auprès de pêcheurs,
              transformateurs et exportateurs du monde entier.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">Navigation</h3>
            <ul className="mt-5 space-y-3 text-[15px]">
              {navigation.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="hover:text-white">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">Espèces</h3>
            <ul className="mt-5 space-y-3 text-[15px]">
              {products.map((product) => (
                <li key={product.slug}>
                  <Link href={`/site/produits/${product.slug}`} className="hover:text-white">
                    {product.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">Contact</h3>
            <ul className="mt-5 space-y-4 text-[15px]">
              <li>
                <a href={CONTACT.phoneHref} className="flex items-center gap-3 hover:text-white">
                  <Phone className="size-4 shrink-0" />
                  {CONTACT.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:text-white">
                  <WhatsAppIcon className="size-4 shrink-0" />
                  WhatsApp
                </a>
              </li>
              <li>
                <a href={CONTACT.emailHref} className="flex items-center gap-3 break-all hover:text-white">
                  <Mail className="size-4 shrink-0" />
                  {CONTACT.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-8 text-sm text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Cosmopharmal Industry. Tous droits réservés.</p>
          <Link href="/site/credits" className="hover:text-white">
            Crédits photos
          </Link>
        </div>
      </div>
    </footer>
  );
}
