import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

const read = path => readFileSync('dist' + path, 'utf8');
const standings = slug => JSON.parse(read('/api/v1/football/seasons/2026/competitions/' + slug + '/standings.json'));

test('classification shortcuts and dedicated pages share canonical destinations', () => {
	const sitemap = read('/sitemap.xml');
	const root = read('/classificacao/index.html');
	const selected = root.match(/<option value="(\/classificacao\/\d+\/)" selected/)?.[1];
	assert.ok(selected);
	for (const [year, competitions] of [
		['2026', ['amazonense', 'serie-d', 'copa-norte', 'copa-do-brasil']],
		['2027', ['amazonense', 'serie-c']],
	]) {
		const season = '/classificacao/' + year + '/';
		for (const segment of ['', ...competitions]) {
			const path = season + (segment ? segment + '/' : '');
			const html = read(path + 'index.html');
			const canonical = season + (segment || 'amazonense') + '/';
			assert.ok(html.includes('rel="canonical" href="https://nacionalfc.com.br' + canonical + '"'));
			assert.ok(html.includes('property="og:url" content="https://nacionalfc.com.br' + canonical + '"'));
			assert.ok(html.includes('href="' + canonical + '" aria-current="page"'));
			assert.equal(html.match(/class="football-section"/g)?.length, 1);
			assert.equal(sitemap.split(path + '</loc>').length - 1, segment ? 1 : 0);
		}
	}
	assert.equal(root.match(/rel="canonical" href="([^"]+)"/)[1],
		read(selected + 'index.html').match(/rel="canonical" href="([^"]+)"/)[1]);
});

test('generated standings retain group completeness and historical positions', () => {
	for (const [slug, position] of [['brasileirao-serie-d-2026', 2], ['copa-norte-2026', 1]]) {
		const [group] = standings(slug).groups;
		assert.equal(group.complete, true);
		assert.equal(group.rows[position - 1].teamId, '100');
	}
});
