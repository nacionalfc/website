import type { Post } from './editorial';
import type { ArchiveLink } from './archives';

const club = 'Nacional Futebol Clube';

export function articleMetadata(post: Post, site: URL) {
	const { data, author, category } = post;
	return {
		'@context': 'https://schema.org',
		'@type': 'Article',
		headline: data.title,
		description: data.summary,
		mainEntityOfPage: new URL(post.path, site).href,
		inLanguage: 'pt-BR',
		datePublished: data.publishedAt,
		dateModified: data.updatedAt,
		image: data.featuredImage ? new URL(data.featuredImage, site).href : undefined,
		articleSection: category.data.name,
		author: {
			'@type': author.id === 'ascom' ? 'Organization' : 'Person',
			name: author.data.name,
			url: new URL(`/autor/${author.id}/`, site).href,
		},
		publisher: { '@type': 'Organization', name: club, url: site.href },
	};
}

export function breadcrumbMetadata(links: ArchiveLink[], site: URL) {
	return {
		'@context': 'https://schema.org',
		'@type': 'BreadcrumbList',
		itemListElement: links.map(({ label, path }, index) => ({
			'@type': 'ListItem', position: index + 1, name: label, item: new URL(path, site).href,
		})),
	};
}

export function jsonLd(value: object) {
	return JSON.stringify(value).replaceAll('<', '\\u003c');
}

export function escapeXml(value: string) {
	return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
}

export function categoryFeed(site: URL, category: string, name: string, posts: Post[]) {
	const url = new URL(`/${category}/`, site).href;
	const items = posts.filter(post => !post.data.draft && post.category.id === category)
		.slice(0, 20).map(({ path, data, author }) => {
			const link = escapeXml(new URL(path, site).href);
			const date = data.publishedAt.includes('T') ? new Date(data.publishedAt).toUTCString() : undefined;
			return `<item>
<title>${escapeXml(data.title)}</title>
<link>${link}</link>
<guid isPermaLink="true">${link}</guid>
<description>${escapeXml(data.summary)}</description>
<dc:creator>${escapeXml(author.data.name)}</dc:creator>
${date ? `<pubDate>${date}</pubDate>` : `<dc:date>${data.publishedAt}</dc:date>`}
</item>`;
		});
	return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/">
<channel>
<title>${escapeXml(name)} | ${club}</title>
<link>${url}</link>
<atom:link href="${url}feed.xml" rel="self" type="application/rss+xml"/>
<description>Publicações do ${club} em ${escapeXml(name)}</description>
<language>pt-BR</language>
${items.join('\n')}
</channel>
</rss>`;
}
