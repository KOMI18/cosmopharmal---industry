// scripts/generate-og-images.ts
// Génère les images d'aperçu de partage (WhatsApp, Facebook, LinkedIn, X) :
// JPEG 1200×630 avec photo, titre et marque, dans public/images/og/.
// Usage : pnpm og:images   (à relancer après l'ajout d'un article ou d'une espèce)
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
import { BLOG_ARTICLES } from '../prisma/blog-articles';
import { SPECIES_SEO } from '../src/lib/species';
import { CONTACT } from '../src/lib/contact';

const require = createRequire(import.meta.url);
// sharp est fourni par Next.js (dépendance de next)
const sharp = require(require.resolve('sharp', { paths: [path.dirname(require.resolve('next/package.json'))] }));

const ROOT = process.cwd();
const OUT_DIR = path.join(ROOT, 'public/images/og');
const MANIFEST = path.join(ROOT, 'src/lib/og-images.json');
const W = 1200;
const H = 630;
const PANEL = 720;

const C = { ocean: '#0b2530', sand: '#c49a5a', white: '#ffffff', mist: '#d9e8ee' };

type Card = { key: string; file: string; photo: string; label: string; title: string };

const PRODUCT_PHOTOS: Record<string, string> = {
  'holothuria-scabra-grade-a': 'species/holothuria-scabra.webp',
  'holothuria-edulis-premium': 'species/holothuria-edulis.webp',
  'stichopus-japonicus-bio': 'species/apostichopus-japonicus.webp',
  'thelenota-ananas-extract-ready': 'species/thelenota-ananas.webp',
  'holothuria-nobilis-pharma-grade': 'species/holothuria-nobilis.webp',
};

const cards: Card[] = [
  { key: 'home', file: 'home', photo: 'hero/dried-sea-cucumbers.webp', label: 'Acheteur international', title: 'Nous achetons vos concombres de mer séchés' },
  { key: 'produits', file: 'produits', photo: 'about/sea-cucumber-market.webp', label: 'Espèces achetées', title: 'Prix du concombre de mer au kilo par espèce' },
  { key: 'blog', file: 'blog', photo: 'blog/guide-concombres-mer.webp', label: 'Guides vendeurs', title: 'Bien vendre vos concombres de mer' },
  { key: 'soumissions', file: 'soumissions', photo: 'hero/dried-sea-cucumbers.webp', label: 'Proposer un lot', title: 'Vendez votre stock : offre ferme sous 48 h' },
  { key: 'contact', file: 'contact', photo: 'about/sea-cucumber-market.webp', label: 'Contact', title: 'Parlons de votre lot de concombres de mer' },
  ...Object.entries(SPECIES_SEO).map(([slug, s]) => ({
    key: `produit:${slug}`,
    file: `produit-${slug}`,
    photo: PRODUCT_PHOTOS[slug] ?? 'hero/dried-sea-cucumbers.webp',
    label: `Nous achetons · ${s.trade}`,
    title: s.scientific,
  })),
  ...BLOG_ARTICLES.map((a) => ({
    key: `article:${a.slug}`,
    file: `article-${a.slug}`,
    photo: a.featuredImage.replace(/^\/images\//, ''),
    label: 'Guide vendeur',
    title: a.metaTitle,
  })),
];

const escapeXml = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function wrap(text: string, maxChars: number): string[] {
  const lines: string[] = [];
  let line = '';
  for (const word of text.split(/\s+/)) {
    if (line && (line + ' ' + word).length > maxChars) {
      lines.push(line);
      line = word;
    } else {
      line = line ? `${line} ${word}` : word;
    }
  }
  if (line) lines.push(line);
  return lines;
}

function layoutTitle(title: string) {
  // Largeur utile ≈ 600 px ; DejaVu Serif Bold ≈ 0,6 em par caractère
  for (const size of [60, 54, 48, 44, 40]) {
    const lines = wrap(title, Math.floor(600 / (size * 0.6)));
    if (lines.length <= 4) return { size, lines };
  }
  return { size: 40, lines: wrap(title, 25).slice(0, 4) };
}

function overlaySvg(card: Card) {
  const { size, lines } = layoutTitle(card.title);
  const lineHeight = Math.round(size * 1.18);
  const blockHeight = lineHeight * lines.length;
  const firstBaseline = Math.round(H / 2 - blockHeight / 2 + size * 0.85) + 10;
  const italic = card.key.startsWith('produit:') ? ' font-style="italic"' : '';
  const titleTspans = lines
    .map((l, i) => `<tspan x="64" y="${firstBaseline + i * lineHeight}">${escapeXml(l)}</tspan>`)
    .join('');
  const labelY = firstBaseline - size - 18;

  return Buffer.from(`<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
  <rect x="${PANEL}" y="0" width="6" height="${H}" fill="${C.sand}"/>
  <text x="140" y="92" font-family="DejaVu Sans" font-weight="bold" font-size="28" fill="${C.white}">Cosmopharmal Industry</text>
  <rect x="64" y="${labelY - 26}" width="40" height="3" fill="${C.sand}"/>
  <text x="64" y="${labelY}" font-family="DejaVu Sans" font-weight="bold" font-size="20" letter-spacing="2" fill="${C.sand}">${escapeXml(card.label.toUpperCase())}</text>
  <text font-family="DejaVu Serif" font-weight="bold" font-size="${size}"${italic} fill="${C.white}">${titleTspans}</text>
  <text x="64" y="${H - 84}" font-family="DejaVu Sans" font-weight="bold" font-size="21" fill="${C.white}">${escapeXml(`WhatsApp ${CONTACT.phoneDisplay}`)}</text>
  <text x="64" y="${H - 52}" font-family="DejaVu Sans" font-size="20" fill="${C.mist}">cosmopharmalindustry.com</text>
</svg>`);
}

async function main() {
  fs.mkdirSync(OUT_DIR, { recursive: true });
  const logo = await sharp(path.join(ROOT, 'src/app/icon.png'))
    .resize(60, 60)
    .composite([{ input: Buffer.from('<svg><rect x="0" y="0" width="60" height="60" rx="12" ry="12"/></svg>'), blend: 'dest-in' }])
    .png()
    .toBuffer();

  const manifest: Record<string, string> = {};
  for (const card of cards) {
    const photoPath = path.join(ROOT, 'public/images', card.photo);
    if (!fs.existsSync(photoPath)) throw new Error(`Photo introuvable : ${photoPath}`);
    const out = path.join(OUT_DIR, `${card.file}.jpg`);
    const photo = await sharp(photoPath)
      .resize(W - PANEL, H, { fit: 'cover', position: 'attention' })
      .toBuffer();
    await sharp({ create: { width: W, height: H, channels: 3, background: C.ocean } })
      .composite([
        { input: photo, left: PANEL, top: 0 },
        { input: overlaySvg(card), left: 0, top: 0 },
        { input: logo, left: 64, top: 52 },
      ])
      .jpeg({ quality: 80, mozjpeg: true })
      .toFile(out);
    manifest[card.key] = `/images/og/${card.file}.jpg`;
    console.log(`✓ ${card.file}.jpg  ${Math.round(fs.statSync(out).size / 1024)} Ko`);
  }
  fs.writeFileSync(MANIFEST, JSON.stringify(manifest, null, 2) + '\n');
  console.log(`${cards.length} images, manifeste : src/lib/og-images.json`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
