import { existsSync, openSync, readFileSync, readSync, closeSync } from 'node:fs';
import * as yaml from 'js-yaml';
import catalog from '../content/data/canonical-projects.json';
import { isPublished } from './publication';

export type Lang = 'en' | 'es';
export type Both<T = string> = { en: T; es: T };
export type Paper = 'cielo' | 'marino' | 'hueso' | 'salvia' | 'ocre' | 'noche' | 'teja';
export type Group = 'agents' | 'data' | 'voice' | 'daily' | 'dev' | 'games';

interface Measure extends Both {
	before?: string;
	now: string;
	how: Both;
}

/** One entry of apps.yaml. */
interface Story {
	id: string;
	name: string;
	name_es?: string;
	type?: 'games';
	paper: Paper;
	group: Group;
	tags: string[];
	say: Both;
	today?: Both;
	alt?: Both;
	problem: Both;
	decision: Both;
	numbers: Measure[];
	race?: [number, number];
	not?: Both<string[]>;
	/** Shown larger in the list. */
	strong?: boolean;
	/** The id of the app that this one became a part of. It keeps its page but leaves the list. */
	part_of?: string;
	open?: string;
	source?: string;
}

interface CatalogEntry {
	id: string;
	name: string;
	aliases?: string[];
	category: string;
	publication?: string;
	featured?: boolean;
	tags: string[];
	urls: { canonical: string; source?: string; downloads?: string; page?: string; docs?: string };
	source: { visibility: string; license: string | null; licenseEvidence?: string };
	platforms: Both[];
	release?: { version: string; date: string; url: string };
	en: { description: string };
	es: { description: string };
	caseStudy?: Both<{ problem: string; built: string; decision: string; limitation: string }>;
}

export interface App extends Story {
	type: 'games';
	path: string;
	/** What people can open today: this version, its code, an older one, only older code, or nothing. */
	state: 'online' | 'open' | 'older' | 'code' | 'none';
	/** Never "online" without an address to open. */
	online: boolean;
	url?: string;
	catalog?: CatalogEntry;
}

export interface Picture {
	src: string;
	width: number;
	height: number;
}

const read = (name: string) => readFileSync(`src/content/data/${name}`, 'utf8');
const stories = yaml.load(read('apps.yaml')) as Story[];
const switches = yaml.load(read('online.yaml')) as Record<string, string>;
const entries = (catalog.projects as unknown as CatalogEntry[]).filter((entry) =>
	isPublished(entry)
);

const GROUP_OF: Record<string, Group> = {
	game: 'games',
	'developer-tool': 'dev',
	template: 'dev',
	research: 'data'
};

/** A project that is new in the catalog and has no story yet still gets its page. */
const plainStory = (entry: CatalogEntry): Story => ({
	id: entry.id,
	name: entry.name,
	type: entry.category === 'game' ? 'games' : undefined,
	paper: 'hueso',
	group: GROUP_OF[entry.category] ?? 'daily',
	tags: entry.tags,
	say: { en: entry.en.description, es: entry.es.description },
	problem: { en: entry.caseStudy?.en.problem ?? '', es: entry.caseStudy?.es.problem ?? '' },
	decision: { en: entry.caseStudy?.en.decision ?? '', es: entry.caseStudy?.es.decision ?? '' },
	numbers: []
});

for (const [id, value] of Object.entries(switches)) {
	if (value !== 'online' && value !== 'next')
		throw new Error(`online.yaml: "${id}" must be online or next, not "${value}"`);
}

export const apps = [
	...stories,
	...entries
		.filter((entry) => !stories.some((story) => story.id === entry.id))
		.map((entry) => plainStory(entry))
].map((story) => {
	const entry = entries.find((candidate) => candidate.id === story.id);
	const url = story.open ?? entry?.urls.canonical ?? story.source;
	const source = story.source ?? entry?.urls.source;
	const online = (switches[story.id] ?? (entry ? 'online' : 'next')) === 'online' && Boolean(url);
	return {
		...story,
		path: `${story.type ?? 'projects'}/${story.id}/`,
		state: online
			? url === source
				? 'open'
				: 'online'
			: !url
				? 'none'
				: url === source
					? 'code'
					: 'older',
		online,
		url,
		source,
		catalog: entry
	} as App;
});

/** The apps of the lists. Parts of another app are only on the page of that app. */
export const listed = apps.filter((item) => !item.part_of);

export const app = (id: string) => apps.find((candidate) => candidate.id === id);

/** A picture from static/apps with its real size, or nothing. */
export function picture(id: string, kind: string): Picture | undefined {
	const file = `static/apps/${id}-${kind}.webp`;
	if (!existsSync(file)) return;
	const head = Buffer.alloc(30);
	const handle = openSync(file, 'r');
	readSync(handle, head, 0, 30, 0);
	closeSync(handle);
	if (head.toString('latin1', 12, 16) !== 'VP8 ') throw new Error(`${file} is not a lossy WebP`);
	return {
		src: `apps/${id}-${kind}.webp`,
		width: head.readUInt16LE(26) & 0x3fff,
		height: head.readUInt16LE(28) & 0x3fff
	};
}

/** Numbers are written the English way in the data. Spanish swaps the comma and the point. */
export function numbers(text: string, lang: Lang): string {
	if (lang === 'en') return text;
	return text.replace(/(?<!versi[oó]n )(?<![\w.])\d[\d.,]*\d/g, (number) =>
		number.replace(/[.,]/g, (mark) => (mark === '.' ? ',' : '.'))
	);
}

const WORDS: [RegExp, string][] = [
	[/\bunder half\b/, 'menos de la mitad'],
	[/\babout\b/, 'cerca de'],
	[/\bunder\b/, 'menos de'],
	[/\bup to\b/, 'hasta'],
	[/\bto\b/, 'a'],
	[/\bof\b/, 'de'],
	[/ late\b/, ' tarde']
];

/** "0.6 to 1.0 s" as "0,6 a 1,0 s". */
export const measure = (text: string, lang: Lang) =>
	lang === 'en'
		? text
		: WORDS.reduce((said, [en, es]) => said.replace(en, es), numbers(text, lang));

const figures = (text: string) =>
	(text.replaceAll(',', '').match(/\d+(\.\d+)?/g) ?? []).map(Number);

/** Lengths of the two bars. A range counts with the end that is worse for the new version. */
export function bars({ before, now }: Measure): [number, number] | undefined {
	if (!before) return;
	const old = figures(before)[0];
	const fresh = figures(now).at(-1);
	if (!old || fresh === undefined) return;
	const most = Math.max(old, fresh);
	return [old / most, fresh / most];
}
