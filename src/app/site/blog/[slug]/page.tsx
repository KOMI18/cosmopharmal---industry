// app/site/blog/[slug]/page.tsx
import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import prisma from '@/lib/prisma';
import { generateSEO, generateBreadcrumbStructuredData, siteConfig } from '@/lib/seo';
import { postImage } from '@/lib/images';
import { whatsappUrl } from '@/lib/contact';
import { ButtonLink, Container, Eyebrow, WhatsAppIcon } from '@/components/site/primitives';
import { PostCard, formatDate } from '@/components/site/cards';

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await prisma.blogPost.findUnique({ where: { slug } });

  if (!post) {
    return generateSEO({ title: 'Article non trouvé', description: "L'article recherché n'existe pas." });
  }

  return generateSEO({
    title: post.metaTitle || post.title,
    description: post.metaDesc || post.excerpt || post.content.replace(/<[^>]+>/g, '').substring(0, 160),
    keywords: post.keywords?.split(',').map((k) => k.trim()) || [],
    image: postImage(post),
    url: `/site/blog/${post.slug}`,
    type: 'article',
    publishedTime: post.publishedAt?.toISOString(),
    modifiedTime: post.updatedAt.toISOString(),
  });
}

export async function generateStaticParams() {
  const posts = await prisma.blogPost.findMany({ where: { published: true }, select: { slug: true } });
  return posts.map((post) => ({ slug: post.slug }));
}

function readingTime(text: string) {
  return Math.max(1, Math.ceil(text.replace(/<[^>]+>/g, ' ').split(/\s+/).length / 200));
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const [post, relatedPosts] = await Promise.all([
    prisma.blogPost.findUnique({ where: { slug } }),
    prisma.blogPost.findMany({
      where: { published: true, slug: { not: slug } },
      take: 3,
      orderBy: { publishedAt: 'desc' },
    }),
  ]);

  if (!post || !post.published) {
    notFound();
  }

  const image = postImage(post);

  const breadcrumbStructuredData = generateBreadcrumbStructuredData([
    { name: 'Accueil', url: '/' },
    { name: 'Blog', url: '/site/blog' },
    { name: post.title, url: `/site/blog/${post.slug}` },
  ]);

  const articleStructuredData = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.excerpt,
    image: `${siteConfig.url}${image}`,
    author: { '@type': 'Organization', name: post.author || 'Cosmopharmal Industry' },
    publisher: { '@type': 'Organization', name: 'Cosmopharmal Industry' },
    datePublished: post.publishedAt?.toISOString(),
    dateModified: post.updatedAt.toISOString(),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbStructuredData) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleStructuredData) }} />

      <article>
        <header className="bg-ocean-50">
          <Container className="max-w-4xl pb-12 pt-10 md:pb-16">
            <Link href="/site/blog" className="inline-flex items-center gap-1.5 text-sm font-medium text-ocean-700 hover:text-ocean-900">
              <ArrowLeft className="size-4" />
              Tous les articles
            </Link>
            {post.keywords && <Eyebrow className="mt-8">{post.keywords.split(',')[0].trim()}</Eyebrow>}
            <h1 className="mt-4 font-serif text-4xl font-semibold leading-tight tracking-tight text-ocean-950 md:text-5xl">
              {post.title}
            </h1>
            {post.excerpt && <p className="mt-5 text-lg leading-relaxed text-stone-600 md:text-xl">{post.excerpt}</p>}
            <p className="mt-6 text-sm text-stone-500">
              {post.author ? `${post.author} · ` : ''}
              {formatDate(post.publishedAt)} · {readingTime(post.content)} min de lecture
            </p>
          </Container>
        </header>

        <Container className="max-w-5xl">
          <div className="relative mt-10 aspect-[16/8] overflow-hidden rounded-xl bg-ocean-50">
            <Image src={image} alt={post.title} fill priority sizes="(min-width: 1024px) 1024px, 100vw" className="object-cover" />
          </div>
        </Container>

        <Container className="max-w-3xl py-14">
          <div className="article-content" dangerouslySetInnerHTML={{ __html: post.content }} />

          <aside className="mt-14 rounded-xl border border-stone-200 p-7 md:p-8">
            <h2 className="font-serif text-2xl font-semibold text-ocean-950">Vous avez un lot à vendre ?</h2>
            <p className="mt-2 text-stone-600">Décrivez-le nous : réponse chiffrée sous 48 h.</p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/site/soumissions">
                Proposer un lot
                <ArrowRight />
              </ButtonLink>
              <ButtonLink href={whatsappUrl()} variant="whatsapp">
                <WhatsAppIcon />
                WhatsApp
              </ButtonLink>
            </div>
          </aside>
        </Container>
      </article>

      {relatedPosts.length > 0 && (
        <section className="border-t border-stone-200 bg-stone-50 py-16 md:py-20">
          <Container>
            <h2 className="font-serif text-2xl font-semibold text-ocean-950 md:text-3xl">À lire aussi</h2>
            <div className="mt-10 grid gap-10 md:grid-cols-2 lg:grid-cols-3">
              {relatedPosts.map((related) => (
                <PostCard key={related.id} post={related} />
              ))}
            </div>
          </Container>
        </section>
      )}
    </>
  );
}
