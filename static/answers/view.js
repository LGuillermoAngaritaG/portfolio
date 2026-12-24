// @ts-nocheck
import { engine } from './engine.js';
import { sheet } from './sheet.js';
import { PHRASES } from './words.js';

const CSS = `
:host { display: block; container-type: inline-size;
	--text: var(--pa-text, var(--text-color, light-dark(#16201c, #e8eeea)));
	--quiet: var(--pa-quiet, var(--text-secondary-color, light-dark(#4b5a53, #a5b5ad)));
	--ground: var(--pa-ground, var(--background-color, light-dark(#fff, #111)));
	--link: var(--pa-link, var(--secondary-color, light-dark(#1d594b, #8fd0bd)));
	--accent: var(--pa-accent, var(--primary-color, light-dark(#1d594b, #8fd0bd)));
	--on-accent: var(--pa-on-accent, var(--text-on-primary, light-dark(#fff, #111)));
	--board: var(--pa-board, var(--card-background, light-dark(#eef2ef, #1a211e)));
	--on-board: var(--pa-on-board, var(--text));
	--block: var(--pa-block, color-mix(in oklab, var(--on-board) 34%, var(--board)));
	--dim: color-mix(in oklab, var(--block) 42%, var(--board));
	--on-block: var(--pa-on-block, var(--on-board));
	--lit: var(--pa-lit, var(--accent));
	--on-lit: var(--pa-on-lit, var(--on-accent));
	--radius: var(--pa-radius, .5rem);
	color: var(--text); font: 400 1rem/1.5 var(--pa-font, var(--font-system, system-ui, sans-serif)); font-variant-numeric: tabular-nums; }
* { box-sizing: border-box; }
h2, h3, h4, p, ul, dl, dd { margin: 0; padding: 0; }
ul { list-style: none; }
a { color: var(--link); text-underline-offset: .18em; text-decoration-thickness: 1px; overflow-wrap: anywhere; }
a:hover { text-decoration-thickness: 2px; }
button { font: inherit; color: inherit; cursor: pointer; }
:focus-visible { outline: 3px solid var(--link); outline-offset: 2px; border-radius: 2px; }
.hidden { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
[hidden] { display: none !important; }

.top { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 0 1rem; } .top > label { flex: 1 1 8rem; }
label, .jobtitle { font-weight: 650; }
.field { display: flex; align-items: center; border-bottom: 3px solid var(--text); }
.field:has(input:focus) { border-color: var(--link); box-shadow: 0 3px var(--link); }
input:focus-visible { outline: 0; }
.field .text { flex: none; margin-left: 1rem; text-align: right; }
input { flex: 1; min-width: 0; height: 4.5rem; padding: 0; border: 0; border-radius: 0; outline: 0; background: none; color: inherit; font-family: inherit; font-size: clamp(1.5rem, 5.2cqi, 3.25rem); font-weight: 700; letter-spacing: -.03em; }
input.long { font-size: clamp(1.0625rem, 3.7cqi, 2.375rem); letter-spacing: -.02em; }
input::placeholder, textarea::placeholder { color: var(--quiet); opacity: 1; }
textarea { display: block; width: 100%; min-height: 13rem; margin-top: .5rem; padding: 1rem; border: 2px solid var(--text); border-radius: var(--radius); background: var(--ground); color: inherit; font: inherit; resize: vertical; }
.text { min-height: 44px; min-width: 44px; padding: 0; border: 0; background: none; color: var(--link); text-align: left; text-decoration: underline; text-decoration-thickness: 1px; text-underline-offset: .25em; }
.main { min-height: 48px; padding: .5rem 1.25rem; border: 0; border-radius: var(--radius); background: var(--accent); color: var(--on-accent); font-weight: 650; }
.under { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: .75rem 1.5rem; margin-top: .75rem; color: var(--quiet); }
.under p { max-width: 38rem; }
.actions { display: flex; flex-wrap: wrap; gap: 0 1.5rem; }

.board { margin-top: 1.5rem; padding: 1.25rem; border-radius: calc(var(--radius) * 1.5); background: var(--board); color: var(--on-board); }
.years { display: grid; align-items: end; }
.year { display: flex; flex-direction: column-reverse; justify-content: flex-start; gap: 3px; min-height: 7.5rem; padding: 0 2px 4px; border: 0; background: none; }
.board :focus-visible { outline-color: var(--on-board); }
.mark { height: 15px; border-radius: 2px; background: var(--block); }
.mark.certification { background: none; border: 3px solid var(--block); }
.mark.education { height: 34px; border-radius: 2px 2px 0 0; clip-path: polygon(50% 0, 100% 40%, 100% 100%, 0 100%, 0 40%); }
.mark.release { border-radius: 8px; }
.jobs { position: relative; height: 6rem; }
.job { position: absolute; inset-block: 0; overflow: hidden; padding: .625rem .75rem; border: 0; border-radius: 3px; background: var(--block); color: var(--on-block); text-align: left; line-height: 1.25; }
.job b { display: block; font-size: clamp(.8125rem, 1.9cqi, 1.375rem); letter-spacing: -.02em; white-space: nowrap; }
.job span { display: block; font-size: .875rem; }
.axis { position: relative; height: 1.75rem; font-size: .8125rem; }
.axis span { position: absolute; bottom: 0; transform: translateX(-50%); }
.axis span:first-child { transform: none; }
.axis span:last-child { transform: translateX(-100%); }
.asked .mark, .asked .job { background: var(--dim); color: var(--on-board); }
.asked .mark.certification { background: none; border-color: var(--dim); }
.asked .on.mark, .asked .on.job, .key.on i { background: var(--lit); color: var(--on-lit); }
.asked .on.mark.certification, .key.on i.certification { background: none; border-color: var(--lit); }
.keys { display: flex; flex-wrap: wrap; gap: 0 1.5rem; margin-top: .75rem; }
.key { display: inline-flex; align-items: center; gap: .5rem; min-height: 44px; padding: 0; border: 0; background: none; font-size: .9375rem; }
.key:hover span { text-decoration: underline; text-underline-offset: .2em; }
.key i { flex: none; width: 20px; height: 13px; border-radius: 2px; background: var(--block); }
.key i.certification { background: none; border: 3px solid var(--block); }
.key i.education { height: 18px; clip-path: polygon(50% 0, 100% 40%, 100% 100%, 0 100%, 0 40%); }
.key b { font-weight: 700; white-space: nowrap; }

.answer { padding-top: 2rem; }
.asked + .answer { min-height: 30rem; }
.answer:focus { outline: 0; }
.title { font-size: clamp(1.5rem, 3.4cqi, 2.25rem); font-weight: 750; letter-spacing: -.025em; line-height: 1.15; text-wrap: balance; overflow-wrap: anywhere; }
.said { margin-top: .5rem; font-size: 1.125rem; color: var(--quiet); }
.rows { margin-top: 1.5rem; display: grid; gap: 1.75rem; }
.row { display: grid; gap: .25rem 2rem; min-width: 0; }
.when { color: var(--quiet); }
.what { min-width: 0; max-width: 46rem; }
.name { font-size: 1.125rem; font-weight: 700; line-height: 1.35; }
.name a { color: inherit; text-decoration-color: color-mix(in srgb, currentColor 45%, transparent); }
.line { margin-top: .375rem; font-size: 1.125rem; line-height: 1.55; overflow-wrap: anywhere; }
.line + .line { margin-top: .75rem; }
.small, .tags { margin-top: .375rem; font-size: .9375rem; color: var(--quiet); }
mark { padding-block: .05em; box-shadow: 0 0 0 .12em var(--lit);  background: var(--lit); color: var(--on-lit); font-weight: 650; }
.lead { font-size: clamp(1.25rem, 2.6cqi, 1.75rem); line-height: 1.35; letter-spacing: -.012em; max-width: 34em; text-wrap: pretty; }
.big { display: grid; gap: 2rem 1.75rem; margin-top: 1.5rem; }
.card { min-width: 0; }
.card img, .hero img { display: block; width: 100%; height: auto; aspect-ratio: 8 / 5; object-fit: cover; border-radius: var(--radius); background: var(--board); margin-bottom: .75rem; }
.hero img { max-width: 34rem; margin-top: 1.25rem; }
.kinds { display: grid; gap: .75rem; margin-top: .75rem; }
.kinds > div { display: grid; gap: 0 2rem; }
.kinds ul { display: flex; flex-wrap: wrap; gap: 0 1.5rem; }
.kinds h4 { font-weight: 700; }
.kinds .text { color: var(--link); }
h3.part { margin-top: 2.5rem; font-size: 1.25rem; font-weight: 700; letter-spacing: -.015em; }
.links { display: flex; flex-wrap: wrap; gap: .75rem; margin-top: 1.25rem; }
.links a { display: inline-flex; align-items: center; min-height: 48px; padding: .5rem 1.25rem; border: 2px solid var(--link); border-radius: var(--radius); font-weight: 650; text-decoration: none; }
.links a:hover { background: color-mix(in oklab, var(--link) 12%, transparent); }
.next { margin-top: 2.5rem; }
.next div { display: flex; flex-wrap: wrap; gap: 0 1.75rem; }
.online { margin-top: 1.5rem; }
.online p { margin-top: .5rem; white-space: pre-line; }

.missing { margin-top: .5rem; font-size: clamp(1.25rem, 2.6cqi, 1.75rem); line-height: 1.35; letter-spacing: -.012em; max-width: 36em; }
.send { display: flex; flex-wrap: wrap; align-items: center; gap: .5rem 1.5rem; margin-top: 1.5rem; }
.match { margin-top: 2rem; display: grid; }
.pair { display: grid; gap: .75rem 2.5rem; padding-block: 1.25rem; border-top: 2px solid color-mix(in oklab, var(--text) 22%, transparent); }
.pair > * { min-width: 0; }
.wanted { font-size: 1.125rem; font-weight: 700; line-height: 1.4; overflow-wrap: anywhere; }
.proof { display: grid; gap: 1rem; }
.no { display: flex; gap: .625rem; align-items: baseline; font-weight: 650; }
.no::before { content: ''; flex: none; width: 13px; height: 13px; border: 2px dashed currentColor; border-radius: 2px; transform: translateY(1px); }
.columns { display: none; color: var(--quiet); }
details { margin-top: 1.5rem; }
summary { min-height: 44px; display: flex; align-items: center; cursor: pointer; color: var(--link); text-decoration: underline; text-underline-offset: .25em; text-decoration-thickness: 1px; }
details li { margin-bottom: .375rem; color: var(--quiet); }
@container (min-width: 640px) {
	.big { grid-template-columns: repeat(3, minmax(0, 1fr)); }
	.kinds > div { grid-template-columns: 14rem minmax(0, 1fr); align-items: baseline; }
	.board { padding: 1.5rem 1.75rem 1rem; }
}
@container (min-width: 860px) {
	.row { grid-template-columns: 11rem minmax(0, 1fr); }
	.pair, .columns { grid-template-columns: minmax(0, 2fr) minmax(0, 3fr); }
	.columns { display: grid; gap: 2.5rem; padding-bottom: .5rem; }
	.hero { display: grid; grid-template-columns: minmax(0, 1fr) 24rem; gap: 3rem; }
	.hero img { margin-top: 0; }
	.start { display: grid; grid-template-columns: minmax(0, 1fr); }
}
@container (max-width: 639px) {
	.board { padding: 1rem .5rem .5rem; }
	.year { padding-inline: 1px; }
	.mark { height: 13px; }
	.mark.certification { border-width: 2px; }
	.job { padding: .5rem .375rem; }
	.job span { display: none; }
	.jobs { height: 4rem; }
	.axis span:nth-child(even) { display: none; }
	.keys { display: grid; grid-template-columns: repeat(auto-fit, minmax(9.5rem, 1fr)); gap: 0 .5rem; padding-inline: .25rem; }
	.key { gap: .375rem; font-size: .875rem; }
}
`;

const MONTHS = { jan: 'ene', apr: 'abr', aug: 'ago', dec: 'dic', june: 'jun', july: 'jul', sept: 'sept', present: 'hoy' };

/**
 * Put the assistant in an element of the page. Everything runs in the browser.
 *
 * element: where to draw it. Its old content is replaced.
 * options.language: 'en' or 'es', the language at the start. The language of a question wins.
 * options.server: address of the chat server. Without it, nothing is ever sent.
 * options.facts: other facts, in the shape of facts.json. Without it: the facts in this file.
 * options.intro: true shows the name, the first sentence and three projects before the first question.
 * Returns { ask(text), language(code), destroy() }.
 */
export function start(element, options = {}) {
	const search = engine(options.facts ?? FACTS);
	const root = element.shadowRoot ?? element.attachShadow({ mode: 'open' });
	const speaks = code => (PHRASES[(code ?? '').slice(0, 2)] ? code.slice(0, 2) : 'en');
	let lang = speaks(options.language ?? (document.documentElement.lang || navigator.language));
	let force = '', mode = 'ask', timer = 0, waiting = null, last = null;
	const t = () => PHRASES[lang];

	// Drawing
	function el(tag, props = {}, ...children) {
		const node = document.createElement(tag);
		for (const [name, value] of Object.entries(props)) {
			if (value === undefined || value === null || value === false) continue;
			if (name.startsWith('on')) node.addEventListener(name.slice(2), value);
			else node.setAttribute(name, value === true ? '' : value);
		}
		node.append(...children.flat().filter(child => child !== null && child !== undefined && child !== false));
		return node;
	}
	const link = (text, url) => el('a', /^(https?|mailto):/.test(url) ? { href: url } : {}, text);
	const button = (text, onclick, name = 'text') => el('button', { type: 'button', class: name, onclick }, text);
	const day = text => (lang === 'es' ? text.replace(/[A-Za-z]+/g, word => MONTHS[word.toLowerCase()] ?? word.toLowerCase()).replace(' - ', ' – ') : text.replace(' - ', ' – '));
	const nameOf = item => (lang === 'es' && item.title_es) || item.title;

	function words(line, marks = []) {
		const text = (lang === 'es' && line.es) || line.en;
		const node = el('p', { class: line.small ? 'small' : 'line', lang: text === line.en && lang !== 'en' && !line.es ? 'en' : null });
		let end = 0;
		for (const [from, to] of search.marks(text, marks)) {
			node.append(text.slice(end, from), el('mark', {}, text.slice(from, to)));
			end = to;
		}
		node.append(text.slice(end));
		return node;
	}

	// "6+ years" is the answer, so the number and its word are marked.
	function lead(line) {
		const node = words(line);
		const [before, years, ...after] = node.textContent.split(/((?:más de )?\d+\+? (?:years|años))/);
		node.className = 'line lead';
		if (years) node.replaceChildren(before, el('mark', {}, years), after.join(''));
		return node;
	}

	function whenOf(item) {
		if (item.date) return day(item.date);
		return t().kind[item.kind];
	}

	function rowOf(entry, marks) {
		const { item, line, more = [] } = entry;
		const plain = more.filter(other => !other.small), small = more.filter(other => other.small);
		return el('li', { class: 'row' },
			el('p', { class: 'when' }, whenOf(item)),
			el('div', { class: 'what' },
				el('p', { class: 'name' }, link(nameOf(item), item.url)),
				line && item.kind !== 'certification' ? words(line, marks) : null,
				plain.map(other => words(other, marks)),
				entry.tag && item.kind !== 'skill' && item.kind !== 'profile' ? el('p', { class: 'tags' }, `${t().tagged}: ${item.tags.join(', ')}`) : null,
				item.release ? el('p', { class: 'small' }, `${t().release} `, link(`${item.release[0]}, ${item.release[1]}`, item.release[3])) : null,
				small.map(other => words(other, marks))));
	}

	// A few rows, and the rest behind a button that says how many.
	function rows(list, marks, limit = 4) {
		const box = el('ul', { class: 'rows' }, list.slice(0, limit).map(entry => rowOf(entry, marks)));
		if (list.length <= limit + 1) {
			box.append(...list.slice(limit).map(entry => rowOf(entry, marks)));
			return box;
		}
		const more = button(t().more(list.length - limit), () => {
			const rest = list.slice(limit).map(entry => rowOf(entry, marks));
			box.append(...rest);
			more.remove();
			rest[0].querySelector('a').focus();
		});
		return el('div', {}, box, more);
	}

	const card = ({ item, line }) => el('li', { class: 'card' },
		item.image ? el('img', { src: item.image, alt: '', width: 640, height: 400, loading: 'lazy' }) : null,
		el('p', { class: 'name' }, link(nameOf(item), item.url)),
		line ? words(line) : null);

	function projects(list) {
		const top = list.filter(entry => entry.item.first).slice(0, 3);
		const strong = top.length ? top : list.slice(0, 3);
		const rest = list.filter(entry => !strong.includes(entry));
		const groups = [...new Set(rest.map(entry => entry.item.group))];
		return [
			el('ul', { class: 'big' }, strong.map(card)),
			el('h3', { class: 'part' }, t().rest),
			el('div', { class: 'kinds' }, groups.map(group => el('div', {},
				el('h4', {}, t().category[group] ?? t().category.other),
				el('ul', {}, rest.filter(entry => entry.item.group === group).map(entry => el('li', {}, button(nameOf(entry.item), () => ask(t().nextNames.page(entry.item.title)))))))))
		];
	}

	const contacts = () => el('div', { class: 'links' }, search.contacts.map(([name, url]) => link(name, url)));
	const heading = text => (text ? el('h2', { class: 'title' }, text) : null);

	// A page that already says who this is needs only the field and the board.
	function welcome() {
		if (!options.intro) return [];
		const profile = search.of('profile')[0], list = search.of('project').map(item => ({ item, line: item.lines[0] }));
		const top = list.filter(entry => entry.item.first);
		return [
			heading(`${search.name}. ${(lang === 'es' && profile.lines[0].es) || profile.lines[0].en}`),
			profile.lines[1] ? el('div', { class: 'said' }, words(profile.lines[1])) : null,
			list.length ? el('h3', { class: 'part' }, t().first) : null,
			el('ul', { class: 'big' }, (top.length ? top : list).slice(0, 3).map(card))
		];
	}

	function page(entry) {
		const { item, line, more } = entry;
		const small = more.filter(other => other.small), sentences = more.filter(other => !other.small);
		return el('div', { class: 'hero' },
			el('div', {},
				heading(nameOf(item)),
				item.date ? el('p', { class: 'said' }, day(item.date)) : null,
				line ? words(line) : null,
				sentences.map(other => words(other)),
				el('div', { class: 'links' }, link(t().open, item.url), item.site && item.site !== item.url ? link(`${t().site} ${new URL(item.site).hostname.replace('www.', '')}`, item.site) : null),
				item.release ? el('p', { class: 'small' }, `${t().release} `, link(`${item.release[0]}, ${item.release[1]}`, item.release[3])) : null,
				small.length ? el('details', {}, el('summary', {}, t().small), small.map(other => words(other))) : null),
			item.image ? el('img', { src: item.image, alt: item.alt ?? '', width: 640, height: 400 }) : null);
	}

	function draw(result) {
		const { shape, marks } = result;
		if (shape === 'start') return welcome();
		const corrected = result.corrected.length && shape !== 'none' ? el('p', { class: 'said' }, t().corrected(result.corrected.join(', '))) : null;
		if (shape === 'none') return [
			heading(result.message),
			result.lost?.length ? el('p', { class: 'said' }, t().nothingAbout(result.lost.join(', '))) : null,
			result.rows.length ? el('h3', { class: 'part' }, result.title) : null,
			result.rows.length ? rows(result.rows, marks) : null,
			el('p', { class: 'said' }, t().askDirect(search.first)),
			contacts(),
			online()
		];
		if (shape === 'contact') return [heading(result.title), contacts()];
		if (shape === 'page') return result.rows.map(page);
		if (shape === 'who') return [heading(result.title), result.rows.flatMap(({ line, more }) => [line, ...more]).map(line => words(line))];
		const title = heading(result.message ?? result.title);
		if (shape === 'projects') return [title, projects(result.rows)];
		// Career years without a title: the first sentence of the portfolio about years is the answer.
		if (shape === 'time' && !result.title) {
			const said = result.rows.filter(entry => entry.item.kind === 'profile');
			return [said.map(entry => { return lead(entry.line); }), rows(result.rows.filter(entry => !said.includes(entry)), marks)];
		}
		return [title, corrected, result.message ? el('p', { class: 'said' }, result.title) : null, rows(result.rows, marks, shape === 'skills' ? 8 : 4)];
	}

	const next = questions => el('nav', { class: 'next', 'aria-label': t().next }, el('h3', { class: 'part' }, t().next), el('div', {}, questions.map(question => button(question, () => ask(question)))));

	// The extra for hard questions. Only drawn when the page gives the address of a server.
	function online() {
		if (options.server === undefined) return null;
		const box = el('div', { class: 'online' });
		const send = button(t().server, async () => {
			const question = input.value, phrases = t();
			waiting?.abort();
			const request = waiting = new AbortController();
			const words = el('p', { role: 'status' }, phrases.serverWait);
			box.replaceChildren(words);
			try {
				const response = await fetch(`${options.server}/ask`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ messages: [{ role: 'user', content: question }], language: lang }), signal: AbortSignal.any([request.signal, AbortSignal.timeout(30000)]) });
				if (!response.ok) throw new Error(response.status);
				words.replaceChildren(...linked(await response.text()));
			} catch {
				if (!request.signal.aborted) box.replaceChildren(el('p', { role: 'status' }, phrases.serverFail), send);
			}
		}, 'main');
		box.append(send, el('p', { class: 'small' }, t().serverNote));
		return box;
	}
	function linked(text) {
		const parts = [];
		let end = 0;
		for (const match of text.replaceAll('**', '').matchAll(/\[([^\]]+)\]\(([^)\s]+)\)/g)) {
			parts.push(match.input.slice(end, match.index), link(match[1], match[2]));
			end = match.index + match[0].length;
		}
		return [...parts, text.replaceAll('**', '').slice(end)];
	}

	// What stands beside one requirement: the fewest sentences that prove it, and what has no proof.
	function chosen({ parts, note }) {
		// One sentence can prove two words of the line. It is shown once, with both words marked.
		const all = new Map(), proofs = [];
		for (const part of parts) for (const entry of part.proof) {
			const id = entry.line ?? entry.item;
			if (!all.has(id)) all.set(id, { entry, parts: new Set() });
			all.get(id).parts.add(part);
		}
		// First the sentences that prove most of the line, then one more if there was only one.
		const open = new Set(parts.filter(part => part.proof.length));
		while (open.size) {
			const best = [...all.values()].map(proof => [proof, [...proof.parts].filter(part => open.has(part)).length]).reduce((a, b) => (b[1] > a[1] ? b : a))[0];
			proofs.push(best);
			all.delete(best.entry.line ?? best.entry.item);
			best.parts.forEach(part => open.delete(part));
		}
		if (proofs.length === 1 && all.size) proofs.push(all.values().next().value);
		const lost = parts.filter(part => !part.proof.length).map(part => part.raw);
		return {
			proofs: proofs.map(proof => proof.entry),
			gaps: [proofs.length ? (lost.length ? t().nothingOn(lost.join(', ')) : '') : t().noProof, note].filter(Boolean),
			keys: parts.flatMap(part => part.keys ?? [part.key])
		};
	}
	const counted = ({ rows }) => t().counted(rows.length, rows.filter(row => row.state === 'proof').length, rows.filter(row => row.state === 'part').length);
	const tagsOf = entry => (entry.tag && entry.item.kind !== 'skill' && entry.item.kind !== 'profile' ? `${t().tagged}: ${entry.item.tags.join(', ')}` : '');

	// One press makes one page in a new tab. It is a whole file: it can be printed, saved and sent.
	function openSheet(result, text, status) {
		const profile = search.of('profile')[0], first = text.trim().split('\n')[0].trim();
		const html = sheet({
			lang, t: t(), name: search.name, url: search.url, contacts: search.contacts, count: counted(result), missing: result.missing,
			title: (lang === 'es' && profile.lines[0].es) || profile.lines[0].en,
			job: first.length < 90 && result.skipped.includes(first.replace(/[.;]$/, '')) ? first : '',
			date: new Date().toLocaleDateString(lang === 'es' ? 'es' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' }),
			rows: result.rows.map(found => {
				const { proofs, gaps } = chosen(found);
				return {
					requirement: found.requirement, gaps,
					proofs: proofs.map(entry => ({ title: nameOf(entry.item), url: entry.item.url, when: whenOf(entry.item), text: [entry.line && entry.item.kind !== 'certification' ? (lang === 'es' && entry.line.es) || entry.line.en : '', tagsOf(entry)].filter(Boolean).join(' · ') }))
				};
			})
		});
		const url = URL.createObjectURL(new Blob([html], { type: 'text/html' }));
		if (window.open(url)) return;
		el('a', { href: url, download: `${search.name}.html` }).click();
		status.textContent = t().sheetBlocked;
	}

	// The job description
	function drawJob(text) {
		if (!text.trim()) return [];
		const result = search.compare(text, lang, force);
		last = { ...result, shape: 'job', rows: [] };
		if (result.lang !== lang) relabel(result.lang);
		if (!result.rows.length) return [heading(text.trim().split(/\s+/).length < 8 ? t().jobEmpty : t().jobNoLines)];
		const proofOf = (entry, keys) => el('div', {},
			el('p', { class: 'name' }, link(nameOf(entry.item), entry.item.url)),
			el('p', { class: 'when' }, whenOf(entry.item)),
			entry.line && entry.item.kind !== 'certification' ? words(entry.line, keys) : null,
			tagsOf(entry) ? el('p', { class: 'tags' }, tagsOf(entry)) : null);
		const pair = found => {
			const { proofs, gaps, keys } = chosen(found);
			return el('li', { class: 'pair' },
				el('p', { class: 'wanted' }, found.requirement),
				el('div', { class: 'proof' },
					gaps.map(gap => el('p', { class: 'no' }, gap)),
					proofs.map(entry => proofOf(entry, keys))));
		};
		const copied = el('span', { role: 'status' });
		return [
			heading(counted(result)),
			el('p', { class: 'lead' }, result.missing.length ? `${t().noProofFor}:` : t().allProof),
			result.missing.length ? el('p', { class: 'missing' }, result.missing.join(' · ')) : null,
			el('div', { class: 'send' }, button(t().sheet, () => openSheet(result, text, copied), 'main'), button(t().copy, () => copy(result, copied)), copied),
			el('div', { class: 'match' },
				el('div', { class: 'columns', 'aria-hidden': 'true' }, el('p', {}, t().requirement), el('p', {}, t().proof)),
				el('ul', {}, result.rows.map(pair))),
			result.skipped.length ? el('details', {}, el('summary', {}, t().notChecked(result.skipped.length)), el('ul', {}, result.skipped.map(line => el('li', {}, line)))) : null
		];
	}

	async function copy(result, status) {
		const lines = result.rows.flatMap(({ requirement, parts, note }) => [
			`- ${requirement}`,
			...(parts.length ? parts : [{ proof: [], raw: '' }]).flatMap(part => part.proof.length ? part.proof.map(entry => `    ${nameOf(entry.item)}${entry.item.date ? ` (${day(entry.item.date)})` : ''}: ${(entry.line && ((lang === 'es' && entry.line.es) || entry.line.en)) || ''} ${entry.item.url}`) : [`    ${part.raw ? t().nothingOn(part.raw) : t().noProof}`]),
			...(note ? [`    ${note}`] : [])
		]);
		try {
			await navigator.clipboard.writeText(lines.join('\n'));
			status.textContent = t().copied;
		} catch {
			status.textContent = t().copyFailed;
		}
	}

	// The board: the career to scale. One stop for the Tab key, arrows move inside.
	const from = search.start, until = Math.ceil(search.now), share = value => ((value - from) / (until - from)) * 100;
	const inYear = year => search.items.filter(item => (item.kind !== 'experience' && item.from && Math.floor(item.from) === year) || (item.release && Math.floor(item.release[2]) === year));
	const marks = new Map();
	const legend = ['experience', 'education', 'publication', 'certification', 'project', 'skill'].filter(kind => search.of(kind).length);
	// What can be asked, from the facts themselves: a tool, an employer and a year.
	const employer = search.of('experience')[1] ?? search.of('experience')[0];
	const hint = `${[search.of('skill')[0]?.tags[0], employer?.title.split(' | ')[0], employer && Math.floor(employer.from)].filter(Boolean).join(', ')}…`;
	const board = el('div', { class: 'board', role: 'group' });
	const stops = [];

	function drawBoard() {
		marks.clear();
		stops.length = 0;
		const stop = node => { stops.push(node); node.tabIndex = stops.length === 1 ? 0 : -1; return node; };
		const span = until - from;
		const years = el('div', { class: 'years', style: `grid-template-columns: repeat(${span}, minmax(0, 1fr))` });
		for (let year = from; year < until; year++) {
			const entries = inYear(year).sort((a, b) => legend.indexOf(a.kind) - legend.indexOf(b.kind));
			const blocks = entries.map(item => {
				const block = el('span', { class: `mark ${item.release ? 'release' : item.kind}` });
				marks.set(item.number, [...(marks.get(item.number) ?? []), block]);
				return block;
			});
			years.append(stop(el('button', { type: 'button', class: 'year', 'aria-label': t().year(year, entries.length), title: String(year), onclick: () => ask(String(year)) }, blocks)));
		}
		const jobs = el('div', { class: 'jobs' }, search.of('experience').slice().sort((a, b) => a.from - b.from).map((item, i, all) => {
			// "2017 - 2021" and then "Mar 2021": a year without a month must not cover the next job.
			const after = all[i + 1]?.from, end = item.to ?? search.now, to = after && end > after && end - after < 1 ? after : end;
			const [company, role] = nameOf(item).split(' | ');
			const block = stop(el('button', { type: 'button', class: 'job', style: `left: ${share(item.from)}%; width: calc(${share(to) - share(item.from)}% - 3px)`, onclick: () => ask(item.title.split(' | ')[0]) }, el('b', {}, company), el('span', {}, role ?? ''), el('span', {}, day(item.date))));
			marks.set(item.number, [block]);
			return block;
		}));
		const axis = el('div', { class: 'axis', 'aria-hidden': 'true' });
		for (let year = from; year <= until; year += 1) if ((year - from) % 2 === 0 || year === until) axis.append(el('span', { style: `left: ${share(year)}%` }, year === until ? t().today : String(year)));
		if ((until - from) % 2) axis.children[axis.children.length - 2].remove();
		const keys = el('div', { class: 'keys' }, legend.map(kind => {
			const all = search.of(kind).length;
			const key = el('button', { type: 'button', class: 'key', 'data-kind': kind, onclick: () => ask(t().legend[kind]) }, el('i', { class: kind, 'aria-hidden': 'true' }), el('span', {}, t().legend[kind]), el('b', {}, String(all)));
			return key;
		}));
		board.setAttribute('aria-label', t().map);
		board.replaceChildren(years, jobs, axis, keys);
	}

	function light(lit, asked) {
		board.classList.toggle('asked', asked);
		for (const [number, blocks] of marks) for (const block of blocks) block.classList.toggle('on', asked && lit.has(number));
		for (const key of board.querySelectorAll('.key')) {
			const all = search.of(key.dataset.kind), count = all.filter(item => lit.has(item.number)).length;
			key.classList.toggle('on', asked && count > 0);
			key.lastChild.textContent = asked ? `${count}/${all.length}` : String(all.length);
		}
	}

	board.addEventListener('keydown', event => {
		const at = stops.indexOf(root.activeElement);
		const to = { ArrowRight: at + 1, ArrowLeft: at - 1, Home: 0, End: stops.length - 1 }[event.key];
		if (at < 0 || !stops[to]) return;
		event.preventDefault();
		stops[at].tabIndex = -1;
		stops[to].tabIndex = 0;
		stops[to].focus();
	});

	// The parts that stay
	const input = el('input', { id: 'question', type: 'text', maxlength: 500, autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false', enterkeyhint: 'search' });
	const area = el('textarea', { id: 'job', maxlength: 20000, spellcheck: 'false' });
	const label = el('label', { for: 'question' }), jobLabel = el('label', { for: 'job' });
	const other = button('', () => { force = lang === 'en' ? 'es' : 'en'; relabel(force); render(); });
	other.style.whiteSpace = 'nowrap';
	const clear = button('', () => { input.value = ''; force = ''; render(); input.focus(); });
	const promise = el('p'), jobPromise = el('p');
	const toJob = button('', () => show('job'), 'main'), toAsk = button('', () => show('ask'), 'main');
	const sample = button('', () => { area.value = t().sampleText; render(); });
	const status = el('p', { class: 'hidden', role: 'status' });
	const answer = el('div', { class: 'answer', tabindex: -1 });
	const askForm = el('form', { onsubmit: event => { event.preventDefault(); render(); } }, el('div', { class: 'field' }, input, clear), el('div', { class: 'under' }, promise, toJob));
	const jobForm = el('div', { hidden: true }, area, el('div', { class: 'under' }, jobPromise, el('div', { class: 'actions' }, sample, toAsk)));

	function relabel(code) {
		lang = code;
		const phrases = t(), first = search.first;
		label.textContent = phrases.label(first);
		jobLabel.textContent = phrases.jobLabel;
		input.placeholder = hint;
		area.placeholder = phrases.jobHint;
		promise.textContent = phrases.promise;
		jobPromise.textContent = phrases.jobPromise;
		other.textContent = phrases.other;
		other.lang = lang === 'en' ? 'es' : 'en';
		clear.textContent = phrases.clear;
		toJob.textContent = phrases.job;
		toAsk.textContent = phrases.back;
		sample.textContent = phrases.sample;
		box.lang = lang;
		drawBoard();
	}

	function show(name) {
		mode = name;
		askForm.hidden = label.hidden = mode === 'job';
		jobForm.hidden = jobLabel.hidden = mode !== 'job';
		render();
		(mode === 'job' ? area : input).focus();
	}

	function render(typing = false) {
		clearTimeout(timer);
		waiting?.abort();
		const text = mode === 'job' ? area.value : input.value;
		clear.hidden = !input.value;
		input.classList.toggle('long', input.value.length > 24);
		if (mode === 'job') {
			last = null;
			const nodes = drawJob(text);
			answer.replaceChildren(...nodes.flat(2).filter(Boolean));
			light(last?.lit ?? new Set(), !!last?.lit?.size);
		} else {
			const result = search.answer(text, { lang, force, typing });
			if (result.shape === 'wait') { timer = setTimeout(render, 450); return; }
			if (result.lang !== lang) relabel(result.lang);
			last = result;
			answer.replaceChildren(...[draw(result), next(result.next)].flat(3).filter(Boolean));
			light(result.lit, result.shape !== 'start');
		}
		// A screen reader hears the answer once, when the typing stops.
		timer = setTimeout(() => {
			const title = answer.querySelector('.title, .lead')?.textContent ?? '';
			status.textContent = mode === 'ask' && !input.value ? '' : `${title} ${last?.rows?.length ? t().ready(last.rows.length) : ''}`;
		}, typing ? 700 : 100);
	}

	function ask(text) {
		if (mode === 'job') show('ask');
		input.value = text;
		force = lang;
		render();
		answer.focus({ preventScroll: true });
		if (box.getBoundingClientRect().top < 0) box.scrollIntoView({ block: 'start' });
	}

	input.addEventListener('input', () => { force = ''; render(true); });
	input.addEventListener('keydown', event => { if (event.key === 'Escape' && input.value) { event.preventDefault(); clear.click(); } });
	// Some keyboards and tools insert a long text line by line. It is compared once, when it is complete.
	area.addEventListener('input', () => { force = ''; clearTimeout(timer); timer = setTimeout(render, 60); });

	const box = el('div', { lang, class: 'box' }, el('div', { class: 'top' }, label, jobLabel, other), askForm, jobForm, board, answer, status);
	jobLabel.hidden = true;
	root.replaceChildren(el('style', {}, CSS), box);
	relabel(lang);
	render();

	return {
		ask,
		language(code) { force = speaks(code); relabel(force); render(); },
		destroy() { clearTimeout(timer); waiting?.abort(); root.replaceChildren(); }
	};
}
