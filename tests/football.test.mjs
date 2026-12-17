import assert from 'node:assert/strict';
import { after, test } from 'node:test';
import { createServer } from 'vite';

// Use Astro's import.meta.glob semantics without starting an HTTP server.
const vite = await createServer({
	configFile: false,
	server: { middlewareMode: true, ws: false, hmr: false, watch: null },
	optimizeDeps: { noDiscovery: true },
});
after(() => vite.close());
const football = await vite.ssrLoadModule('/src/lib/football.ts');
const widgets = await vite.ssrLoadModule('/src/lib/football-widgets.ts');
const { getCampaign } = await vite.ssrLoadModule('/src/lib/campaign.ts');
const { classificationSeasons } = await vite.ssrLoadModule('/src/lib/classification.ts');
const edition = slug => football.getCompetitionBySlug('2026', slug);
const serieD = edition('brasileirao-serie-d-2026');
const norte = edition('copa-norte-2026');
const amazonense = football.getCompetitionBySlug('2027', 'amazonense-2027');

for (const [competition, expected] of [
	[serieD, [2, 20, 10, 6, 2, 2, 15, 9, 6]],
	[norte, [1, 13, 5, 4, 1, 0, 14, 1, 13]],
]) {
	test(competition.name + ' group totals and coverage', () => {
		const [group] = football.getCompetitionStandings('2026', competition);
		assert.equal(group.complete, true);
		assert.equal(group.rows.length, 6);
		const row = group.rows.find(r => r.teamId === '100');
		assert.deepEqual([row.position, row.points, row.played, row.wins, row.draws,
			row.losses, row.goalsFor, row.goalsAgainst, row.goalDifference], expected);
		const matches = football.getCompetitionMatches('2026', competition.id);
		const partial = { ...competition, resultsCoverage: 'partial' };
		assert.equal(football.calculateStandings(partial, matches)[0].complete, true);
		assert.equal(football.calculateStandings(partial, matches.slice(1))[0].complete, false);
	});
}

test('goal difference separates Monte Roraima and Manaus on equal wins and points', () => {
	const [group] = football.getCompetitionStandings('2026', serieD);
	assert.deepEqual(group.rows.slice(3, 5).map(r => [r.teamId, r.points, r.wins, r.goalDifference]),
		[['112', 10, 2, -3], ['102', 10, 2, -5]]);
});

test('preseason order expires at the first result and unresolved ties stay flagged', () => {
	const rows = football.calculateStandings(amazonense, [])[0].rows;
	assert.deepEqual(rows.map(r => r.teamId), ['100','101','102','103','107','106','105','108']);
	assert.ok(rows.every(r => !r.played && !r.points && !r.positionResolved && r.unresolvedTieBreakers.includes('lottery')));
	const first = football.getCompetitionMatches('2027', amazonense.id).find(m => m.stage.type === 'group');
	const played = { ...first, status: 'played', score: { home: 0, away: 1 } };
	const table = football.calculateStandings(amazonense, [played]);
	assert.equal(table[0].rows[0].teamId, first.awayTeamId);
	assert.equal(table[0].rows[0].points, 3);
	const reversed = structuredClone(amazonense);
	reversed.standings.groups[0].teamIds.reverse();
	assert.deepEqual(football.calculateStandings(reversed, [played]), table);
});

test('single matches, shootouts and championship outcomes', () => {
	assert.equal(getCampaign(edition('campeonato-amazonense-serie-a-2026')).summary, 'Campeão');
	const { rounds, summary } = getCampaign(norte);
	assert.equal(summary, 'Vice-campeão');
	assert.equal(rounds[0].legs.length, 1);
	assert.deepEqual(rounds[0].aggregate, [1, 1]);
	assert.equal(rounds[0].won, true);
	assert.deepEqual(rounds[1].aggregate, [2, 5]);
	assert.equal(rounds[1].won, false);
});

test('Capital shootout and CSA promotion keep penalties separate from aggregate', () => {
	const { rounds, summary } = getCampaign(serieD);
	const capital = rounds.find(r => r.stage === 'third-phase');
	assert.deepEqual(capital.aggregate, [1, 1]);
	assert.deepEqual(capital.legs[1].penaltyShootout, { home: 5, away: 6 });
	assert.equal(capital.won, true);
	assert.deepEqual(rounds.at(-1).aggregate, [3, 1]);
	assert.equal(summary, 'Acesso à Série C de 2027');
});

test('UTC midnight falls on the previous match date in Manaus', () => {
	const match = getCampaign(serieD).rounds.at(-1).legs[1];
	assert.equal(new Date(match.kickoff).toISOString(), '2026-09-04T00:00:00.000Z');
	assert.equal(match.date, '2026-09-03');
});

test('widgets select chronological Nacional matches and the matching group', () => {
	const matches = football.getIndividualMatches();
	const time = m => Date.parse(m.kickoff ?? m.date + 'T00:00:00-04:00');
	const ordered = status => matches.filter(m => m.status === status && m.date).sort((a,b) => time(a) - time(b));
	const next = ordered('scheduled')[0];
	assert.equal(widgets.getNextNationalMatch()?.match.id, next?.id);
	assert.equal(widgets.getLatestNationalResult()?.match.id, ordered('played').at(-1)?.id);
	const preview = widgets.getNationalClassificationPreview(amazonense.id);
	assert.equal(preview.rows.length, 4);
	assert.ok(preview.rows.some(row => row.teamId === '100'));
	if (preview.group.rows.every(row => !row.played)) assert.equal(preview.rows[0].teamId, '100');
});

test('classification aliases preserve API slugs and Amazonense defaults', () => {
	const seasons = classificationSeasons();
	for (const year of ['2026', '2027']) {
		const entry = seasons.find(s => s.season.seasonId === year);
		assert.equal(entry.defaultTab.href, '/classificacao/' + year + '/amazonense/');
	}
	const tab = seasons.flatMap(s => s.tabs).find(t => t.competition.slug === serieD.slug);
	assert.equal(tab.href, '/classificacao/2026/serie-d/');
});
