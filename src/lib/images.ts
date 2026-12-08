// Images locales haute résolution (voir public/images/CREDITS.md).
// Elles sont prioritaires sur les chemins stockés en base, qui peuvent être obsolètes.

export const SITE_IMAGES = {
  hero: '/images/hero/dried-sea-cucumbers.webp',
  market: '/images/about/sea-cucumber-market.webp',
} as const;

const PRODUCT_IMAGES: Record<string, string> = {
  'holothuria-scabra-grade-a': '/images/species/holothuria-scabra.webp',
  'holothuria-edulis-premium': '/images/species/holothuria-edulis.webp',
  'stichopus-japonicus-bio': '/images/species/apostichopus-japonicus.webp',
  'thelenota-ananas-extract-ready': '/images/species/thelenota-ananas.webp',
  'holothuria-nobilis-pharma-grade': '/images/species/holothuria-nobilis.webp',
};

const POST_IMAGES: Record<string, string> = {
  'prix-concombre-de-mer-au-kilo': '/images/about/sea-cucumber-market.webp',
  'comment-secher-concombre-de-mer': '/images/hero/dried-sea-cucumbers.webp',
  'vendre-concombres-de-mer-madagascar': '/images/blog/madagascar.webp',
  'especes-concombres-de-mer-commerciales': '/images/blog/guide-concombres-mer.webp',
  'choisir-acheteur-concombres-de-mer': '/images/blog/choisir-fournisseur.webp',
  'reglementation-export-concombres-de-mer-cites': '/images/blog/reglementation.webp',
};

const FALLBACK = SITE_IMAGES.hero;

function isUsable(src?: string | null): src is string {
  return !!src && (src.startsWith('http') || src.endsWith('.webp'));
}

export function productImage(product: { slug: string; image?: string | null }): string {
  return PRODUCT_IMAGES[product.slug] ?? (isUsable(product.image) ? product.image : FALLBACK);
}

export function postImage(post: { slug: string; featuredImage?: string | null }): string {
  return POST_IMAGES[post.slug] ?? (isUsable(post.featuredImage) ? post.featuredImage : FALLBACK);
}

export const PHOTO_CREDITS = [
  { label: "Concombres de mer séchés (page d'accueil)", author: "Fumikas Sagisavas", license: "CC0", licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/deed.en", source: "https://commons.wikimedia.org/wiki/File:Dried_Dalian_seacucumbers.jpg" },
  { label: "Étal de concombres de mer", author: "eazytraveler", license: "CC BY 2.0", licenseUrl: "https://creativecommons.org/licenses/by/2.0", source: "https://commons.wikimedia.org/wiki/File:2010-02-13_Sea_cucumbers_for_sale.jpg" },
  { label: "Holothuria scabra", author: "Leon Perrie", license: "CC BY 4.0", licenseUrl: "https://creativecommons.org/licenses/by/4.0", source: "https://commons.wikimedia.org/wiki/File:Holothuria_scabra_293159789.jpg" },
  { label: "Holothuria edulis", author: "Diego Delso", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", source: "https://commons.wikimedia.org/wiki/File:Pepino_de_mar_(Holothuria_edulis),_Anilao,_Filipinas,_2023-08-25,_DD_262.jpg" },
  { label: "Apostichopus japonicus", author: "harum.koh from Kobe city, Japan", license: "CC BY-SA 2.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0", source: "https://commons.wikimedia.org/wiki/File:Japan_sea_animal,_Apostichopus_japonicus.jpg" },
  { label: "Thelenota ananas", author: "Diego Delso", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", source: "https://commons.wikimedia.org/wiki/File:Pepino_de_mar_(Thelenota_ananas),_mar_Rojo,_Egipto,_2023-04-17,_DD_59.jpg" },
  { label: "Holothuria nobilis", author: "Diego Delso", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", source: "https://commons.wikimedia.org/wiki/File:Pepino_de_mar_(Holothuria_nobilis),_Mah%C3%A9,_Seychelles,_2025-09-09,_DD_39.jpg" },
  { label: "Thelenota ananas (article)", author: "Diego Delso", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", source: "https://commons.wikimedia.org/wiki/File:Pepino_de_mar_(Thelenota_ananas),_mar_Rojo,_Egipto,_2023-04-17,_DD_60.jpg" },
  { label: "Concombres de mer réhydratés (article)", author: "Fumikas Sagisavas", license: "CC0", licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/deed.en", source: "https://commons.wikimedia.org/wiki/File:Dalian_sea_cucumber.jpg" },
  { label: "Holothuria edulis à Madagascar (article)", author: "Diego Delso", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", source: "https://commons.wikimedia.org/wiki/File:Pepino_de_mar_(Holothuria_edulis),_Ambalihabe,_Madagascar,_2025-09-16,_DD_16.jpg" },
  { label: "Holothuria scabra (article)", author: "Alexander Green", license: "CC BY 4.0", licenseUrl: "https://creativecommons.org/licenses/by/4.0", source: "https://commons.wikimedia.org/wiki/File:Holothuria_scabra_60282695.jpg" },
];
