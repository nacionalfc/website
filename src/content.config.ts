import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const editorialDate = z.preprocess(
	(value) => value instanceof Date ? value.toISOString().slice(0, 10) : value,
	z.union([
		z.iso.date(),
		z.iso.datetime({ local: true, precision: -1 }).refine(value => value.length === 16)
			.transform(value => value + ':00-04:00'),
		z.iso.datetime({ offset: true }).refine(value => value.endsWith('-04:00')),
	]),
);

const taxonomy = z.object({
	name: z.string().trim().min(1),
	description: z.string().optional(),
});

const categories = defineCollection({
	loader: glob({ base: './src/content/categories', pattern: '*.md' }),
	schema: taxonomy.extend({
		order: z.number().int().default(0),
		showInSidebar: z.boolean().default(true),
	}),
});
const tags = defineCollection({ loader: glob({ base: './src/content/tags', pattern: '*.md' }), schema: taxonomy });
const authors = defineCollection({ loader: glob({ base: './src/content/authors', pattern: '*.md' }), schema: taxonomy });

const posts = defineCollection({
	loader: glob({ base: './src/content/posts', pattern: '**/*.md' }),
	schema: z
		.object({
			title: z.string().trim().min(1),
			publishedAt: editorialDate,
			category: z.string(),
			author: z.string().nullish().transform(value => value || 'src/content/authors/ascom.md'),
			tags: z.array(z.string()).default([]),
			featuredImageCaption: z.string().optional(),
			featuredImageCredit: z.string().optional(),
			updatedAt: z.preprocess(
				(value) => (value === '' || value === null ? undefined : value),
				editorialDate.optional(),
			),
			summary: z.string().trim().min(1).max(280),
			draft: z.boolean().default(true),
			thumbnailImage: z.string().nullish(),
			featuredImage: z.string().optional(),
			featuredImageAlt: z.string().optional(),
		})
		.superRefine((entry, context) => {
			if (entry.featuredImage && entry.featuredImageAlt === undefined) {
				context.addIssue({
					code: 'custom',
					path: ['featuredImageAlt'],
					message: 'Provide alt text, or an empty value when the image is decorative.',
				});
			}
		}),
});

const pages = defineCollection({
	loader: glob({ base: './src/content/pages', pattern: '**/*.md' }),
	schema: z
		.object({
			title: z.string().trim().min(1),
			description: z.string().trim().min(1).max(280),
			heroImage: z.string().optional(),
			heroImageAlt: z.string().optional(),
			order: z.number().int().nonnegative().optional(),
			draft: z.boolean().default(true),
		})
		.superRefine((entry, context) => {
			if (entry.heroImage && entry.heroImageAlt === undefined) {
				context.addIssue({
					code: 'custom',
					path: ['heroImageAlt'],
					message: 'Provide alt text, or an empty value when the image is decorative.',
				});
			}
		}),
});

export const collections = { posts, categories, tags, authors, pages };
