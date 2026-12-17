import assert from 'node:assert/strict';
import test from 'node:test';
import { isArchived, publicationTime, formatEditorialDate } from '../src/lib/postDates.ts';
import { archivePages } from '../src/lib/archives.ts';
import { articleNavigation, sidebarContent } from '../src/lib/postNavigation.ts';

test('date-only posts expire at midnight in Manaus', () => {
	assert.equal(isArchived('2026-12-17', Date.parse('2027-12-17T03:59:59Z')), false);
	assert.equal(isArchived('2026-12-17', Date.parse('2027-12-17T04:00:00Z')), true);
});

test('timed posts retain the publication minute on their anniversary', () => {
	const value = '2026-12-17T23:15:00-04:00';
	assert.match(formatEditorialDate(value), /17\/12\/2026.*23:15/);
	assert.equal(isArchived(value, Date.parse('2027-12-18T03:14:59Z')), false);
	assert.equal(isArchived(value, Date.parse('2027-12-18T03:15:00Z')), true);
});

test('leap day anniversaries use the last day of February', () => {
	assert.equal(isArchived('2024-02-29', publicationTime('2025-02-28')), true);
});

test('archive counts, pagination and tags include older posts without reviving them in current feeds', () => {
	const categories = ['noticias', 'other'].map(id => ({ id, data: { name: id } }));
	const tags = [{ id: 'topic', data: { name: 'Topic' } }];
	const posts = Array.from({ length: 11 }, () => ({
		category: categories[0], params: { year: '2026', month: '12' }, tags, archived: false,
	}));
	posts.push({ category: categories[1], params: { year: '2024', month: '02' }, tags, archived: true });
	const pages = archivePages({ posts, categories });
	const index = new Map(pages.map(page => [page.path, page]));
	assert.equal(index.size, pages.length);
	assert.equal(index.get('/noticias/').articles.length, 10);
	for (const root of ['/noticias/', '/noticias/2026/', '/arquivo/2026/12/']) {
		assert.equal(index.get(root + 'pagina/2/').articles.length, 1);
		assert.equal(index.has(root + 'pagina/1/'), false);
	}
	assert.equal(index.get('/tag/topic/pagina/2/').articles.length, 2);
	assert.equal(index.get('/other/').articles.length, 0);
	assert.equal(index.get('/other/2024/02/').articles.length, 1);
	assert.deepEqual(index.get('/arquivo/').directory.map(year => year.count), [11, 1]);
	assert.equal(index.has('/arquivo/2024/03/'), false);
});

test('empty archives retain navigation destinations but no dates or tags', () => {
	const categories = [{ id: 'noticias', data: { name: 'Notícias' } }];
	assert.deepEqual(archivePages({ categories, posts: [] }).map(page => page.path), ['/arquivo/', '/noticias/']);
});

function post(id, category, tags = [], archived = false) {
	return {
		path: '/' + id + '/', data: { title: id }, category: { id: category },
		tags: tags.map(id => ({ id })), archived,
	};
}

test('article navigation follows chronology and ranks shared tags, category and recency', () => {
	const posts = [
		post('unrelated', 'other'),
		post('same', 'news'),
		post('current', 'news', ['a', 'b']),
		post('more-recent', 'news', ['a']),
		post('less-recent', 'news', ['a']),
		post('different', 'other', ['a']),
		post('both', 'other', ['a', 'b'], true),
	];
	const result = articleNavigation(posts, 2);
	assert.equal(result.previous.label, 'more-recent');
	assert.equal(result.next.label, 'same');
	assert.deepEqual(result.related.map(item => item.label), ['both', 'more-recent', 'less-recent']);
	assert.equal(articleNavigation(posts, 0).next, undefined);
	assert.equal(articleNavigation(posts, posts.length - 1).previous, undefined);
	assert.deepEqual(articleNavigation(posts.slice(0, 2), 0).related, []);
	assert.deepEqual(articleNavigation([posts[1], posts[2]], 0).related.map(item => item.label), ['current']);
});

test('sidebar respects category order, visibility and current publication window', () => {
	const categories = ['last', 'first', 'hidden'].map((id, index) => ({
		id, data: { name: id, order: 2 - index, showInSidebar: id !== 'hidden' },
	}));
	const posts = [post('new', 'last'), post('old', 'first', [], true)];
	const sidebar = sidebarContent({ posts, categories }, []);
	assert.deepEqual(sidebar.categories.map(item => item.label), ['first', 'last']);
	assert.deepEqual(sidebar.recent.map(item => item.label), ['new']);
	assert.deepEqual(sidebar.years, []);
});
