import type { getEditorial, Post } from './editorial';

export interface ArchiveLink {
	label: string;
	path: string;
}

interface Period extends ArchiveLink {
	count: number;
}

interface Listing extends ArchiveLink {
	parents: ArchiveLink[];
	articles: Post[];
	description?: string;
	feed?: string;
	taxonomy?: boolean;
	directory?: (Period & { months: Period[] })[];
}

const pageSize = 10;
const monthName = new Intl.DateTimeFormat('pt-BR', { month: 'long', timeZone: 'UTC' });

export function archivePages({ categories, posts }: Awaited<ReturnType<typeof getEditorial>>) {
	const listings: Listing[] = [];
	const archive = { label: 'Arquivo', path: '/arquivo/' };

	function periods(root: ArchiveLink, articles: Post[]) {
		// Posts arrive newest first. Map insertion order preserves this in the directory.
		return Array.from(Map.groupBy(articles, post => post.params.year), ([year, annual]) => {
			const yearLink = { label: year, path: root.path + year + '/' };
			listings.push({ ...yearLink, parents: [root], articles: annual });
			const months = Array.from(Map.groupBy(annual, post => post.params.month), ([month, monthly]) => {
				const name = monthName.format(new Date(Date.UTC(2000, Number(month) - 1)));
				const label = name[0].toUpperCase() + name.slice(1);
				const link = { label, path: yearLink.path + month + '/' };
				listings.push({ ...link, parents: [root, yearLink], articles: monthly });
				return { ...link, count: monthly.length };
			});
			return { ...yearLink, count: annual.length, months };
		});
	}

	listings.push({ ...archive, parents: [], articles: [], directory: periods(archive, posts) });
	for (const { id, data } of categories) {
		const root = { label: data.name, path: `/${id}/` };
		const all = posts.filter(post => post.category.id === id);
		listings.push({
			...root, parents: [], feed: root.path + 'feed.xml', description: data.description,
			articles: all.filter(post => !post.archived), directory: periods(root, all),
		});
	}
	const groups = new Map<string, Listing>();
	for (const post of posts) {
		const terms = [
			{ term: post.author, prefix: 'autor', label: 'Publicações de ' },
			...post.tags.map(term => ({ term, prefix: 'tag', label: 'Tag: ' })),
		];
		for (const { term, prefix, label } of terms) {
			const path = `/${prefix}/${term.id}/`;
			let listing = groups.get(path);
			if (!listing) {
				listing = {
					path, label: label + term.data.name, taxonomy: true,
					description: term.data.description, parents: [archive], articles: [],
				};
				groups.set(path, listing);
			}
			listing.articles.push(post);
		}
	}
	listings.push(...groups.values());

	return listings.flatMap(({ articles, ...listing }) => {
		const total = Math.max(1, Math.ceil(articles.length / pageSize));
		const links = Array.from({ length: total }, (_, index) =>
			index ? `${listing.path}pagina/${index + 1}/` : listing.path);
		const context = listing.parents.map(parent => parent.label);
		const heading = listing.taxonomy ? listing.label
			: [listing.label, ...context.reverse()].join(' — ');
		return links.map((path, index) => ({
			...listing, path, heading, links, index, count: articles.length,
			articles: articles.slice(index * pageSize, (index + 1) * pageSize),
		}));
	});
}

export type ArchivePage = ReturnType<typeof archivePages>[number];
