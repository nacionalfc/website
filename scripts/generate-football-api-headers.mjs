import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';

const root = process.cwd();
const seasons = JSON.parse(await readFile(resolve(root, 'src/data/football/seasons.json'), 'utf8'));
const lines = [
	'/api/v1/football/seasons.json',
	'	Cache-Control: public, max-age=300, stale-while-revalidate=600',
];

for (const season of seasons) {
	const maxAge = season.status === 'completed' ? 86400 : 300;
	const staleWhileRevalidate = season.status === 'completed' ? 604800 : 600;
	lines.push(
		`/api/v1/football/seasons/${season.seasonId}/*`,
		`\tCache-Control: public, max-age=${maxAge}, stale-while-revalidate=${staleWhileRevalidate}`,
	);
}

await mkdir(resolve(root, 'dist'), { recursive: true });
await writeFile(resolve(root, 'dist/_headers'), `${lines.join('\n')}\n`);
