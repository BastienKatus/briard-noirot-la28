import { site } from '../data/site';
import { getNews } from './news';

/** Menu de site.ts, sans l'entrée « Actualités » tant qu'aucun article n'est publié (en-tête et pied de page). */
export async function navItems() {
	const hasNews = (await getNews()).length > 0;
	return site.nav.filter((item) => hasNews || item.href !== '/actualites/');
}
