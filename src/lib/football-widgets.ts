import {
	getCompetitionMatches,
	getCompetitionStandings,
	getCompetitions,
	getResultCoverage,
	getSeasons,
	getTeams,
	type Competition,
	type CompetitionMatch,
	type Season,
	type StandingGroup,
	type StandingRow,
	type Team,
} from './football';

const NACIONAL_TEAM_ID = '100';

export type FeaturedFootballMatch = {
	season: Season;
	competition: Competition;
	match: CompetitionMatch;
	teams: Team[];
};

function getNationalMatches(status: 'scheduled' | 'played'): FeaturedFootballMatch[] {
	return getSeasons().flatMap((season) =>
		getCompetitions(season.seasonId).flatMap((competition) =>
			getCompetitionMatches(season.seasonId, competition.id)
				.filter((match) =>
					match.status === status &&
					(match.homeTeamId === NACIONAL_TEAM_ID || match.awayTeamId === NACIONAL_TEAM_ID),
				)
				.map((match) => ({
					season,
					competition,
					match,
					teams: getTeams(season.seasonId),
				})),
		),
	);
}

function getMatchTime(match: CompetitionMatch): number {
	if (match.kickoff) return Date.parse(match.kickoff);
	if (match.date) return Date.parse(`${match.date}T00:00:00-04:00`);
	return Number.MAX_SAFE_INTEGER;
}

export function getNextNationalMatch(): FeaturedFootballMatch | undefined {
	return getNationalMatches('scheduled').sort((first, second) => getMatchTime(first.match) - getMatchTime(second.match))[0];
}

export function getLatestNationalResult(): FeaturedFootballMatch | undefined {
	return getNationalMatches('played').sort((first, second) => getMatchTime(second.match) - getMatchTime(first.match))[0];
}

export type ClassificationPreview = {
	season: Season;
	competition: Competition;
	coverageStatus: ReturnType<typeof getResultCoverage>['status'];
	group: StandingGroup;
	rows: StandingRow[];
	teams: Team[];
};

export function getNationalClassificationPreview(competitionId?: string): ClassificationPreview | undefined {
	const selectedCompetitionId = competitionId ?? getNextNationalMatch()?.competition.id;
	const seasons = [...getSeasons()].sort((first, second) => second.seasonId.localeCompare(first.seasonId));
	for (const season of seasons) {
		for (const competition of getCompetitions(season.seasonId)) {
			if (selectedCompetitionId && competition.id !== selectedCompetitionId) continue;
			if (!competition.standings?.groups?.some((group) => group.teamIds.includes(NACIONAL_TEAM_ID))) continue;
			const group = getCompetitionStandings(season.seasonId, competition)
				.find((candidate) => candidate.rows.some((row) => row.teamId === NACIONAL_TEAM_ID));
			if (!group) continue;

			const nationalRow = group.rows.find((row) => row.teamId === NACIONAL_TEAM_ID)!;
			const selectedRows = group.rows.slice(0, 4);
			if (!selectedRows.some((row) => row.teamId === NACIONAL_TEAM_ID)) {
				selectedRows.splice(3, 1, nationalRow);
				selectedRows.sort((first, second) => first.position - second.position);
			}

			return {
				season,
				competition,
				coverageStatus: getResultCoverage(season.seasonId, competition).status,
				group,
				rows: selectedRows,
				teams: getTeams(season.seasonId),
			};
		}
	}
}
