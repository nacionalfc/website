import type { APIRoute, GetStaticPaths } from 'astro';
import { getIndividualMatches, getSeasons } from '../../../../../../../lib/football';

export const prerender = true;
export const getStaticPaths: GetStaticPaths = () => getSeasons().flatMap(({ seasonId }) =>
	getIndividualMatches(seasonId).map(({ id }) => ({ params: { seasonId, matchId: id } })),
);
export const GET: APIRoute = ({ params }) => {
	const match = getIndividualMatches(params.seasonId!).find(({ id }) => id === params.matchId);
	return match ? Response.json(match) : new Response(null, { status: 404 });
};
