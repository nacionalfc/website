import type { APIRoute } from 'astro';
import { getSeasons } from '../../../../lib/football';

export const prerender = true;
export const GET: APIRoute = () => Response.json(getSeasons());
