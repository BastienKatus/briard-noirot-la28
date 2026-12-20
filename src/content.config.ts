import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Actualités : un fichier Markdown par article dans src/content/actualites/, écrit depuis Pages CMS (voir .pages.yml).
// Le schéma refuse un article incomplet : le build échoue et le site en ligne reste sur sa version précédente.
// Les images sont enregistrées par leur chemin public (« /actualites/photo.jpg ») ; src/lib/news.ts les retrouve
// par leur nom dans src/assets/actualites/ pour qu'Astro les optimise.
const actualites = defineCollection({
	loader: glob({ pattern: '**/*.md', base: './src/content/actualites' }),
	schema: z.object({
		title: z.string().trim().min(5).max(90),
		date: z.coerce.date(),
		author: z.enum(['Chloé', 'Vincent', 'Chloé & Vincent']),
		summary: z.string().trim().min(20).max(220),
		cover: z.string().min(1),
		coverAlt: z.string().trim().min(5).max(160),
		photos: z
			.array(
				z.object({
					image: z.string().min(1),
					alt: z.string().trim().min(5).max(160),
					caption: z.string().trim().max(90).optional(),
				}),
			)
			.max(24)
			.default([]),
		draft: z.boolean().default(false),
	}),
});

export const collections = { actualites };
