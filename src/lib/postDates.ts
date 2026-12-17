export function publicationTime(value: string) {
	return Date.parse(value.length === 10 ? value + 'T00:00:00-04:00' : value);
}

export function isArchived(value: string, now: number) {
	const year = Number(value.slice(0, 4)) + 1;
	const anniversary = year + value.slice(4).replace(/^-02-29/, '-02-28');
	return now >= publicationTime(anniversary);
}

export function formatEditorialDate(value: string) {
	return new Intl.DateTimeFormat('pt-BR', {
		dateStyle: 'short',
		timeStyle: value.length > 10 ? 'short' : undefined,
		timeZone: 'America/Manaus',
	}).format(publicationTime(value));
}
