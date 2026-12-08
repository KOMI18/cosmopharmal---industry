// lib/seo.tsx – configuration SEO centrale
import type { Metadata } from 'next';
import { CONTACT } from '@/lib/contact';
import OG_IMAGES from '@/lib/og-images.json';

// Domaine canonique unique. Volontairement codé en dur : une ancienne variable
// d'environnement pointait vers un domaine .org inexistant.
export const SITE_URL = 'https://www.cosmopharmalindustry.com';

export const siteConfig = {
  name: 'Cosmopharmal Industry',
  url: SITE_URL,
  description:
    'Acheteur de concombres de mer : nous achetons vos holothuries et bêches-de-mer séchées partout dans le monde. Réponse chiffrée sous 48 h, paiement sécurisé.',
  defaultImage: '/images/og-default.jpg',
  locale: 'fr_FR',
};

/**
 * Image d'aperçu de partage (JPEG 1200×630, générée par `pnpm og:images`).
 * Retombe sur l'image par défaut si la page n'a pas encore la sienne : jamais de WebP,
 * mal pris en charge par WhatsApp et Facebook.
 */
export function ogImage(key: string): string {
  return (OG_IMAGES as Record<string, string>)[key] ?? siteConfig.defaultImage;
}

export function absoluteUrl(path = '/'): string {
  if (path.startsWith('http')) return path;
  return `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`;
}

interface SEOProps {
  title?: string;
  description?: string;
  path?: string;
  image?: string;
  imageAlt?: string;
  type?: 'website' | 'article';
  publishedTime?: string;
  modifiedTime?: string;
  noindex?: boolean;
  /** Titre complet, sans le suffixe « | Cosmopharmal Industry » */
  absoluteTitle?: boolean;
}

export function generateSEO({
  title,
  description = siteConfig.description,
  path = '/',
  image = ogImage('home'),
  imageAlt,
  type = 'website',
  publishedTime,
  modifiedTime,
  noindex = false,
  absoluteTitle = false,
}: SEOProps = {}): Metadata {
  const suffix = ` | ${siteConfig.name}`;
  // Google tronque vers 60 caractères : on n'ajoute la marque que si elle tient.
  const fullTitle = !title
    ? siteConfig.name
    : absoluteTitle || title.length + suffix.length > 60
      ? title
      : `${title}${suffix}`;
  const canonical = absoluteUrl(path);
  const images = [
    {
      url: absoluteUrl(image),
      width: 1200,
      height: 630,
      type: 'image/jpeg',
      alt: imageAlt || title || siteConfig.name,
    },
  ];

  return {
    metadataBase: new URL(SITE_URL),
    title: { absolute: fullTitle },
    description,
    applicationName: siteConfig.name,
    alternates: { canonical },
    openGraph: {
      type,
      locale: siteConfig.locale,
      title: fullTitle,
      description,
      url: canonical,
      siteName: siteConfig.name,
      images,
      ...(publishedTime && { publishedTime }),
      ...(modifiedTime && { modifiedTime }),
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: images.map((i) => ({ url: i.url, alt: i.alt })),
    },
    robots: noindex
      ? { index: false, follow: true }
      : {
          index: true,
          follow: true,
          googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 },
        },
  };
}

// ---------- Données structurées (JSON-LD) ----------

const ORG_ID = `${SITE_URL}/#organization`;
const WEBSITE_ID = `${SITE_URL}/#website`;
const phoneE164 = CONTACT.phoneDisplay.replace(/\s/g, '');

export function generateOrganizationStructuredData() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': ORG_ID,
        name: siteConfig.name,
        alternateName: 'CosmoPharma Industry',
        url: SITE_URL,
        logo: { '@type': 'ImageObject', url: absoluteUrl('/images/logo.jpeg'), width: 860, height: 796 },
        description: siteConfig.description,
        email: CONTACT.email,
        telephone: phoneE164,
        knowsAbout: ['Concombre de mer', 'Holothurie', 'Bêche-de-mer', 'Trepang', 'Holothurie séchée'],
        areaServed: 'Worldwide',
        contactPoint: {
          '@type': 'ContactPoint',
          contactType: 'sales',
          telephone: phoneE164,
          email: CONTACT.email,
          availableLanguage: ['French', 'English'],
        },
      },
      {
        '@type': 'WebSite',
        '@id': WEBSITE_ID,
        url: SITE_URL,
        name: siteConfig.name,
        inLanguage: 'fr-FR',
        publisher: { '@id': ORG_ID },
      },
    ],
  };
}

export function generateBreadcrumbStructuredData(items: Array<{ name: string; url: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.url),
    })),
  };
}

export function generateArticleStructuredData(post: {
  title: string;
  slug: string;
  excerpt?: string | null;
  image: string;
  author?: string | null;
  publishedAt?: Date | null;
  updatedAt: Date;
}) {
  const url = absoluteUrl(`/site/blog/${post.slug}`);
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    '@id': `${url}#article`,
    mainEntityOfPage: url,
    headline: post.title.slice(0, 110),
    description: post.excerpt ?? undefined,
    image: absoluteUrl(post.image),
    inLanguage: 'fr-FR',
    author: post.author
      ? { '@type': 'Person', name: post.author }
      : { '@type': 'Organization', '@id': ORG_ID, name: siteConfig.name },
    publisher: { '@id': ORG_ID },
    datePublished: post.publishedAt?.toISOString(),
    dateModified: post.updatedAt.toISOString(),
  };
}

export function generateItemListStructuredData(items: Array<{ name: string; url: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      url: absoluteUrl(item.url),
    })),
  };
}

export function generateFaqStructuredData(faq: Array<{ question: string; answer: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faq.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  };
}

export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      // Échappe « < » pour éviter toute fermeture prématurée de la balise script
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  );
}
