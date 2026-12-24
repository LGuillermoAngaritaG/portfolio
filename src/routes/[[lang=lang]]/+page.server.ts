import { startState } from '$lib/start';
import type { Lang } from '$lib/site';

export const entries = () => [{ lang: undefined }, { lang: 'es' }];

export const load = async ({ params }) => {
	const lang: Lang = params.lang ?? 'en';
	return { lang, answers: await startState(lang) };
};
