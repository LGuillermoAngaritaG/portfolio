import { existsSync, readFileSync } from 'node:fs';
import * as yaml from 'js-yaml';
import { describe, expect, it } from 'vitest';
import catalog from '../content/data/canonical-projects.json';
import { facts } from './answers';
import { data, moment, section, when } from './career';
import { posts } from './posts';
import { isPublished } from './publication';
import { apps, bars, listed, measure, numbers, picture } from './site';
import { TEXT } from './text';
import { split } from '../../static/js/toys/fairsplit.js';
import { verdict } from '../../static/js/toys/la-cuadra.js';
import { read } from '../../static/js/toys/smart-nutrition.js';

const switches = yaml.load(readFileSync('src/content/data/online.yaml', 'utf8')) as Record<
	string,
	string
>;

/** Every text of an object with its path, to compare two languages. */
const texts = (value: unknown, path = ''): [string, string][] =>
	typeof value === 'string'
		? [[path, value]]
		: value && typeof value === 'object'
			? Object.entries(value).flatMap(([key, inner]) => texts(inner, `${path}.${key}`))
			: [];

describe('online or next version', () => {
	it('an app is online only when its switch says so and it has an address', () => {
		for (const app of apps) {
			if (app.online) expect(app.url, app.id).toMatch(/^https:/);
			if (switches[app.id]) expect(app.online && switches[app.id] === 'next', app.id).toBe(false);
		}
	});
	it('the label follows what people can really open', () => {
		const labels = Object.fromEntries(apps.map((app) => [app.id, app.state]));
		if (switches['la-cuadra'] === 'next') expect(labels['la-cuadra']).toBe('code');
		if (switches['fairsplit'] === 'next') expect(labels.fairsplit).toBe('older');
		for (const app of apps) if (!app.url) expect(app.state, app.id).toBe('none');
	});
	it('a part of another app names an app that exists', () => {
		for (const app of apps.filter((item) => item.part_of))
			expect(
				listed.map((item) => item.id),
				app.id
			).toContain(app.part_of);
	});
	it('every switch belongs to an app, and every story has a switch', () => {
		expect(Object.keys(switches).sort()).toEqual(
			apps
				.filter((app) => switches[app.id] || app.numbers.length || !app.catalog)
				.map((app) => app.id)
				.sort()
		);
	});
	it('a next version says what people can open today, or has no address', () => {
		for (const app of apps.filter((item) => !item.online && item.url))
			expect(app.today, app.id).toBeTruthy();
	});
});

describe('addresses', () => {
	it('every published project of the catalog has its old address', () => {
		for (const project of catalog.projects.filter((item) => isPublished(item)))
			expect(apps.map((app) => app.path)).toContain(
				`${project.category === 'game' ? 'games' : 'projects'}/${project.id}/`
			);
	});
	it('publication is opt-in', () => {
		for (const metadata of [
			{},
			{ publication: 'draft' },
			{ publication: 'template' },
			{ publication: 'published', draft: true },
			{ publication: 'published', published_at: '2099-01-01' },
			{ publication: 'published', published_at: 'invalid' }
		])
			expect(isPublished(metadata)).toBe(false);
		expect(isPublished({ publication: 'published' })).toBe(true);
		expect(posts()).toEqual([]);
	});
	it('every app has both share pictures', () => {
		for (const id of ['home', ...apps.map((app) => app.id)])
			for (const lang of ['en', 'es'])
				expect(existsSync(`static/share/${id}-${lang}.jpg`), `${id}-${lang}`).toBe(true);
	});
});

describe('two languages', () => {
	it('the page has the same texts in both', () => {
		expect(texts(TEXT.es).map(([path]) => path)).toEqual(texts(TEXT.en).map(([path]) => path));
	});
	it('every story has the same parts in both', () => {
		const pairs = (value: unknown): void => {
			if (!value || typeof value !== 'object') return;
			const both = value as { en?: unknown; es?: unknown };
			if ('en' in both || 'es' in both)
				expect(
					texts(both.es).map(([path]) => path),
					JSON.stringify(both.en)
				).toEqual(texts(both.en).map(([path]) => path));
			Object.values(value).forEach(pairs);
		};
		apps.forEach((app) => pairs({ ...app, catalog: undefined }));
	});
	it('the career has Spanish, line for line', () => {
		for (const title of ['Experience', 'Education'])
			for (const entry of section(title))
				expect(entry.description_es.split('\n').length).toBe(entry.description.split('\n').length);
	});
	it('every picture that is shown has a description', () => {
		for (const app of apps)
			if (picture(app.id, 'pic') || picture(app.id, 'newp')) expect(app.alt, app.id).toBeTruthy();
	});
	it('no English word stays in a Spanish number', () => {
		for (const { id, numbers: list } of apps)
			for (const said of list.flatMap(({ before = '', now }) => [before, now]))
				expect(measure(said, 'es'), id).not.toMatch(/\b(to|of|under|half|about|late|up)\b/);
	});
	it('numbers and dates follow the language', () => {
		expect(numbers('3,249 later, 33.0%, version 0.3', 'en')).toBe(
			'3,249 later, 33.0%, version 0.3'
		);
		expect(numbers('3,249 anuncios, 33.0%, versión 0.40.0, FSRS 6', 'es')).toBe(
			'3.249 anuncios, 33,0%, versión 0.40.0, FSRS 6'
		);
		expect(measure('0.6 to 1.0 s', 'es')).toBe('0,6 a 1,0 s');
		expect(measure('26 of 27', 'es')).toBe('26 de 27');
		expect(when('Sept 2023 - Present', 'es')).toBe('sept 2023 a hoy');
		expect(when('june 2019', 'en')).toBe('June 2019');
		expect(moment('Sept 2023')).toBe(2023.67);
		expect(moment('Present')).toBeNull();
	});
});

it('the bars use the end of a range that is worse for the new version', () => {
	const line = { en: '', es: '', how: { en: '', es: '' } };
	expect(bars({ ...line, before: '31 to 48 s', now: '4 to 13 s' })).toEqual([1, 13 / 31]);
	expect(bars({ ...line, before: '90', now: '162' })).toEqual([90 / 162, 1]);
	expect(bars({ ...line, now: '26 of 27' })).toBeUndefined();
	for (const app of apps.filter((item) => item.race))
		expect(app.race![0], app.id).toBeGreaterThan(app.race![1]);
});

describe('the answers', () => {
	const { items } = facts();
	it('know every app and every entry of the career', () => {
		const count = (kind: string) => items.filter((item) => item.kind === kind).length;
		expect(count('project') + count('game')).toBe(listed.length);
		expect(count('experience')).toBe(section('Experience').length);
		expect(count('certification')).toBe(section('Certifications').length);
		expect(count('publication')).toBe(section('Publications').length);
	});
	it('have no phone number', () => {
		expect(JSON.stringify([items, data])).not.toMatch(
			/\+?57[\s-]?3\d{2}|\b3\d{2}[\s-]?\d{3}[\s-]?\d{4}\b/
		);
	});
});

describe('the live sheets', () => {
	it('La Cuadra judges a rent by the fair range', () => {
		expect(verdict(4.8, 'en')).toEqual({
			price: '$4,800,000',
			head: '$890,000 a month over the fair range.',
			rest: '23 of 24 neighbors ask for less.'
		});
		expect(verdict(2, 'es').head).toBe('$260.000 al mes por debajo de lo justo.');
		expect(verdict(3, 'en').head).toBe('It is in the fair range.');
	});
	it('Smart Nutrition reads a line in both languages and says what it does not know', () => {
		const names = (line: string, lang: string) =>
			read(line, lang).found.map((food: { count: number; name: string }) => [
				food.count,
				food.name
			]);
		expect(names('2 arepas con queso y un café', 'es')).toEqual([
			[2, 'arepa con queso'],
			[1, 'café']
		]);
		expect(names('two eggs and half a pizza', 'en')).toEqual([
			[2, 'egg'],
			[0.5, 'pizza']
		]);
		expect(read('sushi', 'en').unknown).toEqual(['sushi']);
	});
	it('FairSplit is level by income and not level in halves', () => {
		expect(split(62, false).map((one) => one.part)).toEqual([16, 16]);
		expect(split(62, true).map((one) => one.part)).toEqual([13, 21]);
	});
});
