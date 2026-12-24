import { readFileSync } from 'node:fs';
import * as yaml from 'js-yaml';
import { numbers, type Lang } from './site';

type Entry = Record<string, string> & { skills?: string[]; keywords?: string[] };
interface Data {
	sections: { title: string; content?: Entry[] }[];
	settings: Record<string, string> & { expertises: string[] };
	social: { name: string; link: string }[];
}

export const data = yaml.load(readFileSync('src/content/data/portfolio-data.yaml', 'utf8')) as Data;

export const SITE = 'https://lguillermoangaritag.github.io/portfolio';
export const name = data.settings.name;
export const email = data.social.find((item) => item.name === 'Email')!.link;
export const links = data.social.filter((item) => /^https/.test(item.link));

/** The text of a field in one language. Fields without "_es" are the same in both. */
export const text = (entry: Record<string, unknown>, field: string, lang: Lang): string =>
	numbers(String((lang === 'es' && entry[`${field}_es`]) || entry[field] || ''), lang);

export const plain = (value: string) => value.replaceAll('**', '').replace(/\s+/g, ' ').trim();

/** The lines of a description, without the marks of Markdown. */
export const lines = (value: string) =>
	value
		.split('\n')
		.map((line) => plain(line.replace(/^\s*\* /, '')))
		.filter(Boolean);

export const section = (title: string): Entry[] =>
	data.sections.find((candidate) => candidate.title === title)?.content ?? [];

const MONTHS = 'jan feb mar apr may jun jul aug sep oct nov dec'.split(' ');
const MESES = 'ene feb mar abr may jun jul ago sept oct nov dic'.split(' ');
const month = (value: string) => MONTHS.indexOf(value.slice(0, 3).toLowerCase());

/** "Sept 2023 - Present" as "sept 2023 a hoy". */
export const when = (date: string, lang: Lang) =>
	lang === 'en'
		? date
				.replace(/^[a-z]/, (letter) => letter.toUpperCase())
				.replace(' - ', ' to ')
				.replace('Present', 'today')
		: date
				.replace(/[a-z]{3,}/gi, (word) => (month(word) < 0 ? word : MESES[month(word)]))
				.replace(' - ', ' a ')
				.replace('Present', 'hoy');

/** "Sept 2023" as 2023.67. A year alone is the middle of the year. Nothing for "Present". */
export function moment(date: string): number | null {
	const year = Number(/\d{4}/.exec(date)?.[0]);
	if (!year) return null;
	const named = month(/[a-z]{3}/i.exec(date)?.[0] ?? '');
	const iso = Number(/^\d{4}-(\d\d)/.exec(date)?.[1]);
	const part = named >= 0 ? named / 12 : iso ? (iso - 1) / 12 : 0.5;
	return Math.round((year + part) * 100) / 100;
}
