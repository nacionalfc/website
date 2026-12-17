import { archivePages } from '../lib/archives';
import { classificationSeasons } from '../lib/classification';
import type { APIRoute } from 'astro';
import { getEditorial, getVisiblePages } from '../lib/editorial';

const escapeXml = (value: string): string =>
	value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');

export const GET: APIRoute = async ({ site }) => {
	if (!site) {
		throw new Error('Set the production site URL in astro.config.mjs to generate sitemap.xml.');
	}

	const [{ posts, categories }, pages] = await Promise.all([getEditorial(), getVisiblePages()]);
	const urls = [
		new URL('/', site).href,
		...archivePages({ posts, categories }).map(page => new URL(page.path, site).href),
		new URL('/calendario/', site).href,
		new URL('/resultados/', site).href,
		...classificationSeasons().flatMap(({ tabs }) => tabs.map(tab => new URL(tab.href, site).href)),
		...posts.map((article) => new URL(article.path, site).href),
		...pages
			.filter((page) => !['jogos-e-resultados', 'competicoes', 'calendario', 'resultados', 'classificacao'].includes(page.id))
			.map((page) => new URL(`/${page.id}/`, site).href),
	];

	const entries = urls.map((url) => `  <url><loc>${escapeXml(url)}</loc></url>`).join('\n');
	const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>\n`;

	return new Response(xml, {
		headers: { 'Content-Type': 'application/xml; charset=utf-8' },
	});
};

export const prerender = true;
