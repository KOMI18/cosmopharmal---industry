// components/layout/Header.tsx
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Menu, X, Phone, Mail, Globe } from 'lucide-react';
import { CONTACT } from '@/lib/contact';
import { ButtonLink } from '@/components/site/primitives';
import { cn } from '@/lib/utils';

const navigation = [
  { name: 'Accueil', href: '/' },
  { name: 'Espèces achetées', href: '/site/produits' },
  { name: 'Comment ça marche', href: '/#processus' },
  { name: 'Blog', href: '/site/blog' },
  { name: 'Contact', href: '/site/soumissions#contact' },
];

function isActive(pathname: string, href: string) {
  if (href.includes('#')) return false;
  return href === '/' ? pathname === '/' : pathname.startsWith(href);
}

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 8);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => setMobileMenuOpen(false), [pathname]);

  return (
    <>
      {/* Barre de contact */}
      <div className="bg-ocean-950 text-[13px] text-white/80">
        <div className="mx-auto flex h-9 max-w-7xl items-center justify-between px-5 sm:px-6 lg:px-8">
          <div className="flex items-center gap-5">
            <a href={CONTACT.phoneHref} className="flex items-center gap-1.5 hover:text-white">
              <Phone className="size-3.5" />
              {CONTACT.phoneDisplay}
            </a>
            <a href={CONTACT.emailHref} className="hidden items-center gap-1.5 hover:text-white sm:flex">
              <Mail className="size-3.5" />
              {CONTACT.email}
            </a>
          </div>
          <p className="hidden items-center gap-1.5 md:flex">
            <Globe className="size-3.5" />
            Achat de stocks dans le monde entier
          </p>
        </div>
      </div>

      <header
        className={cn(
          'sticky top-0 z-50 border-b bg-white/95 backdrop-blur transition-colors',
          scrolled ? 'border-stone-200' : 'border-transparent'
        )}
      >
        <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-3">
            <Image
              src="/images/logo.jpeg"
              alt="Logo Cosmopharmal Industry"
              width={44}
              height={44}
              className="size-11 rounded-full object-cover"
              priority
            />
            <span className="leading-tight">
              <span className="block font-serif text-lg font-semibold text-ocean-950">Cosmopharmal Industry</span>
              <span className="hidden text-xs text-stone-500 sm:block">Achat de concombres de mer</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Navigation principale">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  'rounded-md px-3 py-2 text-[15px] font-medium transition-colors',
                  isActive(pathname, item.href) ? 'text-ocean-700' : 'text-stone-700 hover:text-ocean-700'
                )}
              >
                {item.name}
              </Link>
            ))}
          </nav>

          <div className="hidden lg:block">
            <ButtonLink href="/site/soumissions" size="sm">
              Proposer un lot
            </ButtonLink>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((open) => !open)}
            className="rounded-md p-2 text-stone-700 hover:bg-stone-100 lg:hidden"
            aria-label={mobileMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-menu"
          >
            {mobileMenuOpen ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div id="mobile-menu" className="border-t border-stone-200 bg-white lg:hidden">
            <nav className="mx-auto max-w-7xl space-y-1 px-5 py-4" aria-label="Navigation mobile">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={cn(
                    'block rounded-md px-3 py-3 font-medium',
                    isActive(pathname, item.href) ? 'bg-ocean-50 text-ocean-700' : 'text-stone-700 hover:bg-stone-50'
                  )}
                >
                  {item.name}
                </Link>
              ))}
              <div className="pt-3">
                <ButtonLink href="/site/soumissions" className="w-full">
                  Proposer un lot
                </ButtonLink>
              </div>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
