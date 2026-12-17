import seasons from '../data/football/seasons.json';

export type Score = { home: number; away: number };

export type Stage = {
	id: string;
	type: 'group' | 'knockout';
	groups: { home: string; away: string } | null;
	round: number | null;
	leg: number | null;
};

export type Source = {
	type: 'manual' | 'official' | 'imported';
	reference: string | null;
	verified: boolean;
};

export type Season = {
	seasonId: string;
	name: string;
	startDate?: string | null;
	endDate?: string | null;
	status: 'upcoming' | 'active' | 'completed';
};

export type Team = {
	id: string;
	name: string;
	popularName?: string;
	slug: string;
	abbreviation?: string;
	crest: {
		small: string;
		medium: string;
		large: string;
	};
};

export type Competition = {
	id: string;
	seasonId: string;
	name: string;
	slug: string;
	format: 'league' | 'cup' | 'hybrid' | 'other';
	participantTeamIds: string[];
	resultsCoverage: 'upcoming' | 'partial' | 'complete';
	expectedMatchCount?: number;
	promotion?: { stageId: string; destination: string; reference: string };
	regulationsReference?: string;
	standings?: {
		groups?: Array<{ stageId: string; groupId: string; gamesPerTeam?: number; teamIds: string[] }>;
		points: { win: number; draw: number; loss: number };
		tieBreakers: Array<'wins' | 'goalDifference' | 'goalsFor' | 'goalsAgainst' | 'headToHead' | 'redCards' | 'yellowCards' | 'lottery'>;
	};
};

export type Venue = {
	name: string;
	city?: string;
	state?: string;
	country?: string;
} | null;

export type IndividualMatch = {
	id: string;
	slug?: string;
	seasonId: string;
	competitionId: string;
	stage: Stage;
	status: 'scheduled' | 'played' | 'postponed' | 'cancelled';
	date?: string | null;
	kickoff?: string | null;
	venue?: Venue;
	homeTeamId: string;
	awayTeamId: string;
	score: Score | null;
	penaltyShootout?: Score | null;
	source: Source;
};

type CompactResult = {
	date: string;
	status?: 'scheduled' | 'played';
	kickoff?: string | null;
	venue?: Venue;
	stage: Stage;
	homeTeamId: string;
	awayTeamId: string;
	score: Score | null;
	penaltyShootout: Score | null;
};

type ResultsSummary = {
	seasonId: string;
	competitionId: string;
	source: Source;
	results: CompactResult[];
};

export type CompetitionMatch = {
	id?: string;
	slug?: string;
	seasonId: string;
	competitionId: string;
	stage: Stage;
	status: 'scheduled' | 'played' | 'postponed' | 'cancelled';
	date: string | null;
	kickoff: string | null;
	venue: Venue;
	homeTeamId: string;
	awayTeamId: string;
	score: Score | null;
	penaltyShootout: Score | null;
	source: Source;
	hasIndividualRecord: boolean;
};

type Module<T> = Record<string, T>;

const seasonModules = import.meta.glob('../data/football/*/teams.json', { eager: true, import: 'default' }) as Module<Team[]>;
const competitionModules = import.meta.glob('../data/football/*/competitions.json', { eager: true, import: 'default' }) as Module<Competition[]>;
const individualMatchModules = import.meta.glob('../data/football/*/*.json', { eager: true, import: 'default' }) as Module<IndividualMatch>;
const resultsSummaryModules = import.meta.glob('../data/football/*/*-results.json', { eager: true, import: 'default' }) as Module<ResultsSummary>;

export function getSeasons(): Season[] {
	return seasons as Season[];
}

export function getTeams(seasonId: string): Team[] {
	const entry = Object.entries(seasonModules).find(([path]) => path.endsWith(`/${seasonId}/teams.json`));
	return entry?.[1] ?? [];
}

export function getCompetitions(seasonId: string): Competition[] {
	const entry = Object.entries(competitionModules).find(([path]) => path.endsWith(`/${seasonId}/competitions.json`));
	return entry?.[1] ?? [];
}

function isIndividualMatchPath(path: string): boolean {
	const filename = path.split('/').at(-1) ?? '';
	return /^\d{8}-.+-vs-.+\.json$/.test(filename) || /^tbd-[a-z0-9-]+\.json$/.test(filename);
}

export function getIndividualMatches(seasonId?: string): IndividualMatch[] {
	return Object.entries(individualMatchModules)
		.filter(([path]) => isIndividualMatchPath(path))
		.map(([, match]) => match)
		.filter((match) => seasonId === undefined || match.seasonId === seasonId);
}

export function getMatchById(seasonId: string, matchId: string): IndividualMatch | undefined {
	return getIndividualMatches(seasonId).find((match) => match.id === matchId);
}

export function getCompetitionBySlug(seasonId: string, competitionSlug: string): Competition | undefined {
	return getCompetitions(seasonId).find((competition) => competition.slug === competitionSlug);
}

/** Merges Nacional's individual match files with compact opponent results for a competition. */
export function getCompetitionMatches(seasonId: string, competitionId: string): CompetitionMatch[] {
	const individualMatches = getIndividualMatches(seasonId)
		.filter((match) => match.competitionId === competitionId)
		.map((match): CompetitionMatch => ({
			...match,
			date: match.date ?? null,
			kickoff: match.kickoff ?? null,
			venue: match.venue ?? null,
			penaltyShootout: match.penaltyShootout ?? null,
			hasIndividualRecord: true,
		}));

	const compactResults = Object.entries(resultsSummaryModules)
		.filter(([path]) => path.includes(`/${seasonId}/`))
		.map(([, summary]) => summary)
		.filter((summary) => summary.seasonId === seasonId && summary.competitionId === competitionId)
		.flatMap((summary) =>
			summary.results.map((result): CompetitionMatch => ({
				seasonId: summary.seasonId,
				competitionId: summary.competitionId,
				stage: result.stage,
				status: result.status ?? 'played',
				date: result.date,
				kickoff: result.kickoff ?? null,
				venue: result.venue ?? null,
				homeTeamId: result.homeTeamId,
				awayTeamId: result.awayTeamId,
				score: result.score,
				penaltyShootout: result.penaltyShootout,
				source: summary.source,
				hasIndividualRecord: false,
			})),
		);

	return [...individualMatches, ...compactResults].sort((a, b) => {
		const byDate = (a.date ?? '').localeCompare(b.date ?? '');
		if (byDate !== 0) return byDate;
		const byStage = a.stage.id.localeCompare(b.stage.id);
		if (byStage !== 0) return byStage;
		const byRound = (a.stage.round ?? 0) - (b.stage.round ?? 0);
		if (byRound !== 0) return byRound;
		return a.homeTeamId.localeCompare(b.homeTeamId);
	});
}

export function getResultCoverage(seasonId: string, competition: Competition) {
	const matches = getCompetitionMatches(seasonId, competition.id);
	return {
		status: competition.resultsCoverage,
		expectedMatchCount: competition.expectedMatchCount ?? null,
		matchCount: matches.length,
		resultCount: matches.filter((match) => match.status === 'played').length,
	};
}

export type StandingRow = {
	position: number;
	teamId: string;
	played: number;
	wins: number;
	draws: number;
	losses: number;
	goalsFor: number;
	goalsAgainst: number;
	goalDifference: number;
	points: number;
	positionResolved: boolean;
	unresolvedTieBreakers: string[];
};

export type StandingGroup = {
	complete: boolean;
	stageId: string;
	groupId: string;
	rows: StandingRow[];
};

type MutableStanding = Omit<StandingRow, 'position' | 'positionResolved' | 'unresolvedTieBreakers'>;
type TieBreakers = NonNullable<Competition['standings']>['tieBreakers'];
type Points = NonNullable<Competition['standings']>['points'];

function compareHeadToHead(
	firstTeamId: string,
	secondTeamId: string,
	group: StandingGroup,
	matches: CompetitionMatch[],
	points: Points,
): number {
	const headToHead = matches.filter((match) =>
		match.status === 'played' && match.score !== null && match.stage.id === group.stageId &&
		match.stage.groups?.home === group.groupId && match.stage.groups.away === group.groupId &&
		((match.homeTeamId === firstTeamId && match.awayTeamId === secondTeamId) ||
		 (match.homeTeamId === secondTeamId && match.awayTeamId === firstTeamId)),
	);
	const stats = new Map([[firstTeamId, { points: 0, goalsFor: 0, goalsAgainst: 0 }], [secondTeamId, { points: 0, goalsFor: 0, goalsAgainst: 0 }]]);
	for (const match of headToHead) {
		if (!match.score) continue;
		const home = stats.get(match.homeTeamId)!;
		const away = stats.get(match.awayTeamId)!;
		home.goalsFor += match.score.home;
		home.goalsAgainst += match.score.away;
		away.goalsFor += match.score.away;
		away.goalsAgainst += match.score.home;
		if (match.score.home > match.score.away) home.points += points.win;
		else if (match.score.home < match.score.away) away.points += points.win;
		else {
			home.points += points.draw;
			away.points += points.draw;
		}
	}
	const first = stats.get(firstTeamId)!;
	const second = stats.get(secondTeamId)!;
	return second.points - first.points ||
		(second.goalsFor - second.goalsAgainst) - (first.goalsFor - first.goalsAgainst) ||
		second.goalsFor - first.goalsFor;
}

function compareStandings(
	first: MutableStanding,
	second: MutableStanding,
	tieBreakers: TieBreakers,
	group: StandingGroup,
	matches: CompetitionMatch[],
	points: Points,
): number {
	if (first.points !== second.points) return second.points - first.points;
	for (const criterion of tieBreakers) {
		if (criterion === 'wins' && first.wins !== second.wins) return second.wins - first.wins;
		if (criterion === 'goalDifference' && first.goalDifference !== second.goalDifference) return second.goalDifference - first.goalDifference;
		if (criterion === 'goalsFor' && first.goalsFor !== second.goalsFor) return second.goalsFor - first.goalsFor;
		if (criterion === 'goalsAgainst' && first.goalsAgainst !== second.goalsAgainst) return first.goalsAgainst - second.goalsAgainst;
		if (criterion === 'headToHead') {
			const result = compareHeadToHead(first.teamId, second.teamId, group, matches, points);
			if (result !== 0) return result;
		}
	}
	return 0;
}

export function getCompetitionStandings(seasonId: string, competition: Competition): StandingGroup[] {
	return calculateStandings(competition, getCompetitionMatches(seasonId, competition.id));
}

export function calculateStandings(competition: Competition, matches: CompetitionMatch[]): StandingGroup[] {
	const rules = competition.standings;
	if (!rules) return [];
	const groups = new Map<string, Map<string, MutableStanding>>();
	const configuredOrder = new Map<string, Map<string, number>>();
	for (const configuredGroup of rules.groups ?? []) {
		const key = `${configuredGroup.stageId}:${configuredGroup.groupId}`;
		const rows = new Map<string, MutableStanding>();
		configuredGroup.teamIds.forEach((teamId, index) => {
			rows.set(teamId, {
				teamId,
				played: 0,
				wins: 0,
				draws: 0,
				losses: 0,
				goalsFor: 0,
				goalsAgainst: 0,
				goalDifference: 0,
				points: 0,
			});
			const order = configuredOrder.get(key) ?? new Map<string, number>();
			order.set(teamId, index);
			configuredOrder.set(key, order);
		});
		groups.set(key, rows);
	}
	for (const match of matches) {
		if (match.status !== 'played' || !match.score || match.stage.type !== 'group' || !match.stage.groups) continue;
		for (const side of ['home', 'away'] as const) {
			const teamId = side === 'home' ? match.homeTeamId : match.awayTeamId;
			const groupId = match.stage.groups[side];
			const key = `${match.stage.id}:${groupId}`;
			// Preseason display order must never break ties once the group starts.
			configuredOrder.delete(key);
			const rows = groups.get(key) ?? new Map<string, MutableStanding>();
			const row = rows.get(teamId) ?? { teamId, played: 0, wins: 0, draws: 0, losses: 0, goalsFor: 0, goalsAgainst: 0, goalDifference: 0, points: 0 };
			const goalsFor = match.score[side];
			const goalsAgainst = match.score[side === 'home' ? 'away' : 'home'];
			row.played += 1;
			row.goalsFor += goalsFor;
			row.goalsAgainst += goalsAgainst;
			if (goalsFor > goalsAgainst) {
				row.wins += 1;
				row.points += rules.points.win;
			} else if (goalsFor === goalsAgainst) {
				row.draws += 1;
				row.points += rules.points.draw;
			} else {
				row.losses += 1;
				row.points += rules.points.loss;
			}
			row.goalDifference = row.goalsFor - row.goalsAgainst;
			rows.set(teamId, row);
			groups.set(key, rows);
		}
	}

	return [...groups.entries()].map(([key, rows]) => {
		const separator = key.indexOf(':');
		const config = rules.groups?.find(g => `${g.stageId}:${g.groupId}` === key);
		const complete = config?.gamesPerTeam
			? rows.size === config.teamIds.length && [...rows.values()].every(row => row.played === config.gamesPerTeam)
			: competition.resultsCoverage === 'complete';
		const group = { complete, stageId: key.slice(0, separator), groupId: key.slice(separator + 1), rows: [] as StandingRow[] };
		const ordered = [...rows.values()].sort((first, second) => {
			const byConfiguredCriteria = compareStandings(first, second, rules.tieBreakers, group, matches, rules.points);
			const order = configuredOrder.get(key);
			const byConfiguredOrder = (order?.get(first.teamId) ?? Number.MAX_SAFE_INTEGER) - (order?.get(second.teamId) ?? Number.MAX_SAFE_INTEGER);
			return byConfiguredCriteria || byConfiguredOrder || first.teamId.localeCompare(second.teamId);
		});
		for (const [index, row] of ordered.entries()) {
			const tiedWithPrevious = index > 0 && compareStandings(ordered[index - 1], row, rules.tieBreakers, group, matches, rules.points) === 0;
			const tiedWithNext = index < ordered.length - 1 && compareStandings(row, ordered[index + 1], rules.tieBreakers, group, matches, rules.points) === 0;
			const unresolvedTieBreakers = tiedWithPrevious || tiedWithNext
				? rules.tieBreakers.filter((criterion) => criterion === 'redCards' || criterion === 'yellowCards' || criterion === 'lottery')
				: [];
			group.rows.push({
				...row,
				position: index + 1,
				positionResolved: unresolvedTieBreakers.length === 0,
				unresolvedTieBreakers,
			});
		}
		return group;
	}).sort((first, second) => first.stageId.localeCompare(second.stageId) || first.groupId.localeCompare(second.groupId));
}
