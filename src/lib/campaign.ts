import { getCompetitionMatches, type Competition, type Score } from './football';

const phases: Record<string, string> = {
	'second-phase': '2ª fase', 'third-phase': '3ª fase', 'round-of-16': 'Oitavas de final',
	quarterfinal: 'Quartas de final', semifinal: 'Semifinal', 'promotion-playoff': 'Repescagem',
	'overall-final': 'Final', 'first-turn-semifinal': 'Semifinal', 'first-turn-final': 'Final',
	'second-turn-playoff': 'Playoff', 'second-turn-semifinal': 'Semifinal', 'second-turn-final': 'Final',
};

export function turn(stage: string) {
	return stage.startsWith('first-turn-') ? '1º turno' : stage.startsWith('second-turn-') ? '2º turno' : '';
}

export function getCampaign(competition: Competition) {
	const matches = getCompetitionMatches(competition.seasonId, competition.id)
		.filter(m => m.hasIndividualRecord && m.stage.type === 'knockout' && m.status === 'played');
	const ties = new Map<string, typeof matches>();
	for (const match of matches) {
		const opponent = match.homeTeamId === '100' ? match.awayTeamId : match.homeTeamId;
		const key = match.stage.id + ':' + opponent;
		const legs = ties.get(key) ?? [];
		legs.push(match);
		ties.set(key, legs);
	}
	const rounds = [...ties.values()].map(legs => {
		const stage = legs[0].stage.id;
		const opponent = legs[0].homeTeamId === '100' ? legs[0].awayTeamId : legs[0].homeTeamId;
		const aggregate = [0, 0];
		let penalties: number[] | null = null;
		for (const match of legs) {
			const orient = (score: Score) => match.homeTeamId === '100'
				? [score.home, score.away] : [score.away, score.home];
			const [scored, conceded] = orient(match.score!);
			aggregate[0] += scored;
			aggregate[1] += conceded;
			if (match.penaltyShootout) penalties = orient(match.penaltyShootout);
		}
		const [ours, theirs] = penalties ?? aggregate;
		const decided = legs[0].stage.leg === null || legs.length === 2;
		return { stage, label: phases[stage] ?? stage, turn: turn(stage), legs, opponent, aggregate,
			won: decided && ours !== theirs ? ours > theirs : null };
	});
	const last = rounds.at(-1);
	let summary = '';
	if (last && last.won !== null) {
		if (last.stage === 'overall-final') summary = last.won ? 'Campeão' : 'Vice-campeão';
		else if (last.won && competition.promotion?.stageId === last.stage) summary = competition.promotion.destination;
		else if (!last.won) summary = 'Eliminado na ' + last.label.toLowerCase();
	}
	return { rounds, summary };
}
