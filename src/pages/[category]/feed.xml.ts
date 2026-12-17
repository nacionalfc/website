import type { APIRoute, GetStaticPaths } from 'astro';
import { getEditorial } from '../../lib/editorial';
import { categoryFeed } from '../../lib/distribution';

export const getStaticPaths = (async () => {
	const { categories, posts } = await getEditorial();
	return categories.map(({ id, data }) => ({
		params: { category: id },
		props: { name: data.name, posts },
	}));
}) satisfies GetStaticPaths;

export const GET: APIRoute = ({ site, params, props }) => {
	if (!site || !params.category) throw new Error('Missing category feed URL');
	return new Response(categoryFeed(site, params.category, props.name, props.posts), {
		headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' },
	});
};
