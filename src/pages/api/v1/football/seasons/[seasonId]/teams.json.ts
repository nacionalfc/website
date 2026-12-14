import type { APIRoute, GetStaticPaths } from 'astro';
import { getSeasons, getTeams } from '../../../../../../lib/football';

export const prerender = true;
export const getStaticPaths: GetStaticPaths = () => getSeasons().map(({ seasonId }) => ({ params: { seasonId } }));
export const GET: APIRoute = ({ params }) => Response.json(getTeams(params.seasonId!));
