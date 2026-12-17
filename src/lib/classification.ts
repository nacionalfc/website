import { getCompetitions, getSeasons, type Competition } from './football';

const aliases: Record<string, [string, string]> = {
	'campeonato-amazonense-serie-a': ['amazonense', 'Amazonense'],
	'brasileirao-serie-d': ['serie-d', 'Série D'],
	'brasileirao-serie-c': ['serie-c', 'Série C'],
};

export function classificationLink(competition: Competition) {
	const { slug, seasonId, name } = competition;
	const base = slug.replace(new RegExp(`-${seasonId}$`), '');
	const [segment, label] = aliases[base] ?? [base, name.replace(` ${seasonId}`, '')];
	return { segment, label, href: `/classificacao/${seasonId}/${segment}/` };
}

export function classificationSeasons() {
	return getSeasons().flatMap(season => {
		const competitions = getCompetitions(season.seasonId);
		if (!competitions.length) return [];
		const tabs = competitions.map(competition => ({ competition, ...classificationLink(competition) }));
		if (new Set(tabs.map(tab => tab.segment)).size !== tabs.length) {
			throw new Error(`Duplicate classification route for ${season.seasonId}`);
		}
		const defaultTab = tabs.find(tab => tab.segment === 'amazonense') ?? tabs[0];
		return [{ season, tabs, defaultTab }];
	});
}
