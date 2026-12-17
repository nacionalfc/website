import { getCollection, type CollectionEntry } from 'astro:content';
import { isPreviewBuild } from './preview';
import { isArchived, publicationTime } from './postDates';
export { formatEditorialDate } from './postDates';

const reserved = new Set([
	'api', 'arquivo', 'tag', 'autor', 'pagina', 'calendario', 'resultados', 'classificacao',
	'elenco', 'clube', 'historia', 'images', 'brand', 'jogos-e-resultados', 'competicoes',
]);

function references<T extends { id: string }>(collection: string, entries: T[]) {
	const index = new Map(entries.map(entry => [`src/content/${collection}/${entry.id}.md`, entry]));
	return (path: string) => {
		const entry = index.get(path);
		if (!entry) throw new Error(`Invalid ${collection} reference: ${path}`);
		return entry;
	};
}

export async function getEditorial() {
	const [entries, categories, tags, authors, pages] = await Promise.all([
		getCollection('posts'), getCollection('categories'), getCollection('tags'),
		getCollection('authors'), getCollection('pages'),
	]);
	const pageRoots = new Set(pages.map(page => page.id.split('/')[0]));
	if (pageRoots.has('autor') || pageRoots.has('arquivo') || pageRoots.has('tag') || pageRoots.has('api')) {
		throw new Error('Static page conflicts with a reserved route');
	}
	for (const { id } of categories) {
		if (reserved.has(id) || pageRoots.has(id) || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(id)) {
			throw new Error(`Reserved or invalid category: ${id}`);
		}
	}
	const categoryFor = references('categories', categories);
	const authorFor = references('authors', authors);
	const tagFor = references('tags', tags);
	categoryFor('src/content/categories/noticias.md');
	const paths = new Set<string>();
	const now = Date.now();
	const posts = entries.map(entry => {
		const { data, id } = entry;
		const [year, month] = data.publishedAt.split('-');
		const [folder, slug] = id.split('/');
		if (folder !== year || !slug || id !== `${year}/${slug}`) {
			throw new Error(`Expected posts/${year}/<slug>.md for ${id}`);
		}
		const category = categoryFor(data.category);
		const path = `/${category.id}/${year}/${month}/${slug}/`;
		if (paths.has(path)) throw new Error(`Duplicate post path: ${path}`);
		paths.add(path);
		return {
			entry, data, category, path, author: authorFor(data.author), tags: [...new Set(data.tags)].map(tagFor),
			params: { category: category.id, year, month, slug },
			archived: isArchived(data.publishedAt, now),
		};
	}).filter(post => isPreviewBuild || !post.data.draft)
		.sort((a, b) => publicationTime(b.data.publishedAt) - publicationTime(a.data.publishedAt)
			|| a.path.localeCompare(b.path));
	// Keep the Memória archive and feed private until its first published article.
	const visibleCategories = categories.filter(category =>
		category.id !== 'memoria' || isPreviewBuild || posts.some(post => post.category.id === category.id)
	);
	return { posts, categories: visibleCategories };
}

export type Post = Awaited<ReturnType<typeof getEditorial>>['posts'][number];

export async function getVisiblePages(): Promise<CollectionEntry<'pages'>[]> {
	const entries = await getCollection('pages', ({ data }) => isPreviewBuild || !data.draft);

	return entries.sort((left, right) => {
		const orderDifference = (left.data.order ?? Number.MAX_SAFE_INTEGER) - (right.data.order ?? Number.MAX_SAFE_INTEGER);

		return orderDifference || left.data.title.localeCompare(right.data.title, 'pt-BR');
	});
}
