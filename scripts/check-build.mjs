// Reads the built site and checks every address in it: npm run build && npm run check:build
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { JSDOM } from 'jsdom';

const ROOT = 'build';
const SITE = 'https://lguillermoangaritag.github.io/portfolio/';
const wrong = [];
const files = readdirSync(ROOT, { recursive: true })
	.map(String)
	.filter((file) => file.endsWith('.html'));
const pages = new Map(
	files.map((file) => [file, new JSDOM(readFileSync(join(ROOT, file), 'utf8')).window.document])
);
const fileOf = (path) => (path === '' || path.endsWith('/') ? `${path}index.html` : path);

for (const [file, page] of pages) {
	const here = new URL(file.replace(/index\.html$/, ''), SITE);
	const say = (text) => wrong.push(`${file}: ${text}`);
	const html = page.documentElement;
	if (file !== '404.html') {
		const lang = file.startsWith('es/') ? 'es' : 'en';
		if (html.lang !== lang) say(`lang is ${html.lang}`);
		if (page.querySelector('link[rel=canonical]')?.href !== here.href)
			say('wrong canonical address');
		for (const other of page.querySelectorAll('link[hreflang]'))
			if (!existsSync(join(ROOT, fileOf(other.href.replace(SITE, '')))))
				say(`no page ${other.href}`);
		const share = page.querySelector('meta[property="og:image"]')?.content ?? '';
		if (!existsSync(join(ROOT, share.replace(SITE, '')))) say(`no share picture ${share}`);
		for (const data of page.querySelectorAll('script[type="application/ld+json"]'))
			JSON.parse(data.textContent);
	}
	if (page.querySelectorAll('h1').length !== 1) say('needs one h1');
	const ids = [...page.querySelectorAll('[id]')].map((node) => node.id);
	if (new Set(ids).size !== ids.length) say('an id is used twice');
	for (const node of page.querySelectorAll('[href], [src], [srcset]')) {
		const values = [
			node.getAttribute('href'),
			node.getAttribute('src'),
			...(node
				.getAttribute('srcset')
				?.split(', ')
				.map((part) => part.split(' ')[0]) ?? [])
		].filter(Boolean);
		for (const value of values) {
			const url = new URL(value, here);
			if (!url.href.startsWith(SITE)) {
				if (
					url.origin === new URL(SITE).origin &&
					!url.pathname.startsWith('/novena-de-aguinaldos/')
				)
					say(`leaves the site: ${value}`);
				continue;
			}
			const target = fileOf(decodeURIComponent(url.pathname.replace('/portfolio/', '')));
			const at = join(ROOT, target);
			if (!existsSync(at) || statSync(at).isDirectory()) say(`no file for ${value}`);
			else if (url.hash && !pages.get(relative(ROOT, at))?.getElementById(url.hash.slice(1)))
				say(`no place ${value}`);
		}
	}
}

for (const path of [
	'feed.xml',
	'sitemap.xml',
	'CV.pdf',
	'favicon.png',
	'images/potrait.jpg',
	'answers.json',
	'404.html'
])
	if (!existsSync(join(ROOT, path))) wrong.push(`${path} is missing`);
const map = readFileSync(join(ROOT, 'sitemap.xml'), 'utf8');
for (const [, url] of map.matchAll(/<loc>(.*?)<\/loc>/g))
	if (!existsSync(join(ROOT, fileOf(url.replace(SITE, ''))))) wrong.push(`sitemap: no page ${url}`);

console.log(`${files.length} pages checked`);
if (wrong.length) {
	console.error(wrong.join('\n'));
	process.exit(1);
}
