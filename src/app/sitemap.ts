import type { MetadataRoute } from 'next';
import prisma from '@/lib/prisma';
import { SITE_URL } from '@/lib/seo';
import { productImage, postImage } from '@/lib/images';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [products, posts] = await Promise.all([
    prisma.product.findMany({ where: { isActive: true }, select: { slug: true, image: true, updatedAt: true } }),
    prisma.blogPost.findMany({ where: { published: true }, select: { slug: true, featuredImage: true, updatedAt: true } }),
  ]);

  const latest = [...products, ...posts].reduce<Date>(
    (max, item) => (item.updatedAt > max ? item.updatedAt : max),
    new Date('2026-12-08')
  );

  const staticPages: MetadataRoute.Sitemap = [
    { url: SITE_URL, lastModified: latest, changeFrequency: 'weekly', priority: 1, images: [`${SITE_URL}/images/hero/dried-sea-cucumbers.webp`] },
    { url: `${SITE_URL}/site/produits`, lastModified: latest, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${SITE_URL}/site/soumissions`, lastModified: new Date('2026-12-08'), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${SITE_URL}/site/blog`, lastModified: latest, changeFrequency: 'weekly', priority: 0.7 },
    { url: `${SITE_URL}/site/contact`, lastModified: new Date('2026-12-08'), changeFrequency: 'yearly', priority: 0.6 },
  ];

  return [
    ...staticPages,
    ...products.map((product) => ({
      url: `${SITE_URL}/site/produits/${product.slug}`,
      lastModified: product.updatedAt,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
      images: [`${SITE_URL}${productImage(product)}`],
    })),
    ...posts.map((post) => ({
      url: `${SITE_URL}/site/blog/${post.slug}`,
      lastModified: post.updatedAt,
      changeFrequency: 'monthly' as const,
      priority: 0.6,
      images: [`${SITE_URL}${postImage(post)}`],
    })),
  ];
}
