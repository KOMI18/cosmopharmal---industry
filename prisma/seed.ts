// prisma/seed.ts
import { PrismaClient, SubmissionStatus } from '../src/generated/prisma/client';
import  bcrypt from "bcrypt";
import { BLOG_ARTICLES } from './blog-articles';
const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Début du seeding...');

  // Nettoyer les données existantes
  await prisma.productCategory.deleteMany({});
  await prisma.submission.deleteMany({});
  await prisma.blogPost.deleteMany({});
  await prisma.product.deleteMany({});
  await prisma.category.deleteMany({});
  await prisma.admin.deleteMany({});
  // 1. Créer les catégories
  console.log('📂 Création des catégories...');
  const categories = await Promise.all([
    prisma.category.create({
      data: {
        name: 'Holothurie Séchée',
        slug: 'holothurie-sechee',
        description: 'Concombres de mer séchés de qualité pharmaceutique',
        metaTitle: 'Holothurie Séchée - Qualité Pharmaceutique',
        metaDesc: 'Fournisseurs d\'holothurie séchée pour l\'industrie pharmaceutique. Qualité premium garantie.'
      }
    }),
    prisma.category.create({
      data: {
        name: 'Bêche-de-mer Premium',
        slug: 'beche-de-mer-premium',
        description: 'Bêche-de-mer de grade premium pour applications médicales',
        metaTitle: 'Bêche-de-mer Premium - Grade Médical',
        metaDesc: 'Approvisionnement en bêche-de-mer premium pour laboratoires pharmaceutiques.'
      }
    }),
    prisma.category.create({
      data: {
        name: 'Concombre Pacifique',
        slug: 'concombre-pacifique',
        description: 'Concombres de mer du Pacifique, origine contrôlée',
        metaTitle: 'Concombre de Mer Pacifique - Origine Contrôlée',
        metaDesc: 'Concombres de mer du Pacifique, traçabilité garantie pour l\'industrie pharmaceutique.'
      }
    })
  ]);

  console.log(`✅ ${categories.length} catégories créées`);

  // 2. Créer les produits
  console.log('📦 Création des produits...');
  const products = await Promise.all([
    prisma.product.create({
      data: {
        name: 'Holothuria Scabra Grade A',
        slug: 'holothuria-scabra-grade-a',
        description: `
          <p>L'Holothuria Scabra de grade A représente le standard de qualité le plus élevé pour l'industrie pharmaceutique. Cette espèce de concombre de mer, également connue sous le nom de "Sandfish", est particulièrement recherchée pour ses propriétés thérapeutiques exceptionnelles.</p>
          
          <h3>Propriétés Pharmaceutiques</h3>
          <p>Rich en saponines triterpéniques, cette espèce présente des propriétés anti-inflammatoires, anticoagulantes et immunomodulatrices remarquables. Les composés bioactifs présents incluent notamment les holothurines A et B, essentielles pour les applications pharmaceutiques modernes.</p>
          
          <h3>Traitement et Préparation</h3>
          <p>Nos specimens sont traités selon les protocoles pharmaceutiques les plus stricts, avec séchage contrôlé à basse température pour préserver l'intégrité des principes actifs. Le processus de déshydratation respecte les normes GMP (Good Manufacturing Practices).</p>
          
          <h3>Applications Thérapeutiques</h3>
          <ul>
            <li>Développement de médicaments anti-cancer</li>
            <li>Traitements anti-inflammatoires</li>
            <li>Suppléments nutritionnels haut de gamme</li>
            <li>Recherche en immunologie</li>
          </ul>
        `,
        shortDesc: 'Holothuria Scabra de grade pharmaceutique A, riche en saponines triterpéniques pour applications médicales avancées.',
        specs: `
Espèce: Holothuria scabra
Grade: A (Pharmaceutique)
Taux d'humidité: < 12%
Saponines: > 15%
Taille: 8-12 cm
Origine: Océan Indien
Certification: GMP, ISO 22000
Conditionnement: Sachets sous vide 1kg
Conservation: Lieu sec, température < 25°C
Durée de conservation: 24 mois
        `,
        metaTitle: 'Holothuria Scabra Grade A - Concombre de Mer Pharmaceutique',
        metaDesc: 'Achat Holothuria Scabra grade A pour industrie pharmaceutique. Qualité premium, certification GMP, livraison rapide.',
        keywords: 'holothuria scabra, concombre mer grade A, sandfish pharmaceutique, saponines triterpéniques',
        image: '/images/species/holothuria-scabra.webp',
        minQuantity: 50,
        maxQuantity: 1000,
        priceRange: '850-1200 EUR/kg',
        quality: 'Grade A Pharmaceutique',
        origin: 'Océan Indien',
        isActive: true,
        featured: true
      }
    }),
    prisma.product.create({
      data: {
        name: 'Holothuria Edulis Premium',
        slug: 'holothuria-edulis-premium',
        description: `
          <p>L'Holothuria Edulis Premium est une espèce de concombre de mer hautement valorisée dans l'industrie pharmaceutique pour sa concentration exceptionnelle en peptides bioactifs et en chondroïtine sulfate naturelle.</p>
          
          <h3>Composition Bioactive</h3>
          <p>Cette espèce se distingue par sa teneur élevée en glycosaminoglycanes, particulièrement en chondroïtine sulfate et en acide hyaluronique naturels. Ces composés sont essentiels pour le développement de traitements arthritiques et de thérapies régénératives.</p>
          
          <h3>Processus de Récolte Durable</h3>
          <p>Récoltée selon des méthodes durables dans les eaux cristallines du Pacifique Sud, notre Holothuria Edulis bénéficie d'une traçabilité complète depuis la zone de pêche jusqu'au laboratoire. Chaque lot est accompagné d'un certificat d'origine et d'analyses complètes.</p>
        `,
        shortDesc: 'Holothuria Edulis premium, source naturelle de chondroïtine sulfate pour applications thérapeutiques.',
        specs: `
Espèce: Holothuria edulis
Grade: Premium
Chondroïtine sulfate: > 8%
Protéines: > 45%
Taille: 10-15 cm
Origine: Pacifique Sud
Récolte: Durable et traçable
Séchage: Naturel contrôlé
Analyses: Métaux lourds, microbiologie
Conformité: Pharmacopée Européenne
        `,
        metaTitle: 'Holothuria Edulis Premium - Source Chondroïtine Naturelle',
        metaDesc: 'Holothuria Edulis premium pour extraction chondroïtine sulfate. Qualité pharmaceutique, récolte durable.',
        keywords: 'holothuria edulis, chondroïtine sulfate naturelle, concombre mer premium, thérapies régénératives',
        image: '/images/species/holothuria-edulis.webp',
        minQuantity: 25,
        maxQuantity: 500,
        priceRange: '1200-1800 EUR/kg',
        quality: 'Premium',
        origin: 'Pacifique Sud',
        isActive: true,
        featured: true
      }
    }),
    prisma.product.create({
      data: {
        name: 'Stichopus Japonicus Bio',
        slug: 'stichopus-japonicus-bio',
        description: `
          <p>Le Stichopus Japonicus certifié biologique représente l'excellence dans le domaine des concombres de mer thérapeutiques. Cette espèce, traditionnellement utilisée en médecine asiatique, trouve aujourd'hui sa place dans la pharmacologie moderne.</p>
          
          <h3>Certification Biologique</h3>
          <p>Notre Stichopus Japonicus bénéficie de la certification biologique européenne, garantissant l'absence de contaminants chimiques et le respect de l'environnement marin. Les zones de récolte sont strictement contrôlées et préservées.</p>
          
          <h3>Propriétés Thérapeutiques Uniques</h3>
          <p>Exceptionnellement riche en céramides et en gangliosides, cette espèce présente des propriétés neuroprotectrices et anti-âge remarquables. Les études cliniques montrent une efficacité particulière dans le traitement des troubles cognitifs légers.</p>
        `,
        shortDesc: 'Stichopus Japonicus certifié bio, riche en céramides pour applications neuroprotectrices.',
        specs: `
Espèce: Stichopus japonicus
Certification: Bio EU
Céramides: > 12%
Gangliosides: > 6%
Taille: 15-20 cm
Origine: Mer du Japon
Traitement: 100% naturel
Contrôles: Pesticides, métaux lourds
Conditionnement: Emballage biodégradable
Traçabilité: Blockchain
        `,
        metaTitle: 'Stichopus Japonicus Bio - Concombre Mer Neuroprotecteur',
        metaDesc: 'Stichopus Japonicus certifié bio, source céramides naturelles. Applications neuroprotectrices, qualité pharmaceutique.',
        keywords: 'stichopus japonicus bio, céramides naturelles, neuroprotection, concombre mer bio',
        image: '/images/species/apostichopus-japonicus.webp',
        minQuantity: 10,
        maxQuantity: 200,
        priceRange: '2500-3500 EUR/kg',
        quality: 'Bio Certifié',
        origin: 'Mer du Japon',
        isActive: true,
        featured: false
      }
    }),
    prisma.product.create({
      data: {
        name: 'Thelenota Ananas Extract Ready',
        slug: 'thelenota-ananas-extract-ready',
        description: `
          <p>Le Thelenota Ananas "Extract Ready" est spécialement préparé pour l'extraction industrielle de composés bioactifs. Cette espèce géante de concombre de mer offre un rendement exceptionnel en substances d'intérêt pharmaceutique.</p>
          
          <h3>Préparation Spécialisée</h3>
          <p>Nos specimens subissent un processus de préparation unique optimisant l'extraction des principes actifs. Le traitement enzymatique contrôlé augmente la biodisponibilité des saponines et facilite les processus d'extraction industrielle.</p>
        `,
        shortDesc: 'Thelenota Ananas préparé pour extraction industrielle, rendement optimisé en composés bioactifs.',
        specs: `
Espèce: Thelenota ananas
Format: Extract Ready
Rendement d'extraction: > 85%
Saponines totales: > 20%
Préparation: Traitement enzymatique
Granulométrie: 2-5mm
Origine: Indonésie
Stockage: -18°C
Durée de conservation: 36 mois
Applications: Extraction industrielle
        `,
        metaTitle: 'Thelenota Ananas Extract Ready - Extraction Industrielle',
        metaDesc: 'Thelenota Ananas préparé pour extraction. Rendement optimisé, format industriel, qualité constante.',
        keywords: 'thelenota ananas, extraction industrielle, saponines, concombre mer extract ready',
        image: '/images/species/thelenota-ananas.webp',
        minQuantity: 100,
        maxQuantity: 5000,
        priceRange: '450-650 EUR/kg',
        quality: 'Extract Ready',
        origin: 'Indonésie',
        isActive: true,
        featured: false
      }
    }),
    prisma.product.create({
      data: {
        name: 'Holothuria Nobilis Pharma Grade',
        slug: 'holothuria-nobilis-pharma-grade',
        description: `
          <p>L'Holothuria Nobilis Pharma Grade est le fruit d'une sélection rigoureuse et d'un processus de traitement pharmaceutique avancé. Cette espèce rare offre une concentration unique en triterpénoïdes bioactifs.</p>
          
          <h3>Rareté et Excellence</h3>
          <p>Espèce rare et protégée, notre Holothuria Nobilis provient exclusivement d'élevages durables certifiés. Chaque specimen est individuellement contrôlé pour garantir la qualité pharmaceutique exceptionnelle.</p>
        `,
        shortDesc: 'Holothuria Nobilis grade pharmaceutique, espèce rare riche en triterpénoïdes bioactifs.',
        specs: `
Espèce: Holothuria nobilis
Grade: Pharmaceutique
Rareté: Espèce protégée
Triterpénoïdes: > 18%
Source: Élevage durable
Contrôle: Individuel
Traçabilité: Complète
Certification: Pharma EU
Applications: Recherche avancée
Disponibilité: Limitée
        `,
        metaTitle: 'Holothuria Nobilis Pharma Grade - Espèce Rare Premium',
        metaDesc: 'Holothuria Nobilis grade pharmaceutique, espèce rare pour recherche avancée. Qualité exceptionnelle.',
        keywords: 'holothuria nobilis, espèce rare, triterpénoïdes, pharma grade, recherche pharmaceutique',
        image: '/images/species/holothuria-nobilis.webp',
        minQuantity: 5,
        maxQuantity: 50,
        priceRange: '5000-8000 EUR/kg',
        quality: 'Pharma Grade',
        origin: 'Élevage Certifié',
        isActive: true,
        featured: false
      }
    })
  ]);

  console.log(`✅ ${products.length} produits créés`);

  // 3. Associer produits et catégories
  console.log('🔗 Association produits-catégories...');
  const productCategoryLinks = await Promise.all([
    // Holothuria Scabra -> Holothurie Séchée + Concombre Pacifique
    prisma.productCategory.create({
      data: {
        productId: products[0].id,
        categoryId: categories[0].id
      }
    }),
    prisma.productCategory.create({
      data: {
        productId: products[0].id,
        categoryId: categories[2].id
      }
    }),
    // Holothuria Edulis -> Bêche-de-mer Premium + Concombre Pacifique
    prisma.productCategory.create({
      data: {
        productId: products[1].id,
        categoryId: categories[1].id
      }
    }),
    prisma.productCategory.create({
      data: {
        productId: products[1].id,
        categoryId: categories[2].id
      }
    }),
    // Stichopus Japonicus -> Bêche-de-mer Premium
    prisma.productCategory.create({
      data: {
        productId: products[2].id,
        categoryId: categories[1].id
      }
    }),
    // Thelenota Ananas -> Holothurie Séchée
    prisma.productCategory.create({
      data: {
        productId: products[3].id,
        categoryId: categories[0].id
      }
    }),
    // Holothuria Nobilis -> Bêche-de-mer Premium
    prisma.productCategory.create({
      data: {
        productId: products[4].id,
        categoryId: categories[1].id
      }
    })
  ]);

  console.log(`✅ ${productCategoryLinks.length} associations créées`);

  // 4. Créer des soumissions d'exemple
  console.log('📝 Création des soumissions...');
  const submissions = await Promise.all([
    prisma.submission.create({
      data: {
        supplier: 'Pacific Marine Resources Ltd',
        email: 'contact@pacificmarine.com',
        phone: '+61 8 9123 4567',
        company: 'Pacific Marine Resources',
        website: 'https://pacificmarine.com',
        productId: products[0].id,
        quantity: '500kg',
        price: '950 EUR/kg',
        quality: 'Grade A Premium',
        origin: 'Australie - Grande Barrière',
        message: 'Fournisseur certifié avec 15 ans d\'expérience. Traçabilité complète et analyses disponibles.',
        certifications: 'MSC, ISO 22000, HACCP',
        status: 'ACCEPTED'
      }
    }),
    prisma.submission.create({
      data: {
        supplier: 'Indo Ocean Trading',
        email: 'sales@indoocean.co.id',
        phone: '+62 361 123456',
        company: 'Indo Ocean Trading Pte Ltd',
        productId: products[0].id,
        quantity: '1000kg',
        price: '880 EUR/kg',
        quality: 'Grade A Standard',
        origin: 'Indonésie - Sulawesi',
        message: 'Production en grande quantité, livraison mensuelle possible. Certificats de qualité fournis.',
        certifications: 'BRC, ISO 9001',
        status: 'ACCEPTED'
      }
    }),
    prisma.submission.create({
      data: {
        supplier: 'Madagascar Sea Products',
        email: 'export@madaseaproducts.mg',
        phone: '+261 20 12 345 67',
        company: 'Madagascar Sea Products SARL',
        productId: products[1].id,
        quantity: '200kg',
        price: '1450 EUR/kg',
        quality: 'Premium Plus',
        origin: 'Madagascar - Côte Ouest',
        message: 'Spécialiste Holothuria Edulis, récolte artisanale durable. Partenariat à long terme possible.',
        certifications: 'Fair Trade, Organic',
        status: 'ACCEPTED'
      }
    }),
    prisma.submission.create({
      data: {
        supplier: 'Japan Marine Bio Co',
        email: 'intl@japanmarinebio.jp',
        phone: '+81 3 1234 5678',
        company: 'Japan Marine Bio Co Ltd',
        productId: products[2].id,
        quantity: '50kg',
        price: '2800 EUR/kg',
        quality: 'Bio Certifié Premium',
        origin: 'Japon - Mer d\'Okhotsk',
        message: 'Certification bio JAS, contrôle qualité strict, emballage sous vide individuel.',
        certifications: 'JAS Organic, ISO 14001',
        status: 'PENDING'
      }
    })
  ]);

  console.log(`✅ ${submissions.length} soumissions créées`);

  // 5. Créer du contenu blog pour le SEO
  console.log('📚 Création du contenu blog...');
  const blogPosts = await Promise.all(
    BLOG_ARTICLES.map(({ previousSlug: _previousSlug, publishedAt, ...article }) =>
      prisma.blogPost.create({
        data: { ...article, content: article.content.trim(), published: true, publishedAt: new Date(publishedAt) },
      })
    )
  );

  console.log(`✅ ${blogPosts.length} articles de blog créés`);
//   5 creation des admin

  const admins = await Promise.all([
    prisma.admin.create({
      data: {
        name: 'admin1',
        email: 'admin1@cosmopharmal-industry.com',
        password: await bcrypt.hash('admin1', 10),
        role: 'admin'
      }
    }),
    prisma.admin.create({
      data: {
        name: 'admin2',
        email: 'admin2@cosmopharmal-industry.com',
        password: await bcrypt.hash('admin2', 10),
        role: 'admin'
      }
    })
  ]);
  console.log(`✅ ${admins.length} admin  créés`);

  console.log('🎉 Seeding terminé avec succès!');
  
  // Résumé des données créées
  console.log('\n📊 RÉSUMÉ DES DONNÉES CRÉÉES:');
  console.log(`- ${categories.length} catégories`);
  console.log(`- ${products.length} produits`);
  console.log(`- ${productCategoryLinks.length} associations produit-catégorie`);
  console.log(`- ${submissions.length} soumissions`);
  console.log(`- ${blogPosts.length} articles de blog`);
  console.log(`- ${admins.length} admin  créés`);

}

main()
  .catch((e) => {
    console.error('❌ Erreur lors du seeding:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });