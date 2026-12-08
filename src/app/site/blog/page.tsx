// app/site/blog/page.tsx
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { generateSEO, generateBreadcrumbStructuredData, JsonLd, ogImage } from '@/lib/seo';
import prisma from '@/lib/prisma';
import { postImage } from '@/lib/images';
import { Container, PageHeader } from '@/components/site/primitives';
import { PostCard, formatDate } from '@/components/site/cards';

export const metadata = generateSEO({
  title: 'Blog : guides pour vendre vos concombres de mer',
  description:
    "Espèces, qualité de séchage, réglementation et export : nos guides pour aider pêcheurs et exportateurs à vendre leurs concombres de mer au meilleur prix.",
  path: '/site/blog',
  image: ogImage('blog'),
});

function readingTime(text: string) {
  return Math.max(1, Math.ceil(text.split(/\s+/).length / 200));
}

export default async function BlogPage() {
  const posts = await prisma.blogPost.findMany({
    where: { published: true },
    orderBy: { publishedAt: 'desc' },
    select: { id: true, title: true, slug: true, excerpt: true, featuredImage: true, publishedAt: true, content: true },
  });

  const [featured, ...others] = posts;

  return (
    <>
      <JsonLd
        data={generateBreadcrumbStructuredData([
          { name: 'Accueil', url: '/' },
          { name: 'Blog', url: '/site/blog' },
        ])}
      />
      <PageHeader
        title="Guides et actualités du marché"
        intro="Espèces, qualité, réglementation : nos articles pour aider les fournisseurs à préparer et valoriser leurs lots."
      />

      <Container className="py-16 md:py-20">
        {featured ? (
          <Link
            href={`/site/blog/${featured.slug}`}
            className="group grid overflow-hidden rounded-xl border border-stone-200 lg:grid-cols-2"
          >
            <div className="relative aspect-[16/10] bg-ocean-50 lg:aspect-auto lg:min-h-[420px]">
              <Image
                src={postImage(featured)}
                alt={featured.title}
                fill
                priority
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="flex flex-col justify-center p-8 lg:p-12">
              <p className="text-sm text-stone-500">
                {formatDate(featured.publishedAt)} · {readingTime(featured.content)} min de lecture
              </p>
              <h2 className="mt-3 font-serif text-3xl font-semibold leading-tight text-ocean-950 group-hover:text-ocean-700">
                {featured.title}
              </h2>
              {featured.excerpt && <p className="mt-4 text-lg leading-relaxed text-stone-600">{featured.excerpt}</p>}
              <span className="mt-6 inline-flex items-center gap-1 font-medium text-ocean-700">
                Lire l&apos;article
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
              </span>
            </div>
          </Link>
        ) : (
          <p className="text-stone-600">Aucun article publié pour le moment.</p>
        )}

        {others.length > 0 && (
          <div className="mt-16 grid gap-10 md:grid-cols-2 lg:grid-cols-3">
            {others.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        )}
      </Container>
    </>
  );
}
