// next.config.js
/** @type {import('next').NextConfig} */
const nextConfig = {
  // Optimisation des images
  images: {
    formats: ['image/webp', 'image/avif'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },

  // Embarque la base SQLite dans les fonctions serveur (pages rendues à la demande)
  outputFileTracingIncludes: {
    '/**': ['./prisma/dev.db'],
  },

  // Compression et optimisation
  compress: true,
  poweredByHeader: false,

  // Headers de sécurité et SEO
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'X-DNS-Prefetch-Control',
            value: 'on'
          },
          {
            key: 'X-XSS-Protection',
            value: '1; mode=block'
          },
          {
            key: 'X-Frame-Options',
            value: 'SAMEORIGIN'
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff'
          },
          {
            key: 'Referrer-Policy',
            value: 'origin-when-cross-origin'
          }
        ]
      },
      // Cache headers pour les images
      {
        source: '/images/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable'
          }
        ]
      }
    ];
  },

  // Redirections 301 des anciennes URL (ancien sitemap) vers les URL actuelles
  async redirects() {
    return [
      // Articles renommés (décembre 2026)
      { source: '/site/blog/guide-concombres-mer-industrie-pharmaceutique', destination: '/site/blog/especes-concombres-de-mer-commerciales', permanent: true },
      { source: '/site/blog/choisir-fournisseur-concombres-mer-criteres-essentiels', destination: '/site/blog/choisir-acheteur-concombres-de-mer', permanent: true },
      { source: '/site/blog/reglementation-europeenne-concombres-mer-pharmaceutiques-2024', destination: '/site/blog/reglementation-export-concombres-de-mer-cites', permanent: true },
      { source: '/blog/guide-concombres-mer-industrie-pharmaceutique', destination: '/site/blog/especes-concombres-de-mer-commerciales', permanent: true },
      { source: '/blog/choisir-fournisseur-concombres-mer-criteres-essentiels', destination: '/site/blog/choisir-acheteur-concombres-de-mer', permanent: true },
      { source: '/blog/reglementation-europeenne-concombres-mer-pharmaceutiques-2024', destination: '/site/blog/reglementation-export-concombres-de-mer-cites', permanent: true },
      { source: '/produits', destination: '/site/produits', permanent: true },
      { source: '/produits/:slug', destination: '/site/produits/:slug', permanent: true },
      { source: '/product/:slug', destination: '/site/produits/:slug', permanent: true },
      { source: '/blog', destination: '/site/blog', permanent: true },
      { source: '/blog/:slug', destination: '/site/blog/:slug', permanent: true },
      { source: '/blogs/:slug', destination: '/site/blog/:slug', permanent: true },
      { source: '/soumissions', destination: '/site/soumissions', permanent: true },
      { source: '/site/soumission', destination: '/site/soumissions', permanent: true },
      { source: '/contact', destination: '/site/contact', permanent: true },
      { source: '/about', destination: '/', permanent: true },
      { source: '/favicon.jpeg', destination: '/favicon.ico', permanent: true },
    ];
  },

  // Génération statique optimisée
  trailingSlash: false,
  
  // Optimisation du build
  // swcMinify: true,
  experimental: {
    optimizeCss: true,
    optimizePackageImports: ['@heroicons/react'],
  }
};

module.exports = nextConfig;