import type { getEditorial, Post } from './editorial';
import type { ArchivePage } from './archives';

type Editorial = Awaited<ReturnType<typeof getEditorial>>;

function postLink(post: Post) {
	return { path: post.path, label: post.data.title };
}

// The visible collection is already ordered newest first, with stable path ties.
export function articleNavigation(posts: Post[], index: number) {
	const current = posts[index];
	const tags = new Set(current.tags.map(tag => tag.id));
	const related = posts.filter(post => post.path !== current.path)
		.map(post => ({
			post,
			shared: post.tags.filter(tag => tags.has(tag.id)).length,
			sameCategory: post.category.id === current.category.id,
		}))
		.filter(item => item.shared || item.sameCategory)
		.sort((a, b) => b.shared - a.shared || Number(b.sameCategory) - Number(a.sameCategory))
		.slice(0, 3)
		.map(({ post }) => ({
			...postLink(post),
			image: post.data.thumbnailImage || post.data.featuredImage,
			date: post.data.publishedAt,
		}));

	return {
		previous: posts[index + 1] && postLink(posts[index + 1]),
		next: posts[index - 1] && postLink(posts[index - 1]),
		related,
	};
}

export function sidebarContent({ posts, categories }: Editorial, pages: ArchivePage[]) {
	const visible = categories.filter(category => category.data.showInSidebar)
		.sort((a, b) => a.data.order - b.data.order || a.data.name.localeCompare(b.data.name, 'pt-BR'));
	return {
		categories: visible.map(category => ({ label: category.data.name, path: `/${category.id}/` })),
		years: pages.find(page => page.path === '/arquivo/')?.directory ?? [],
		recent: posts.filter(post => !post.archived).slice(0, 6).map(postLink),
	};
}

export type SidebarContent = ReturnType<typeof sidebarContent>;
export type ArticleNavigation = ReturnType<typeof articleNavigation>;

export function postSection(posts: Post[], source: 'category' | 'author' | 'tag', slug: string, limit: number) {
	const prefix = { category: '/', author: '/autor/', tag: '/tag/' }[source];
	const articles = posts.filter(post => {
		if (post.archived) return false;
		if (source === 'tag') return post.tags.some(tag => tag.id === slug);
		return post[source].id === slug;
	});
	return { path: prefix + slug + '/', articles: articles.slice(0, limit) };
}
