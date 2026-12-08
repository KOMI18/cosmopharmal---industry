// prisma/sync-blog.ts
// Met à jour les articles du blog dans prisma/dev.db à partir de prisma/blog-articles.ts.
// Usage : pnpm db:sync-blog
import path from 'node:path';
import { PrismaClient } from '../src/generated/prisma/client';
import { PrismaLibSql } from '@prisma/adapter-libsql';
import { BLOG_ARTICLES } from './blog-articles';

const adapter = new PrismaLibSql({ url: `file:${path.join(process.cwd(), 'prisma', 'dev.db')}` });
const prisma = new PrismaClient({ adapter });

async function main() {
  for (const article of BLOG_ARTICLES) {
    const { previousSlug, publishedAt, ...fields } = article;
    const data = { ...fields, content: fields.content.trim(), published: true, publishedAt: new Date(publishedAt) };

    const previous = previousSlug ? await prisma.blogPost.findUnique({ where: { slug: previousSlug } }) : null;
    if (previous) {
      await prisma.blogPost.update({ where: { id: previous.id }, data });
      console.log(`↻ ${previousSlug} → ${article.slug}`);
    } else {
      await prisma.blogPost.upsert({ where: { slug: article.slug }, create: data, update: data });
      console.log(`✓ ${article.slug}`);
    }
  }
  console.log(`${await prisma.blogPost.count({ where: { published: true } })} articles publiés`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
