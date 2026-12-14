import type { APIRoute, GetStaticPaths } from 'astro';
import { getCompetitionBySlug, getCompetitionStandings, getCompetitions, getResultCoverage, getSeasons } from '../../../../../../../../lib/football';

export const prerender = true;
export const getStaticPaths: GetStaticPaths = () => getSeasons().flatMap(({ seasonId }) =>
	getCompetitions(seasonId).map(({ slug }) => ({ params: { seasonId, competitionSlug: slug } })),
);
export const GET: APIRoute = ({ params }) => {
	const seasonId = params.seasonId!;
	const competition = getCompetitionBySlug(seasonId, params.competitionSlug!);
	if (!competition) return new Response(null, { status: 404 });
	return Response.json({ seasonId, competitionId: competition.id, ...getResultCoverage(seasonId, competition), groups: getCompetitionStandings(seasonId, competition) });
};
