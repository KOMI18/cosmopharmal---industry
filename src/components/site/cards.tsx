import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, MapPin } from 'lucide-react';
import { productImage, postImage } from '@/lib/images';
import { speciesSeo } from '@/lib/species';

type CardProduct = {
  slug: string;
  name: string;
  image?: string | null;
  shortDesc?: string | null;
  priceRange?: string | null;
  quality?: string | null;
  origin?: string | null;
};

export function ProductCard({ product }: { product: CardProduct }) {
  return (
    <Link
      href={`/site/produits/${product.slug}`}
      className="group flex flex-col overflow-hidden rounded-xl border border-stone-200 bg-white transition-shadow hover:shadow-lg hover:shadow-ocean-950/5"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-ocean-50">
        <Image
          src={productImage(product)}
          alt={speciesSeo(product.slug) ? `${speciesSeo(product.slug)!.scientific} (${speciesSeo(product.slug)!.common})` : product.name}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        {product.quality && (
          <span className="absolute left-3 top-3 rounded-md bg-white/95 px-2.5 py-1 text-xs font-medium text-ocean-950">
            {product.quality}
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-serif text-xl font-semibold text-ocean-950">{product.name}</h3>
        {product.origin && (
          <p className="mt-1.5 flex items-center gap-1.5 text-sm text-stone-500">
            <MapPin className="size-3.5" />
            {product.origin}
          </p>
        )}
        {product.shortDesc && <p className="mt-3 line-clamp-2 text-[15px] text-stone-600">{product.shortDesc}</p>}
        <div className="flex-1" />
        <div className="mt-5 flex items-end justify-between border-t border-stone-100 pt-4">
          <div>
            <p className="text-xs uppercase tracking-wide text-stone-500">Prix d&apos;achat indicatif</p>
            <p className="font-semibold text-ocean-700">{product.priceRange ?? 'Sur devis'}</p>
          </div>
          <span className="inline-flex items-center gap-1 text-sm font-medium text-ocean-700">
            Détails
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
          </span>
        </div>
      </div>
    </Link>
  );
}

type CardPost = {
  slug: string;
  title: string;
  excerpt?: string | null;
  featuredImage?: string | null;
  publishedAt?: Date | null;
};

export function formatDate(date?: Date | null) {
  if (!date) return '';
  return new Intl.DateTimeFormat('fr-FR', { year: 'numeric', month: 'long', day: 'numeric' }).format(new Date(date));
}

export function PostCard({ post }: { post: CardPost }) {
  return (
    <Link href={`/site/blog/${post.slug}`} className="group flex flex-col">
      <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-ocean-50">
        <Image
          src={postImage(post)}
          alt={post.title}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>
      <p className="mt-5 text-sm text-stone-500">{formatDate(post.publishedAt)}</p>
      <h3 className="mt-2 font-serif text-xl font-semibold leading-snug text-ocean-950 group-hover:text-ocean-700">
        {post.title}
      </h3>
      {post.excerpt && <p className="mt-3 line-clamp-3 text-[15px] text-stone-600">{post.excerpt}</p>}
      <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-ocean-700">
        Lire l&apos;article
        <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
      </span>
    </Link>
  );
}
