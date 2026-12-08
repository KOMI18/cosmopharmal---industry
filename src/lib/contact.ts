// Source unique des coordonnées affichées sur le site.
export const CONTACT = {
  phoneDisplay: '+33 7 48 22 37 58',
  phoneHref: 'tel:+33748223758',
  whatsappNumber: '33748223758',
  email: 'cosmopharmaindustry@gmail.com',
  emailHref: 'mailto:cosmopharmaindustry@gmail.com',
} as const;

const DEFAULT_MESSAGE =
  "Bonjour, je vous contacte depuis votre site web. Je possède un stock de concombres de mer à vendre et je suis intéressé(e) par une collaboration.";

export function whatsappUrl(product?: string | null): string {
  const message = product
    ? `${DEFAULT_MESSAGE}\n\nProduit concerné : ${product}`
    : DEFAULT_MESSAGE;
  return `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
