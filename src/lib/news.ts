import type { ImageMetadata } from 'astro';
import { getCollection, type CollectionEntry } from 'astro:content';

export type NewsEntry = CollectionEntry<'actualites'>;

const files = import.meta.glob<{ default: ImageMetadata }>('../assets/actualites/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG,WEBP}', {
	eager: true,
});

const byName = new Map(Object.entries(files).map(([path, mod]) => [path.split('/').pop() ?? path, mod.default]));

/**
 * Pages CMS écrit le chemin public de l'image (« /actualites/photo.jpg ») : seul le nom de fichier compte,
 * l'image elle-même est lue dans src/assets/actualites/ pour être optimisée au build.
 * Un nom inconnu fait échouer le build : une image manquante ne peut pas partir en ligne.
 */
export function newsImage(path: string): ImageMetadata {
	const name = decodeURIComponent(path.split('/').pop() ?? path);
	const image = byName.get(name);
	if (!image) throw new Error(`Image d’actualité introuvable dans src/assets/actualites : « ${path} »`);
	return image;
}

/** Articles publiés, du plus récent au plus ancien. Les brouillons n'apparaissent qu'en local (npm run dev). */
export async function getNews(): Promise<NewsEntry[]> {
	const entries = await getCollection('actualites', ({ data }) => import.meta.env.DEV || !data.draft);
	return entries.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

const dateFormat = new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/Paris' });

export function formatDate(date: Date): string {
	return dateFormat.format(date);
}

/** Date au format AAAA-MM-JJ pour l'attribut datetime et les données structurées. */
export function isoDate(date: Date): string {
	return date.toISOString().slice(0, 10);
}
