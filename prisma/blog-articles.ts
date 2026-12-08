// prisma/blog-articles.ts
// Contenu des articles du blog. Source unique utilisée par prisma/sync-blog.ts.
// Les articles s'adressent aux vendeurs (pêcheurs, transformateurs, exportateurs).

export type BlogArticle = {
  slug: string;
  /** Ancien slug, pour mettre à jour l'article existant au lieu d'en créer un nouveau */
  previousSlug?: string;
  title: string;
  excerpt: string;
  metaTitle: string;
  metaDesc: string;
  keywords: string;
  featuredImage: string;
  publishedAt: string; // ISO
  author: string;
  content: string;
};

const AUTHOR = 'Équipe achats Cosmopharmal Industry';

const CTA = `
<blockquote><strong>Vous avez un lot à vendre ?</strong> Décrivez-le dans notre <a href="/site/soumissions">formulaire</a> ou écrivez-nous sur WhatsApp au +33 7 48 22 37 58 : vous recevez une réponse chiffrée sous 48 h.</blockquote>`;

export const BLOG_ARTICLES: BlogArticle[] = [
  // ---------------------------------------------------------------- 1
  {
    slug: 'prix-concombre-de-mer-au-kilo',
    title: 'Prix du concombre de mer au kilo : ce qui fait vraiment le prix',
    excerpt:
      "Pourquoi un kilo de concombre de mer séché vaut quelques dollars chez l'un et plus de cent chez l'autre ? Espèce, calibre, séchage, documents : les facteurs qui fixent le prix et comment vendre au meilleur prix.",
    metaTitle: 'Prix du concombre de mer au kilo : les facteurs clés',
    metaDesc:
      "Combien vaut un kilo de concombre de mer séché ? Espèce, calibre, qualité de séchage, documents : ce qui fait le prix de la bêche-de-mer et comment le maximiser.",
    keywords: 'prix concombre de mer, prix concombre de mer au kilo, prix bêche-de-mer, prix holothurie séchée, prix trepang',
    featuredImage: '/images/about/sea-cucumber-market.webp',
    publishedAt: '2026-12-08T09:00:00.000Z',
    author: AUTHOR,
    content: `
<p>« Combien vaut mon concombre de mer ? » C'est la première question que nous posent les pêcheurs et les exportateurs. La réponse honnête : il n'existe pas <em>un</em> prix du concombre de mer, mais des prix. Selon l'espèce et la qualité, un kilo de bêche-de-mer séchée peut valoir quelques dollars… ou plus de cent. Voici ce qui fait réellement la différence.</p>

<h2>1. L'espèce : le premier facteur de prix</h2>
<p>Sur les marchés asiatiques (Hong Kong, Chine continentale, Singapour), chaque espèce a sa réputation et sa cote. On distingue en général trois niveaux :</p>
<ul>
<li><strong>Valeur élevée</strong> : les « teatfish » (<em>Holothuria nobilis</em>, <em>H. whitmaei</em>, <em>H. fuscogilva</em>), le sandfish (<em>Holothuria scabra</em>), le golden sandfish (<em>H. lessonii</em>), le prickly redfish (<em>Thelenota ananas</em>) et l'<em>Apostichopus japonicus</em>.</li>
<li><strong>Valeur moyenne</strong> : le curryfish (<em>Stichopus herrmanni</em>), les stonefish (<em>Actinopyga</em> spp.).</li>
<li><strong>Valeur plus faible</strong> : le pinkfish (<em>Holothuria edulis</em>), les <em>Bohadschia</em>, et de nombreuses petites espèces.</li>
</ul>
<p>Retrouvez les espèces que nous achetons et nos prix indicatifs sur notre page <a href="/site/produits">espèces achetées</a>, et le détail de chaque espèce dans notre <a href="/site/blog/especes-concombres-de-mer-commerciales">guide des espèces commerciales</a>.</p>

<h2>2. Frais ou séché : on parle toujours du produit sec</h2>
<p>Le commerce international porte presque toujours sur le produit transformé et séché, appelé bêche-de-mer ou trepang. Le séchage fait perdre la grande majorité du poids frais. Un prix « au kilo » se comprend donc presque toujours au kilo de produit sec. Comparer un prix au frais avec un prix au sec n'a pas de sens.</p>

<h2>3. Le calibre : nombre de pièces au kilo</h2>
<p>À espèce égale, les grandes pièces valent nettement plus que les petites. Les acheteurs raisonnent en <strong>nombre de pièces par kilo</strong> : moins il y a de pièces au kilo, plus le prix unitaire monte. Un lot trié par calibre homogène se vend toujours mieux qu'un lot mélangé. Beaucoup de pays imposent aussi des tailles minimales : les individus trop petits sont souvent interdits à la vente.</p>

<h2>4. La qualité de transformation</h2>
<p>C'est le facteur sur lequel le vendeur a le plus de prise. Une bonne bêche-de-mer est :</p>
<ul>
<li><strong>bien sèche</strong>, dure, sans humidité résiduelle (sinon elle moisit pendant le transport) ;</li>
<li><strong>entière et bien formée</strong>, sans éclatement ni déformation due à une cuisson trop forte ;</li>
<li><strong>propre</strong> : pas de sable dans le corps, pas d'excès de sel ajouté pour gonfler le poids ;</li>
<li><strong>sans odeur</strong> de pourriture ni de fumée excessive.</li>
</ul>
<p>Un même lot peut perdre une grande partie de sa valeur à cause d'un séchage bâclé. Notre article <a href="/site/blog/comment-secher-concombre-de-mer">comment sécher le concombre de mer</a> détaille les bonnes pratiques.</p>

<h2>5. Le volume, la régularité et les documents</h2>
<p>Un lot important et régulier facilite l'export et améliore le prix. Les documents comptent tout autant : sans preuve d'origine légale, sans certificat sanitaire ou, pour les espèces concernées, sans permis CITES, un lot ne peut tout simplement pas être exporté. Voir notre guide <a href="/site/blog/reglementation-export-concombres-de-mer-cites">exporter des concombres de mer : CITES et documents</a>.</p>

<h2>Un repère récent : le prix minimum fixé à Madagascar</h2>
<p>Certains États fixent un prix plancher à l'exportation. À Madagascar, la réglementation publiée en février 2026 a relevé le prix minimum à l'exportation du trépang de 2,5 à 25 dollars le kilo, d'après la presse malgache (Midi Madagasikara, 13 février 2026). Cette même presse indique que certains trépangs de qualité peuvent se vendre jusqu'à 90 dollars le kilo. Ce sont des repères pour Madagascar, pas des prix universels. Lire notre article <a href="/site/blog/vendre-concombres-de-mer-madagascar">vendre des concombres de mer à Madagascar</a>.</p>

<h2>Attention aux prix annoncés en ligne</h2>
<p>Sur les sites d'annonces B2B, on trouve des prix allant de quelques dollars à plusieurs milliers de dollars le kilo pour un même produit. Ces annonces ne sont ni vérifiées ni comparables : espèce imprécise, calibre inconnu, devise absente. Le seul prix qui compte est une <strong>offre ferme et écrite</strong>, établie sur la base de votre lot réel (espèce, calibre, photos, échantillon).</p>

<h2>Comment obtenir le meilleur prix pour votre lot</h2>
<ol>
<li>Identifiez précisément l'espèce (nom scientifique si possible).</li>
<li>Triez par calibre et indiquez le nombre de pièces au kilo.</li>
<li>Soignez le séchage et le stockage (au sec, à l'abri de l'humidité).</li>
<li>Envoyez des photos nettes : vue d'ensemble du lot, pièces individuelles, coupe si possible.</li>
<li>Préparez les documents d'export avant de négocier.</li>
<li>Comparez des offres écrites, pas des promesses orales.</li>
</ol>
${CTA}
`,
  },

  // ---------------------------------------------------------------- 2
  {
    slug: 'comment-secher-concombre-de-mer',
    title: 'Comment sécher le concombre de mer : la transformation en bêche-de-mer étape par étape',
    excerpt:
      "Éviscération, cuisson, salage, séchage : les étapes pour transformer l'holothurie fraîche en bêche-de-mer de qualité, et les erreurs qui font chuter le prix.",
    metaTitle: 'Comment sécher le concombre de mer (bêche-de-mer)',
    metaDesc:
      "Les étapes pour transformer le concombre de mer frais en bêche-de-mer séchée de qualité : éviscération, cuisson, salage, séchage, stockage, et les erreurs à éviter.",
    keywords: 'sécher concombre de mer, séchage holothurie, transformation bêche-de-mer, comment préparer concombre de mer, trepang séché',
    featuredImage: '/images/hero/dried-sea-cucumbers.webp',
    publishedAt: '2026-12-08T10:00:00.000Z',
    author: AUTHOR,
    content: `
<p>Sur le marché international, le concombre de mer se vend presque toujours <strong>séché</strong>, sous le nom de bêche-de-mer ou trepang. La qualité de cette transformation décide d'une grande partie du prix : un même lot peut perdre l'essentiel de sa valeur à cause d'une cuisson ratée ou d'un séchage incomplet. Voici les grandes étapes et les erreurs à éviter.</p>

<h2>Les grandes étapes de la transformation</h2>
<p>Les méthodes varient selon l'espèce, mais on retrouve toujours la même logique : <strong>vider, cuire, (saler), sécher</strong>. La référence pratique la plus complète en français est le manuel de la Communauté du Pacifique (CPS) « Transformation des holothuries en bêche-de-mer » de Steven Purcell, disponible gratuitement sur le site de la CPS.</p>

<h3>1. Manipulation après la récolte</h3>
<p>Les holothuries sont fragiles. Évitez de les entasser au soleil et de les laisser longtemps hors de l'eau : elles se dégradent vite. Gardez-les à l'ombre, dans de l'eau de mer propre, et transformez-les le plus tôt possible. Triez-les par espèce dès le départ, car chaque espèce se traite différemment.</p>

<h3>2. Incision et éviscération</h3>
<p>On pratique une petite incision pour retirer les viscères et évacuer l'eau et le sable. La position et la longueur de l'incision dépendent de l'espèce : pour certaines, une incision trop longue ou mal placée déprécie l'aspect du produit fini. Rincez soigneusement : le <strong>sable resté à l'intérieur</strong> est l'un des défauts les plus pénalisés par les acheteurs.</p>

<h3>3. Première cuisson</h3>
<p>Les holothuries sont cuites dans de l'eau (souvent de l'eau de mer) jusqu'à ce que la paroi du corps se raffermisse. Une eau trop bouillante ou une cuisson trop longue fait <strong>éclater ou déformer</strong> les pièces. Remuez régulièrement pour une cuisson homogène.</p>

<h3>4. Salage (selon les espèces)</h3>
<p>Certaines espèces sont mises en sel après la première cuisson, puis recuites. Le sel aide à la conservation et à l'aspect. Les études montrent que le sel solide donne souvent une meilleure couleur que la saumure, qui peut décolorer la surface. Attention : un <strong>excès de sel</strong> laissé pour alourdir le produit est vite repéré et fait baisser le prix.</p>

<h3>5. Seconde cuisson et, parfois, fumage</h3>
<p>Selon l'espèce et les habitudes locales, une seconde cuisson et un fumage léger précèdent le séchage. Le fumage accélère le séchage par temps humide, mais un goût de fumée trop prononcé est un défaut.</p>

<h3>6. Séchage</h3>
<p>Le séchage se fait au soleil, sur claies surélevées, ou en séchoir. Les pièces doivent être retournées régulièrement et rentrées la nuit ou en cas de pluie. Il dure de plusieurs jours à plusieurs semaines selon l'espèce, la taille des pièces et le climat. Une bêche-de-mer bien sèche est <strong>dure, légère et sans zone molle</strong>. Un séchage incomplet est la première cause de moisissure pendant le stockage et le transport.</p>

<h3>7. Tri et stockage</h3>
<p>Une fois sèches, triez les pièces par espèce et par calibre (nombre de pièces au kilo), puis stockez-les dans des sacs ou cartons propres, au sec et à l'abri de l'humidité. Un lot trié et homogène se vend toujours mieux.</p>

<h2>Les erreurs qui font chuter le prix</h2>
<ul>
<li>Attendre trop longtemps entre la récolte et la transformation.</li>
<li>Laisser du sable ou des viscères dans le corps.</li>
<li>Cuisson trop violente : pièces éclatées, déformées, peau abîmée.</li>
<li>Séchage incomplet : moisissures, odeur, perte de poids pendant le transport.</li>
<li>Excès de sel ou ajout de matières pour gonfler le poids.</li>
<li>Mélanger les espèces et les calibres dans un même lot.</li>
</ul>

<h2>Ce que nous vérifions à l'achat</h2>
<p>À réception d'une offre, nous examinons l'espèce, le calibre, le degré de séchage, la propreté, la forme des pièces et l'odeur. Des photos nettes et, si possible, un échantillon permettent de vous faire une offre précise. Pour comprendre comment ces critères se traduisent en prix, lisez <a href="/site/blog/prix-concombre-de-mer-au-kilo">prix du concombre de mer au kilo</a>.</p>
${CTA}
`,
  },

  // ---------------------------------------------------------------- 3
  {
    slug: 'vendre-concombres-de-mer-madagascar',
    title: 'Vendre des concombres de mer à Madagascar en 2026 : nouvelles règles et prix minimum',
    excerpt:
      "Nouvel arrêté, prix minimum à l'exportation porté à 25 dollars le kilo, tailles minimales, fermeture annuelle : ce qui change en 2026 pour les pêcheurs, collecteurs et exportateurs de trépang à Madagascar.",
    metaTitle: 'Vendre des concombres de mer à Madagascar en 2026',
    metaDesc:
      "Trépang à Madagascar : nouvel arrêté de février 2026, prix minimum export de 25 $/kg, tailles minimales, fermeture du 1er janvier au 31 mars. Ce qui change pour les vendeurs.",
    keywords: 'concombre de mer Madagascar, trépang Madagascar, holothurie Madagascar, prix trépang Madagascar, vendre concombre de mer Madagascar',
    featuredImage: '/images/blog/madagascar.webp',
    publishedAt: '2026-12-08T11:00:00.000Z',
    author: AUTHOR,
    content: `
<p>Madagascar est l'un des grands pays producteurs de trépang (concombre de mer séché) de l'océan Indien. Après deux années de suspension dans plusieurs régions, le cadre de la filière a été entièrement revu début 2026. Voici ce qu'il faut savoir si vous pêchez, collectez ou exportez des holothuries à Madagascar.</p>
<p><em>Cet article résume les informations publiées par la presse malgache en février 2026. Vérifiez toujours les règles en vigueur auprès du ministère de la Pêche et de l'Économie bleue (MPEB) avant toute opération.</em></p>

<h2>Un nouvel arrêté qui remplace un texte de 1975</h2>
<p>Un arrêté du 2 février 2026 réglemente désormais l'exploitation des holothuries sauvages sur tout le territoire : pêche, collecte, commercialisation, stockage, transformation et exportation, pour les produits frais, semi-séchés ou séchés. Selon Midi Madagasikara (13 février 2026), il remplace une réglementation qui datait de 1975.</p>

<h2>Prix minimum à l'exportation : 25 dollars le kilo</h2>
<p>Le changement le plus visible concerne le prix : le prix minimum à l'exportation du trépang passe de 2,5 à 25 dollars le kilo. L'Express de Madagascar (14 février 2026) évoque une moyenne de 23 dollars le kilo selon les espèces, et Midi Madagasikara indique que certains trépangs de qualité peuvent atteindre 90 dollars le kilo. Ce plancher doit tirer vers le haut les prix payés aux collecteurs et aux pêcheurs.</p>

<h2>Tailles minimales et espèces autorisées</h2>
<p>L'arrêté fixe des tailles minimales par espèce : de 11 à 35 cm pour les holothuries fraîches et de 8 à 15 cm pour le produit séché, selon la presse. La liste des espèces exploitables a été élargie. Les individus sous la taille minimale ne peuvent pas être commercialisés, sauf autorisation spéciale pour les stocks existants.</p>

<h2>Fermeture annuelle du 1er janvier au 31 mars</h2>
<p>Une période de fermeture de la pêche est instaurée chaque année du <strong>1er janvier au 31 mars</strong>. D'après la presse, elle s'applique à partir de l'année suivant la publication de l'arrêté, la campagne 2026 ayant été ouverte avec une mesure dérogatoire.</p>

<h2>Reprise dans le nord et le nord-ouest</h2>
<p>La pêche et la collecte avaient été suspendues en février 2024 dans les régions Boeny, Diana, Sofia et Sava, à la suite de cas de pêche illicite et de mauvaise gestion. La réforme prévoit leur reprise progressive, ainsi que l'exportation des stocks 2023-2024 pour les espèces non inscrites à la CITES, dans un cadre contrôlé. Un inventaire des stocks existants est organisé et les nouveaux quotas de collecte doivent être attribués par appel d'offres.</p>

<h2>Les espèces CITES restent soumises à permis</h2>
<p>Certaines espèces très recherchées, comme les teatfish (<em>Holothuria nobilis</em>, <em>H. whitmaei</em>, <em>H. fuscogilva</em>) et les <em>Thelenota</em> (dont <em>Thelenota ananas</em>), sont inscrites à l'annexe II de la CITES. Leur exportation exige un permis CITES délivré par l'organe de gestion malgache. Détails dans notre guide <a href="/site/blog/reglementation-export-concombres-de-mer-cites">exporter des concombres de mer : CITES et documents</a>.</p>

<h2>Comment bien vendre votre trépang malgache</h2>
<ul>
<li>Travaillez avec des collecteurs et exportateurs agréés, et conservez les preuves d'origine légale.</li>
<li>Respectez les tailles minimales : les petites pièces non conformes peuvent bloquer tout un lot.</li>
<li>Soignez le séchage et triez par espèce et par calibre (voir <a href="/site/blog/comment-secher-concombre-de-mer">comment sécher le concombre de mer</a>).</li>
<li>Demandez des offres écrites, en dollars ou en euros, au kilo et par calibre.</li>
</ul>
<p>Nous achetons des concombres de mer d'origine malgache auprès des exportateurs en règle. Consultez les <a href="/site/produits">espèces que nous achetons</a>.</p>
${CTA}
`,
  },

  // ---------------------------------------------------------------- 4 (réécrit)
  {
    slug: 'especes-concombres-de-mer-commerciales',
    previousSlug: 'guide-concombres-mer-industrie-pharmaceutique',
    title: 'Les espèces de concombres de mer commerciales : identification et valeur',
    excerpt:
      "Sandfish, teatfish, prickly redfish, pinkfish… Les principales espèces de concombres de mer vendues à l'export, comment les reconnaître et ce qu'elles valent.",
    metaTitle: 'Espèces de concombres de mer : guide et valeur',
    metaDesc:
      "Guide des espèces de concombres de mer commerciales : Holothuria scabra, nobilis, edulis, Thelenota ananas, Apostichopus japonicus… Noms, valeur et statut CITES.",
    keywords: 'espèces concombre de mer, holothurie espèces, Holothuria scabra, teatfish, sandfish, Thelenota ananas, identification holothurie',
    featuredImage: '/images/blog/guide-concombres-mer.webp',
    publishedAt: '2025-09-12T11:38:46.712Z',
    author: AUTHOR,
    content: `
<p>On compte plusieurs dizaines d'espèces de concombres de mer (holothuries) exploitées dans le monde, et leur valeur commerciale varie énormément. Bien identifier l'espèce de votre lot est la première étape pour en obtenir un juste prix. Voici les principales espèces rencontrées à l'export.</p>

<h2>Tableau des principales espèces commerciales</h2>
<table>
<thead><tr><th>Nom scientifique</th><th>Nom courant / commercial</th><th>Valeur relative</th><th>CITES</th></tr></thead>
<tbody>
<tr><td><em>Holothuria scabra</em></td><td>Holothurie de sable, sandfish</td><td>Élevée</td><td>Non</td></tr>
<tr><td><em>Holothuria lessonii</em></td><td>Golden sandfish</td><td>Élevée</td><td>Non</td></tr>
<tr><td><em>Holothuria nobilis</em></td><td>Black teatfish (océan Indien)</td><td>Très élevée</td><td>Annexe II</td></tr>
<tr><td><em>Holothuria whitmaei</em></td><td>Black teatfish (Pacifique)</td><td>Très élevée</td><td>Annexe II</td></tr>
<tr><td><em>Holothuria fuscogilva</em></td><td>White teatfish</td><td>Très élevée</td><td>Annexe II</td></tr>
<tr><td><em>Thelenota ananas</em></td><td>Holothurie ananas, prickly redfish</td><td>Élevée</td><td>Annexe II (depuis 2024)</td></tr>
<tr><td><em>Apostichopus japonicus</em></td><td>Concombre de mer japonais</td><td>Élevée</td><td>Non</td></tr>
<tr><td><em>Stichopus herrmanni</em></td><td>Curryfish</td><td>Moyenne</td><td>Non</td></tr>
<tr><td><em>Actinopyga</em> spp.</td><td>Stonefish, surf redfish</td><td>Moyenne</td><td>Non</td></tr>
<tr><td><em>Holothuria edulis</em></td><td>Holothurie comestible, pinkfish</td><td>Faible à moyenne</td><td>Non</td></tr>
<tr><td><em>Bohadschia</em> spp.</td><td>Chalkfish, leopardfish</td><td>Faible à moyenne</td><td>Non</td></tr>
</tbody>
</table>
<p>La « valeur relative » est une indication générale du marché : le prix réel dépend aussi du calibre et de la qualité de transformation (voir <a href="/site/blog/prix-concombre-de-mer-au-kilo">prix du concombre de mer au kilo</a>).</p>

<h2>Les espèces à forte valeur</h2>
<h3>Holothuria scabra (sandfish)</h3>
<p>Espèce des fonds sableux et herbiers peu profonds, l'une des plus recherchées en Asie. Une fois séchée, elle présente des rides transversales caractéristiques. C'est aussi l'espèce la plus élevée en aquaculture. <a href="/site/produits/holothuria-scabra-grade-a">Voir notre fiche Holothuria scabra</a>.</p>
<h3>Les teatfish (Holothuria nobilis, H. whitmaei, H. fuscogilva)</h3>
<p>Reconnaissables aux protubérances latérales (« tétines ») qui leur donnent leur nom anglais. Ce sont parmi les concombres de mer les plus chers. Surexploitées, elles sont inscrites à l'annexe II de la CITES depuis le 28 août 2020 : leur commerce international exige un permis. <a href="/site/produits/holothuria-nobilis-pharma-grade">Voir notre fiche Holothuria nobilis</a>.</p>
<h3>Thelenota ananas (prickly redfish)</h3>
<p>Grande espèce couverte de papilles en étoile, appréciée pour sa taille. Le genre <em>Thelenota</em> est inscrit à l'annexe II de la CITES depuis le 25 mai 2024. <a href="/site/produits/thelenota-ananas-extract-ready">Voir notre fiche Thelenota ananas</a>.</p>
<h3>Apostichopus japonicus</h3>
<p>Espèce des eaux tempérées d'Asie du Nord-Est (Chine, Japon, Corée), largement élevée. Elle porte des papilles coniques bien visibles. <a href="/site/produits/stichopus-japonicus-bio">Voir notre fiche Apostichopus japonicus</a>.</p>

<h2>Les espèces de valeur moyenne ou plus faible</h2>
<p>Le pinkfish (<em>Holothuria edulis</em>), reconnaissable à son dos sombre et sa face ventrale rosée, les <em>Bohadschia</em> et certaines <em>Actinopyga</em> sont plus abondantes et moins chères. Elles restent intéressantes en volume, à condition d'une transformation soignée. <a href="/site/produits/holothuria-edulis-premium">Voir notre fiche Holothuria edulis</a>.</p>

<h2>Comment identifier l'espèce de votre lot</h2>
<ul>
<li>Photographiez les pièces sur les deux faces, avec un repère de taille.</li>
<li>Notez la zone de pêche et l'habitat (sable, herbier, récif, profondeur).</li>
<li>Utilisez le guide d'identification des concombres de mer publié par la CITES (disponible en français), très utile pour le produit séché.</li>
<li>En cas de doute, envoyez-nous vos photos : nous vous aidons à identifier l'espèce.</li>
</ul>
${CTA}
`,
  },

  // ---------------------------------------------------------------- 5 (réécrit)
  {
    slug: 'choisir-acheteur-concombres-de-mer',
    previousSlug: 'choisir-fournisseur-concombres-mer-criteres-essentiels',
    title: 'Comment choisir un acheteur de concombres de mer fiable : 8 critères',
    excerpt:
      "Offre écrite, conditions de paiement, contrôle qualité, connaissance de la CITES… Les critères pour vendre vos concombres de mer en toute sécurité et repérer les arnaques.",
    metaTitle: 'Choisir un acheteur de concombres de mer fiable',
    metaDesc:
      "Vendre ses concombres de mer en sécurité : 8 critères pour choisir un acheteur fiable et les signaux d'alerte des arnaques courantes dans le commerce de la bêche-de-mer.",
    keywords: 'acheteur concombre de mer, acheteur holothurie, vendre concombre de mer, acheteur bêche-de-mer, arnaque concombre de mer',
    featuredImage: '/images/blog/choisir-fournisseur.webp',
    publishedAt: '2025-09-12T11:38:46.713Z',
    author: AUTHOR,
    content: `
<p>Le concombre de mer séché est un produit de grande valeur, et son commerce attire aussi des intermédiaires peu fiables. Pour un pêcheur, un collecteur ou un exportateur, bien choisir son acheteur compte autant que bien transformer son lot. Voici les critères que nous recommandons, y compris pour nous évaluer.</p>

<h2>1. Une offre ferme et écrite</h2>
<p>Un acheteur sérieux formule une offre écrite : espèce, calibre, prix au kilo, quantité, conditions de paiement et de livraison. Méfiez-vous des prix annoncés oralement ou « sous réserve » sans aucun détail.</p>

<h2>2. Un prix justifié par la qualité</h2>
<p>Le prix doit dépendre de critères clairs : espèce, nombre de pièces au kilo, degré de séchage, propreté. Un prix très au-dessus du marché, proposé sans avoir vu le lot, est un signal d'alerte. Pour connaître les facteurs de prix, lisez <a href="/site/blog/prix-concombre-de-mer-au-kilo">prix du concombre de mer au kilo</a>.</p>

<h2>3. Des conditions de paiement claires, fixées avant l'expédition</h2>
<p>Le mode et le calendrier de paiement (acompte, paiement à réception, lettre de crédit, etc.) doivent être écrits et acceptés par les deux parties <strong>avant</strong> que la marchandise ne parte. Ne vous engagez jamais sur des conditions floues.</p>

<h2>4. Un contrôle qualité transparent</h2>
<p>Demandez comment le lot sera contrôlé à réception et selon quels critères. Un acheteur fiable vous explique ses critères de qualité à l'avance et ne découvre pas de « défauts » imprévus après livraison pour renégocier le prix.</p>

<h2>5. La maîtrise de la réglementation</h2>
<p>Votre acheteur doit connaître les règles d'export de votre pays et la CITES : quelles espèces exigent un permis, quels documents sont nécessaires. Un acheteur qui vous propose d'exporter sans les documents requis vous expose à une saisie et à des sanctions. Voir <a href="/site/blog/reglementation-export-concombres-de-mer-cites">exporter des concombres de mer : CITES et documents</a>.</p>

<h2>6. Des coordonnées vérifiables</h2>
<p>Nom d'entreprise, téléphone, e-mail, site web : tout doit être cohérent et joignable. Un interlocuteur qui ne communique que par un compte anonyme et change souvent de numéro doit vous alerter.</p>

<h2>7. Une communication rapide et précise</h2>
<p>Un professionnel répond vite, pose les bonnes questions (espèce, calibre, photos, documents, lieu d'enlèvement) et vous donne un délai clair pour son offre.</p>

<h2>8. Une logistique organisée</h2>
<p>Qui organise l'enlèvement, le transport et le dédouanement ? À quel moment le transfert de propriété a-t-il lieu ? Ces points doivent être réglés par écrit.</p>

<h2>Les signaux d'alerte des arnaques</h2>
<ul>
<li>On vous demande de <strong>payer des frais</strong> (dossier, certificat, transport) avant toute vente.</li>
<li>Le prix proposé est très supérieur au marché, sans avoir vu de photos ni d'échantillon.</li>
<li>On vous presse de conclure dans la journée.</li>
<li>L'acheteur refuse de mettre les conditions par écrit.</li>
<li>On vous propose d'éviter les contrôles ou les permis.</li>
</ul>

<h2>Comment nous travaillons</h2>
<p>Nous évaluons chaque lot sous 48 h et envoyons une offre ferme avec un prix au kilo et des conditions de paiement écrites, fixées avant l'expédition. Le lot est contrôlé à réception selon les critères convenus. Consultez les <a href="/site/produits">espèces que nous achetons</a>.</p>
${CTA}
`,
  },

  // ---------------------------------------------------------------- 6 (réécrit)
  {
    slug: 'reglementation-export-concombres-de-mer-cites',
    previousSlug: 'reglementation-europeenne-concombres-mer-pharmaceutiques-2024',
    title: 'Exporter des concombres de mer : CITES, permis et documents nécessaires',
    excerpt:
      "Quelles espèces de concombres de mer sont protégées par la CITES ? Quels documents faut-il pour exporter de la bêche-de-mer ? Le guide pratique pour les vendeurs et exportateurs.",
    metaTitle: 'Exporter des concombres de mer : CITES et documents',
    metaDesc:
      "Teatfish et Thelenota inscrits à l'annexe II de la CITES, permis d'exportation, certificat sanitaire et d'origine : les documents pour exporter des concombres de mer.",
    keywords: 'CITES concombre de mer, export concombre de mer, permis CITES holothurie, réglementation concombre de mer, exporter bêche-de-mer',
    featuredImage: '/images/blog/reglementation.webp',
    publishedAt: '2025-09-05T11:38:46.713Z',
    author: AUTHOR,
    content: `
<p>Le commerce international du concombre de mer est de plus en plus encadré, pour lutter contre la surpêche de certaines espèces. Un lot sans les bons documents peut être bloqué ou saisi à la frontière. Voici les règles essentielles à connaître avant de vendre à l'export.</p>
<p><em>Les règles changent régulièrement : vérifiez toujours auprès de l'autorité compétente de votre pays (ministère de la Pêche, organe de gestion CITES) avant toute expédition.</em></p>

<h2>La CITES : quelles espèces sont concernées ?</h2>
<p>La CITES (Convention sur le commerce international des espèces de faune et de flore sauvages menacées d'extinction) encadre le commerce de certaines espèces. Plusieurs concombres de mer sont inscrits à son <strong>annexe II</strong>, ce qui signifie que leur commerce international est autorisé mais contrôlé par permis :</p>
<ul>
<li><strong>Les teatfish</strong> : <em>Holothuria nobilis</em>, <em>Holothuria whitmaei</em> et <em>Holothuria fuscogilva</em>, inscrites en 2019 (CoP18), avec effet depuis le <strong>28 août 2020</strong>.</li>
<li><strong>Le genre Thelenota</strong> : <em>Thelenota ananas</em>, <em>T. anax</em> et <em>T. rubralineata</em>, inscrites en 2022 (CoP19), avec effet depuis le <strong>25 mai 2024</strong>.</li>
</ul>
<p>Les autres espèces commerciales, comme <em>Holothuria scabra</em> ou <em>H. edulis</em>, ne sont pas inscrites à la CITES. Elles restent soumises aux règles nationales de chaque pays (licences, quotas, tailles minimales, saisons de fermeture).</p>

<h2>Le permis d'exportation CITES</h2>
<p>Pour exporter une espèce inscrite à l'annexe II, il faut un <strong>permis d'exportation CITES</strong> délivré par l'organe de gestion CITES du pays d'origine. Ce permis n'est accordé que si l'autorité scientifique du pays estime que l'exportation ne nuit pas à la survie de l'espèce (avis de commerce non préjudiciable) et si les spécimens ont été obtenus légalement. Certains pays fixent des quotas d'exportation, voire suspendent le commerce de ces espèces.</p>

<h2>Les documents généralement demandés</h2>
<ul>
<li><strong>Autorisation ou agrément d'exportateur</strong> délivré par l'administration des pêches de votre pays.</li>
<li><strong>Permis CITES</strong> pour les espèces inscrites à l'annexe II.</li>
<li><strong>Certificat d'origine</strong>.</li>
<li><strong>Certificat sanitaire</strong> délivré par l'autorité sanitaire compétente.</li>
<li><strong>Facture commerciale</strong> et <strong>liste de colisage</strong> (espèces, poids, nombre de colis).</li>
<li>Selon la destination : documents de transport et déclarations douanières.</li>
</ul>
<p>Pour l'Union européenne, les produits de la pêche doivent en outre provenir d'un pays et d'un établissement agréés pour l'export vers l'UE, et être accompagnés d'un certificat sanitaire officiel.</p>

<h2>Les règles nationales : licences, tailles minimales, saisons</h2>
<p>De nombreux pays producteurs encadrent strictement la filière : licences de pêche et de collecte, quotas, tailles minimales, saisons de fermeture, voire interdictions temporaires. Madagascar, par exemple, a revu entièrement sa réglementation en février 2026 (prix minimum à l'exportation, tailles minimales, fermeture annuelle) : lire <a href="/site/blog/vendre-concombres-de-mer-madagascar">vendre des concombres de mer à Madagascar en 2026</a>.</p>

<h2>Bien identifier l'espèce, une obligation</h2>
<p>Les contrôles portent sur l'espèce déclarée. Une confusion entre une espèce CITES et une espèce non CITES peut entraîner la saisie de tout le lot. Le guide d'identification des concombres de mer publié par la CITES aide à reconnaître les espèces, y compris sous forme séchée. Voir aussi notre <a href="/site/blog/especes-concombres-de-mer-commerciales">guide des espèces commerciales</a>.</p>

<h2>Notre approche</h2>
<p>Nous n'achetons que des lots accompagnés des documents requis. Si vous ne savez pas quels documents s'appliquent à votre lot, contactez-nous avant d'expédier : nous vous indiquons ce qu'il faut préparer.</p>
${CTA}
`,
  },
];
