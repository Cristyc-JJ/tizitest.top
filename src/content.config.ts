import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const guides = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/guides' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    category: z.enum(['年度榜单', '选购对比', '线路百科', '客户端教程', '排障与AI']),
    primaryKeyword: z.string(),
    publishedAt: z.string(),
    updatedAt: z.string(),
    readTime: z.string(),
  }),
});

const brandReviews = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/brand-reviews' }),
  schema: z.object({
    brandSlug: z.string(),
    title: z.string(),
    description: z.string(),
    primaryKeyword: z.string(),
    updatedAt: z.string(),
  }),
});

export const collections = { guides, brandReviews };
