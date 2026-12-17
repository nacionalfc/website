import { readdir, readFile } from 'node:fs/promises';
import { basename, join, relative, resolve } from 'node:path';
import { z } from 'astro/zod';

const root = resolve('src/data/football');
const errors = [];

const identifier = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
const slug = identifier;

const seasonSchema = z
	.object({
		seasonId: identifier,
		name: z.string().trim().min(1),
		startDate: z.iso.date().nullable().optional(),
		endDate: z.iso.date().nullable().optional(),
		status: z.enum(['upcoming', 'active', 'completed']),
	})
	.strict()
	.superRefine((season, context) => {
		if (season.startDate && season.endDate && season.startDate > season.endDate) {
			context.addIssue({ code: 'custom', path: ['startDate'], message: 'must not be after endDate' });
		}
	});

const seasonCatalogSchema = z.array(seasonSchema).min(1).superRefine((seasons, context) => {
	const ids = seasons.map((season) => season.seasonId);
	if (new Set(ids).size !== ids.length) {
		context.addIssue({ code: 'custom', message: 'seasonId values must be unique' });
	}
});

const teamSchema = z
	.object({
		id: z.string().regex(/^[1-9][0-9]*$/).refine((id) => Number(id) >= 100, 'team IDs must be numeric strings starting at 100'),
		name: z.string().trim().min(1),
		popularName: z.string().trim().min(1).optional(),
		slug,
		abbreviation: z.string().trim().min(1).optional(),
		crest: z.object({
			small: z.string(),
			medium: z.string(),
			large: z.string(),
		}).strict(),
	})
	.strict();

const teamCatalogSchema = z.array(teamSchema).superRefine((teams, context) => {
	const ids = teams.map((team) => team.id);
	if (new Set(ids).size !== ids.length) {
		context.addIssue({ code: 'custom', message: 'team IDs must be unique within the season array' });
	}
	const slugs = teams.map((team) => team.slug);
	if (new Set(slugs).size !== slugs.length) {
		context.addIssue({ code: 'custom', message: 'team slugs must be unique within the season array' });
	}
});

const standingsSchema = z
	.object({
		groups: z
			.array(
				z
					.object({
						stageId: identifier,
						groupId: z.string().trim().min(1),
						gamesPerTeam: z.number().int().positive().optional(),
						teamIds: z.array(identifier).min(1),
					})
					.strict(),
			)
			.optional(),
		points: z
			.object({
				win: z.number().int().nonnegative(),
				draw: z.number().int().nonnegative(),
				loss: z.number().int().nonnegative(),
			})
			.strict(),
		tieBreakers: z
			.array(z.enum(['wins', 'goalDifference', 'goalsFor', 'goalsAgainst', 'headToHead', 'redCards', 'yellowCards', 'lottery']))
			.min(1),
	})
	.strict()
	.superRefine((standings, context) => {
		const groups = standings.groups ?? [];
		const groupKeys = groups.map(({ stageId, groupId }) => `${stageId}:${groupId}`);
		if (new Set(groupKeys).size !== groupKeys.length) {
			context.addIssue({ code: 'custom', path: ['groups'], message: 'stageId/groupId combinations must be unique' });
		}
		for (const [index, group] of groups.entries()) {
			if (new Set(group.teamIds).size !== group.teamIds.length) {
				context.addIssue({ code: 'custom', path: ['groups', index, 'teamIds'], message: 'must not contain duplicates' });
			}
		}
		if (new Set(standings.tieBreakers).size !== standings.tieBreakers.length) {
			context.addIssue({ code: 'custom', path: ['tieBreakers'], message: 'must not contain duplicates' });
		}
	});

const competitionSchema = z
	.object({
		id: identifier,
		seasonId: identifier,
		name: z.string().trim().min(1),
		slug,
		format: z.enum(['league', 'cup', 'hybrid', 'other']),
		participantTeamIds: z.array(identifier).min(1),
		resultsCoverage: z.enum(['upcoming', 'partial', 'complete']),
		expectedMatchCount: z.number().int().positive().optional(),
		promotion: z.object({ stageId: identifier, destination: z.string().trim().min(1), reference: z.url() }).strict().optional(),
		regulationsReference: z.url().optional(),
		standings: standingsSchema.optional(),
	})
	.strict()
	.superRefine((competition, context) => {
		if (new Set(competition.participantTeamIds).size !== competition.participantTeamIds.length) {
			context.addIssue({ code: 'custom', path: ['participantTeamIds'], message: 'must not contain duplicates' });
		}
		for (const [groupIndex, group] of (competition.standings?.groups ?? []).entries()) {
			for (const teamId of group.teamIds) {
				if (!competition.participantTeamIds.includes(teamId)) {
					context.addIssue({ code: 'custom', path: ['standings', 'groups', groupIndex, 'teamIds'], message: `team "${teamId}" is not a participant in this competition` });
				}
			}
		}
	});

const competitionCatalogSchema = z.array(competitionSchema).superRefine((competitions, context) => {
	const ids = competitions.map((competition) => competition.id);
	if (new Set(ids).size !== ids.length) {
		context.addIssue({ code: 'custom', message: 'competition IDs must be unique within the season array' });
	}
});

const scoreSchema = z
	.object({
		home: z.number().int().nonnegative(),
		away: z.number().int().nonnegative(),
	})
	.strict();

const stageSchema = z
	.object({
		id: identifier,
		type: z.enum(['group', 'knockout']),
		groups: z.object({ home: z.string().trim().min(1), away: z.string().trim().min(1) }).strict().nullable(),
		round: z.number().int().positive().nullable(),
		leg: z.number().int().positive().nullable(),
	})
	.strict()
	.superRefine((stage, context) => {
		if (stage.type === 'group' && (stage.groups === null || stage.round === null || stage.leg !== null)) {
			context.addIssue({ code: 'custom', path: ['groups'], message: 'home and away groups and a round are required, and leg must be null, for group-stage matches' });
		}
		if (stage.type === 'knockout' && (stage.groups !== null || stage.round !== null)) {
			context.addIssue({ code: 'custom', path: ['groups'], message: 'groups and round must be null for knockout matches' });
		}
	});

const venueSchema = z
	.object({
		name: z.string().trim().min(1),
		city: z.string().trim().min(1).optional(),
		state: z.string().trim().min(1).optional(),
		country: z.string().trim().min(1).optional(),
	})
	.strict();

const sourceSchema = z
	.object({
		type: z.enum(['manual', 'official', 'imported']),
		reference: z.string().trim().min(1).nullable(),
		verified: z.boolean(),
	})
	.strict()
	.superRefine((source, context) => {
		if (source.verified && source.reference === null) {
			context.addIssue({ code: 'custom', path: ['reference'], message: 'is required when source is verified' });
		}
	});

const matchSchema = z
	.object({
		id: identifier,
		slug: slug.optional(),
		seasonId: identifier,
		competitionId: identifier,
		stage: stageSchema,
		status: z.enum(['scheduled', 'played', 'postponed', 'cancelled']),
		date: z.iso.date().nullable().optional(),
		kickoff: z.iso.datetime({ offset: true }).nullable().optional(),
		venue: venueSchema.nullable().optional(),
		homeTeamId: identifier,
		awayTeamId: identifier,
		score: scoreSchema.nullable(),
		penaltyShootout: scoreSchema.nullable().optional(),
		source: sourceSchema,
	})
	.strict()
	.superRefine((match, context) => {
		const date = match.date ?? null;
		const kickoff = match.kickoff ?? null;
		const penaltyShootout = match.penaltyShootout ?? null;
		if (kickoff !== null && date === null) {
			context.addIssue({ code: 'custom', path: ['date'], message: 'is required when kickoff is set' });
		}
		if (match.homeTeamId === match.awayTeamId) {
			context.addIssue({ code: 'custom', path: ['awayTeamId'], message: 'must differ from homeTeamId' });
		}
		if (match.status === 'played' && match.score === null) {
			context.addIssue({ code: 'custom', path: ['score'], message: 'is required for a played match' });
		}
		if (match.status !== 'played' && match.score !== null) {
			context.addIssue({ code: 'custom', path: ['score'], message: 'must be null unless status is played' });
		}
		if (match.status !== 'played' && penaltyShootout !== null) {
			context.addIssue({ code: 'custom', path: ['penaltyShootout'], message: 'must be null unless status is played' });
		}
		if (penaltyShootout !== null && penaltyShootout.home === penaltyShootout.away) {
			context.addIssue({ code: 'custom', path: ['penaltyShootout'], message: 'must identify a winner' });
		}
	});

const compactResultSchema = z
	.object({
		date: z.iso.date(),
		status: z.enum(['scheduled', 'played']).default('played'),
		kickoff: z.iso.datetime({ offset: true }).nullable().default(null),
		venue: venueSchema.nullable().default(null),
		stage: stageSchema,
		homeTeamId: identifier,
		awayTeamId: identifier,
		score: scoreSchema.nullable(),
		penaltyShootout: scoreSchema.nullable(),
	})
	.strict()
	.superRefine((result, context) => {
		if (result.homeTeamId === result.awayTeamId) {
			context.addIssue({ code: 'custom', path: ['awayTeamId'], message: 'must differ from homeTeamId' });
		}
		if (result.status === 'played' && result.score === null) {
			context.addIssue({ code: 'custom', path: ['score'], message: 'is required for a played match' });
		}
		if (result.status === 'scheduled' && (result.score !== null || result.penaltyShootout !== null)) {
			context.addIssue({ code: 'custom', path: ['score'], message: 'score and penaltyShootout must be null for a scheduled match' });
		}
		if (result.penaltyShootout !== null && result.penaltyShootout.home === result.penaltyShootout.away) {
			context.addIssue({ code: 'custom', path: ['penaltyShootout'], message: 'must identify a winner' });
		}
	});

const competitionResultsSchema = z
	.object({
		seasonId: identifier,
		competitionId: identifier,
		source: sourceSchema,
		results: z.array(compactResultSchema),
	})
	.strict();

function report(file, message) {
	errors.push(`${relative(process.cwd(), file)}: ${message}`);
}

async function jsonFiles(directory) {
	try {
		const entries = await readdir(directory, { withFileTypes: true });
		const files = await Promise.all(
			entries.map(async (entry) => {
				const path = join(directory, entry.name);
				if (entry.isDirectory()) return jsonFiles(path);
				return entry.isFile() && entry.name.endsWith('.json') ? [path] : [];
			}),
		);
		return files.flat();
	} catch (error) {
		if (error.code === 'ENOENT') return [];
		throw error;
	}
}

async function readJson(file, schema) {
	let value;
	try {
		value = JSON.parse(await readFile(file, 'utf8'));
	} catch (error) {
		report(file, `invalid JSON (${error.message})`);
		return null;
	}
	const parsed = schema.safeParse(value);
	if (!parsed.success) {
		for (const issue of parsed.error.issues) {
			const path = issue.path.length > 0 ? `${issue.path.join('.')}: ` : '';
			report(file, `${path}${issue.message}`);
		}
		return null;
	}
	return parsed.data;
}

function checkUnique(records, key, label) {
	const seen = new Map();
	for (const record of records) {
		const value = record.value[key];
		if (seen.has(value)) {
			report(record.file, `duplicate ${label} "${value}" (also in ${relative(process.cwd(), seen.get(value))})`);
		} else {
			seen.set(value, record.file);
		}
	}
}

const seasonFile = join(root, 'seasons.json');
const seasons = (await readJson(seasonFile, seasonCatalogSchema)) ?? [];

const teamIdsBySeason = new Map();
const teamsBySeason = new Map();
const teamSlugById = new Map();
const competitions = [];
const competitionsBySeason = new Map();
const matches = [];
const compactResults = [];
const resultsFilesByCompetition = new Map();

for (const season of seasons) {
	const seasonDir = join(root, season.seasonId);
	const teamsFile = join(seasonDir, 'teams.json');
	const competitionsFile = join(seasonDir, 'competitions.json');
	const teams = await readJson(teamsFile, teamCatalogSchema);
	if (teams) {
		teamIdsBySeason.set(season.seasonId, new Set(teams.map((team) => team.id)));
		teamsBySeason.set(season.seasonId, new Map(teams.map((team) => [team.id, team])));
		for (const team of teams) {
			const existingSlug = teamSlugById.get(team.id);
			if (existingSlug !== undefined && existingSlug !== team.slug) {
				report(teamsFile, `team ID "${team.id}" is already assigned to slug "${existingSlug}" in another season`);
			} else {
				teamSlugById.set(team.id, team.slug);
			}
		}
	}

	const entries = await readJson(competitionsFile, competitionCatalogSchema);
	if (entries) {
		competitionsBySeason.set(season.seasonId, entries);
		for (const value of entries) {
			const record = { file: competitionsFile, value };
			competitions.push(record);
			if (value.seasonId !== season.seasonId) report(competitionsFile, `competition "${value.id}" seasonId must match its directory "${season.seasonId}"`);
			const teamIds = teamIdsBySeason.get(season.seasonId) ?? new Set();
			for (const teamId of value.participantTeamIds) {
				if (!teamIds.has(teamId)) report(competitionsFile, `competition "${value.id}" references unknown season team "${teamId}"`);
			}
		}
	}

	const competitionByIdForSeason = new Map((entries ?? []).map((competition) => [competition.id, competition]));
	for (const file of await jsonFiles(seasonDir)) {
		if (file === teamsFile || file === competitionsFile) continue;
		if (relative(seasonDir, file).includes('/')) {
			report(file, 'season records must be directly in the season directory');
			continue;
		}
		if (basename(file).endsWith('-results.json')) {
			const summary = await readJson(file, competitionResultsSchema);
			if (!summary) continue;
			const competition = competitionByIdForSeason.get(summary.competitionId);
			if (summary.seasonId !== season.seasonId) report(file, `results seasonId must match directory "${season.seasonId}"`);
			if (!competition) {
				report(file, `unknown competitionId "${summary.competitionId}" in season ${season.seasonId}`);
			} else if (basename(file) !== `${competition.slug}-results.json`) {
				report(file, 'results filename must match its competition slug');
			}
			const summaryKey = `${summary.seasonId}:${summary.competitionId}`;
			if (resultsFilesByCompetition.has(summaryKey)) {
				report(file, `only one compact results file is allowed per season and competition (also in ${relative(process.cwd(), resultsFilesByCompetition.get(summaryKey))})`);
			} else {
				resultsFilesByCompetition.set(summaryKey, file);
			}
			const teamIds = teamIdsBySeason.get(summary.seasonId) ?? new Set();
			for (const result of summary.results) {
				compactResults.push({ file, value: { ...result, seasonId: summary.seasonId, competitionId: summary.competitionId, source: summary.source } });
				for (const key of ['homeTeamId', 'awayTeamId']) {
					if (!teamIds.has(result[key])) report(file, `unknown ${key} "${result[key]}" in season ${summary.seasonId}`);
					if (competition && !competition.participantTeamIds.includes(result[key])) report(file, `${key} "${result[key]}" is not registered for competition "${summary.competitionId}"`);
				}
				if (result.homeTeamId === '100' || result.awayTeamId === '100') report(file, 'compact result rows are reserved for matches not involving Nacional FC (team ID "100")');
			}
			continue;
		}

		const match = await readJson(file, matchSchema);
		if (!match) continue;
		matches.push({ file, value: match });
		if (match.seasonId !== season.seasonId) report(file, `match seasonId must match directory "${season.seasonId}"`);
		const teamIds = teamIdsBySeason.get(match.seasonId) ?? new Set();
		const seasonTeams = teamsBySeason.get(match.seasonId) ?? new Map();
		for (const key of ['homeTeamId', 'awayTeamId']) {
			if (!teamIds.has(match[key])) report(file, `unknown ${key} "${match[key]}" in season ${match.seasonId}`);
		}
		const competition = competitionByIdForSeason.get(match.competitionId);
		if (!competition) {
			report(file, `unknown competitionId "${match.competitionId}" in season ${match.seasonId}`);
		} else {
			for (const key of ['homeTeamId', 'awayTeamId']) {
				if (!competition.participantTeamIds.includes(match[key])) report(file, `${key} "${match[key]}" is not registered for competition "${match.competitionId}"`);
			}
		}
		if (match.homeTeamId !== '100' && match.awayTeamId !== '100') report(file, 'individual match files are reserved for matches involving Nacional FC (team ID "100")');
		const expectedFilename = match.date
			? `${match.date.replaceAll('-', '')}-${seasonTeams.get(match.homeTeamId)?.slug}-vs-${seasonTeams.get(match.awayTeamId)?.slug}.json`
			: `tbd-${match.id}.json`;
		if (basename(file) !== expectedFilename) report(file, `match filename must be "${expectedFilename}"`);
	}
}

const seasonDirectories = await readdir(root, { withFileTypes: true });
const knownSeasonDirectories = new Set(seasons.map((season) => season.seasonId));
for (const entry of seasonDirectories) {
	if (entry.isDirectory() && !knownSeasonDirectories.has(entry.name)) report(join(root, entry.name), `unknown season directory "${entry.name}"`);
}

checkUnique(competitions, 'id', 'competition ID');

const combinedResults = [...matches, ...compactResults];
const seenResults = new Map();
for (const { file, value } of combinedResults) {
	if (value.penaltyShootout && value.score) {
		if (value.stage.leg === 2) {
			const firstLeg = combinedResults.find(({ value: other }) =>
				other.seasonId === value.seasonId && other.competitionId === value.competitionId &&
				other.stage.id === value.stage.id && other.stage.leg === 1 &&
				other.homeTeamId === value.awayTeamId && other.awayTeamId === value.homeTeamId
			)?.value.score;
			if (!firstLeg || firstLeg.away + value.score.home !== firstLeg.home + value.score.away) {
				report(file, 'a second-leg penalty shootout requires a tied aggregate score');
			}
		} else if (value.stage.leg !== null || value.score.home !== value.score.away) {
			report(file, 'a single-match penalty shootout requires a tied score and no leg number');
		}
	}
	const fingerprint = [value.seasonId, value.competitionId, value.date ?? '', value.stage.id, value.stage.round ?? '', value.stage.leg ?? '', value.homeTeamId, value.awayTeamId].join('|');
	if (seenResults.has(fingerprint)) {
		report(file, `duplicate match result (also recorded in ${relative(process.cwd(), seenResults.get(fingerprint))})`);
	} else {
		seenResults.set(fingerprint, file);
	}
}

for (const { value: competition } of competitions) {
	if (competition.resultsCoverage === 'complete' && competition.expectedMatchCount === undefined) {
		report(competitions.find(({ value }) => value.id === competition.id).file, `competition "${competition.id}" declares complete coverage without expectedMatchCount`);
	}
	const competitionRecords = combinedResults.filter(({ value }) => value.competitionId === competition.id);
	if (competition.expectedMatchCount !== undefined) {
		const actual = competitionRecords.length;
		if (actual > competition.expectedMatchCount) {
			const file = competitions.find(({ value }) => value.id === competition.id).file;
			report(file, `competition "${competition.id}" expects at most ${competition.expectedMatchCount} matches but has ${actual}`);
		} else if (competition.resultsCoverage === 'complete' && competitionRecords.filter(({ value }) => value.status === 'played').length !== competition.expectedMatchCount) {
			const file = competitions.find(({ value }) => value.id === competition.id).file;
			const played = competitionRecords.filter(({ value }) => value.status === 'played').length;
			report(file, `competition "${competition.id}" declares complete coverage with ${played} played results for ${competition.expectedMatchCount} expected matches`);
		}
	}
	if (competition.resultsCoverage === 'upcoming') {
		const actual = competitionRecords.filter(({ value }) => value.status === 'played').length;
		if (actual > 0) {
			const file = competitions.find(({ value }) => value.id === competition.id).file;
			report(file, `competition "${competition.id}" has ${actual} played results but is marked upcoming`);
		}
	}
	if (competition.resultsCoverage === 'partial') {
		const actual = competitionRecords.filter(({ value }) => value.status === 'played').length;
		if (actual === 0) {
			const file = competitions.find(({ value }) => value.id === competition.id).file;
			report(file, `competition "${competition.id}" has no results; use upcoming coverage`);
		}
	}
}

checkUnique(matches, 'id', 'match ID');
checkUnique(matches.filter(({ value }) => value.slug), 'slug', 'match slug');

if (errors.length > 0) {
	console.error(`Football data validation failed with ${errors.length} error(s):`);
	for (const error of errors) console.error(`- ${error}`);
	process.exitCode = 1;
} else {
	console.log('Football data validation passed.');
}
