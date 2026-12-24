import { listed, measure, numbers, type Both } from './site';
import { TEXT } from './text';
import { SITE, data, email, lines, links, moment, name, plain, section } from './career';

type Fact = [string, string | 0] | [string, string | 0, 1];

const both = (en: string, es: string, small = false): Fact =>
	small ? [en, numbers(es, 'es'), 1] : [en, numbers(es, 'es')];

/** Everything the answers can say: the same data that the pages show, and nothing else. */
export function facts() {
	const items: Record<string, unknown>[] = [];
	const add = (kind: string, title: string, url: string, said: Fact[], more: object = {}) =>
		items.push({
			kind,
			title: plain(title),
			url: `${SITE}/${url}`,
			facts: said,
			tags: [],
			...more
		});
	const pairs = (entry: Record<string, unknown>, field: string) => {
		const es = lines(String(entry[`${field}_es`] ?? ''));
		return lines(String(entry[field] ?? '')).map((line, i) => both(line, es[i] ?? line));
	};
	const dated = (entry: { date?: string; keywords?: string[]; link?: string }) => {
		const [from, to] = String(entry.date).split(' - ');
		return {
			date: String(entry.date),
			from: moment(from),
			to: moment(to ?? from),
			tags: entry.keywords ?? [],
			...(entry.link ? { site: entry.link } : {})
		};
	};

	const { settings } = data;
	const sentences = (value: string) => plain(value).split(/(?<=\.)\s+(?=[A-ZÁÉÍÓÚÑ])/);
	const spanish = sentences(settings.bio_es);
	// Where, and in which languages: the last sentence beside the address.
	const last = (['en', 'es'] as const).map((lang) => sentences(TEXT[lang].contactText).at(-1)!) as [
		string,
		string
	];
	add(
		'profile',
		name,
		'',
		[
			both(settings.title, settings.title_es),
			...sentences(settings.bio).map((line, i) => both(line, spanish[i] ?? line)),
			both(...last)
		],
		{ tags: settings.expertises }
	);
	for (const job of section('Experience'))
		add('experience', job.title, '#experience', pairs(job, 'description'), {
			...dated(job),
			...(job.title_es ? { title_es: job.title_es } : {})
		});

	const first = ['quire-writer', 'la-cuadra', 'web-editor'];
	for (const app of [...listed].sort(
		(a, b) => Number(first.includes(b.id)) - Number(first.includes(a.id))
	)) {
		const release = app.catalog?.release;
		const built = app.catalog?.caseStudy;
		const access: Both = app.source
			? app.catalog?.source.license
				? {
						en: `Open source · ${app.catalog.source.license}.`,
						es: `Código abierto · ${app.catalog.source.license}.`
					}
				: { en: 'Public source, without a license.', es: 'Código público, sin licencia.' }
			: { en: 'Private source.', es: 'Código privado.' };
		add(
			app.type === 'games' ? 'game' : 'project',
			app.name,
			app.path,
			[
				both(app.say.en, app.say.es),
				...(app.catalog ? [both(app.catalog.en.description, app.catalog.es.description)] : []),
				...(app.decision.en ? [both(app.decision.en, app.decision.es)] : []),
				...app.numbers.map((line): Fact => {
					const said = (lang: 'en' | 'es', of: string) =>
						`${line[lang]}: ${line.before ? `${measure(line.before, lang)} ${of} ` : ''}${measure(line.now, lang)} (${numbers(line.how[lang], lang)}).`;
					return [said('en', '→'), said('es', '→')];
				}),
				...(built?.en.built ? [both(built.en.built, built.es.built)] : []),
				...(app.not?.en ?? []).map((line, i) => both(line, app.not!.es[i], true)),
				...(built?.en.limitation ? [both(built.en.limitation, built.es.limitation, true)] : []),
				both(access.en, access.es, true),
				...(app.catalog?.platforms ?? []).map(({ en, es }) => both(`${en}.`, `${es}.`, true)),
				...(app.online
					? []
					: [
							both(
								'The new version is not published yet.',
								'La versión nueva todavía no está publicada.',
								true
							)
						])
			],
			{
				id: app.id,
				group: app.group,
				first: first.includes(app.id),
				tags: [...new Set([...app.tags, ...(app.catalog?.tags ?? [])])],
				names: app.catalog?.aliases ?? [],
				...(app.name_es ? { title_es: app.name_es } : {}),
				...(app.url ? { site: app.url } : {}),
				...(release
					? { release: [release.version, release.date, moment(release.date), release.url] }
					: {})
			}
		);
	}

	for (const group of section('Skills'))
		add('skill', group.name, '#skills', [[group.skills!.join(', '), 0]], {
			tags: group.skills,
			title_es: group.name_es
		});
	for (const paper of section('Certifications'))
		add('certification', paper.title, '#certifications', [], dated(paper));
	for (const degree of section('Education'))
		add('education', degree.title, '#education', pairs(degree, 'description'), {
			...dated(degree),
			title_es: degree.title_es
		});
	for (const paper of section('Publications'))
		add(
			'publication',
			paper.title,
			'#publications',
			[[lines(paper.description).join(' · '), 0]],
			dated(paper)
		);

	return {
		name,
		url: SITE,
		contacts: [
			['Email', `mailto:${email}`],
			...links.map((item) => [item.name, item.link]),
			['CV', `${SITE}/cv/`]
		],
		items
	};
}
