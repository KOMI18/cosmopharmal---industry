// Données SEO par espèce : titres et descriptions orientés « achat / vente »,
// indépendants des textes stockés en base.
export type SpeciesSeo = {
  scientific: string;
  common: string;
  trade: string; // nom commercial anglais, très recherché par les exportateurs
  title: string;
  description: string;
};

export const SPECIES_SEO: Record<string, SpeciesSeo> = {
  'holothuria-scabra-grade-a': {
    scientific: 'Holothuria scabra',
    common: 'holothurie de sable',
    trade: 'sandfish',
    title: 'Achat Holothuria scabra (sandfish) séchée – prix au kg',
    description:
      'Nous achetons l’Holothuria scabra (holothurie de sable, « sandfish ») séchée en gros. Prix d’achat indicatif au kilo, critères de qualité et offre sous 48 h.',
  },
  'holothuria-edulis-premium': {
    scientific: 'Holothuria edulis',
    common: 'holothurie comestible',
    trade: 'pinkfish',
    title: 'Achat Holothuria edulis (pinkfish) séchée – prix au kg',
    description:
      'Vendez votre stock d’Holothuria edulis (« pinkfish ») séchée : prix d’achat indicatif au kilo, qualité recherchée et réponse chiffrée sous 48 h.',
  },
  'stichopus-japonicus-bio': {
    scientific: 'Apostichopus japonicus',
    common: 'concombre de mer japonais',
    trade: 'Japanese sea cucumber',
    title: 'Achat Apostichopus japonicus (concombre de mer japonais)',
    description:
      'Nous achetons l’Apostichopus japonicus (Stichopus japonicus) séché. Prix d’achat indicatif au kilo, critères de qualité et offre ferme sous 48 h.',
  },
  'thelenota-ananas-extract-ready': {
    scientific: 'Thelenota ananas',
    common: 'holothurie ananas',
    trade: 'prickly redfish',
    title: 'Achat Thelenota ananas (prickly redfish) – prix au kg',
    description:
      'Vendez votre Thelenota ananas (holothurie ananas, « prickly redfish ») séchée : prix d’achat indicatif, documents requis et réponse sous 48 h.',
  },
  'holothuria-nobilis-pharma-grade': {
    scientific: 'Holothuria nobilis',
    common: 'holothurie à mamelles noire',
    trade: 'black teatfish',
    title: 'Achat Holothuria nobilis (black teatfish) – prix au kg',
    description:
      'Nous achetons l’Holothuria nobilis (« black teatfish ») séchée, avec permis CITES. Prix d’achat indicatif au kilo et offre sous 48 h.',
  },
};

export function speciesSeo(slug: string): SpeciesSeo | undefined {
  return SPECIES_SEO[slug];
}
