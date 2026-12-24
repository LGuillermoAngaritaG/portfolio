import { error } from '@sveltejs/kit';
import { apps, type Lang } from '$lib/site';

export const entries = () =>
	apps.flatMap(({ id, type }) =>
		([undefined, 'es'] as const).map((lang) => ({
			lang,
			type: type ?? ('projects' as const),
			slug: id
		}))
	);

export const load = ({ params }) => {
	const at = apps.findIndex(
		(app) => app.id === params.slug && (app.type ?? 'projects') === params.type
	);
	if (at < 0) error(404);
	return { lang: (params.lang ?? 'en') as Lang, app: apps[at], next: apps[(at + 1) % apps.length] };
};
