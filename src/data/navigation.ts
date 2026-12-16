export const primaryNavigation = [
	{ type: 'link', key: 'home', label: 'Início', href: '/', activePath: '/' },
	{ type: 'link', key: 'news', label: 'Notícias', href: '/noticias/', activePath: '/noticias/' },
	{ type: 'link', key: 'calendar', label: 'Calendário', href: '/calendario/', activePath: '/calendario/' },
	{ type: 'link', key: 'results', label: 'Resultados', href: '/resultados/', activePath: '/resultados/' },
	{ type: 'link', key: 'standings', label: 'Classificação', href: '/classificacao/', activePath: '/classificacao/' },
	{ type: 'page', key: 'squad', label: 'Elenco', pageId: 'elenco' },
	{ type: 'dropdown', key: 'club', label: 'Clube', pagePrefix: 'clube/' },
	// { type: 'dropdown', key: 'history', label: 'História', pagePrefix: 'historia/' },
] as const;
