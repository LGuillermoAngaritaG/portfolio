// @ts-nocheck
import { ASKS, BUSINESS, GRADE, IDEAS, IMPLIES, IS_PLACE, JOB, KINDS, LEVEL, NOT, PERSON, PERSONAL, PHRASES, PLACE, PRIVATE, REACH, SHORT_NAMES, SMALL_PRINT, SPOKEN, STOP, TONGUES } from './words.js';

// Finds the sentences of the portfolio that answer a question. It never writes a sentence about the person.
// A word is found only when a sentence, a title or a tag of the portfolio has it. If one is missing,
// the answer is "does not say".

const TOKEN = /c\+\+|c#|\.net\b|a\/b|ci\/cd|(?:node|next|vue|react|d3|express|three)\.js|ms\.c|ph\.d|[\p{L}\p{N}]+(?:['’]\p{L}+)*/giu;
const SPECIAL = { 'c++': 'cpp', 'c#': 'csharp', '.net': 'dotnet', 'd3.js': 'd3' };
const flat = text => text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const list = text => text.trim().split(/[\s|]+/);

export function bare(text) {
	const lower = text.toLowerCase();
	return SPECIAL[lower] ?? lower.normalize('NFD').replace(/[\u0300-\u036f.'’/]/g, '');
}
const single = word => (word.length > 3 && /[^sui]s$/.test(word) ? word.slice(0, -1) : word);
// The part of a word that does not change: improve, improved, improving.
function stem(word) {
	word = single(word);
	if (word.length > 5) word = word.replace(/(ing|ed|ando|iendo|aron|ieron|ado|ada|ido|ida)$/, '');
	return word.length > 4 ? word.replace(/(ie|y|[aeo])$/, '') : word;
}
const split = text => [...text.matchAll(TOKEN)].map(match => ({ raw: match[0], word: single(bare(match[0])), start: match.index, end: match.index + match[0].length }));
const phrase = text => split(text).map(token => token.word).join(' ');

// Letters to change to go from one word to another, up to a limit. Two swapped letters count as one.
function distance(a, b, limit) {
	if (Math.abs(a.length - b.length) > limit) return limit + 1;
	let before = [], row = Array.from({ length: b.length + 1 }, (_, i) => i);
	for (let i = 1; i <= a.length; i++) {
		const next = [i];
		for (let j = 1; j <= b.length; j++) {
			next[j] = Math.min(row[j] + 1, next[j - 1] + 1, row[j - 1] + (a[i - 1] !== b[j - 1]));
			if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) next[j] = Math.min(next[j], before[j - 2] + 1);
		}
		[before, row] = [row, next];
	}
	return row[b.length];
}

export function engine(facts) {
	const items = facts.items;
	const first = facts.name.split(' ')[0];
	const of = kind => items.filter(item => item.kind === kind);

	// Words
	const ideas = new Map(), names = new Map(), known = new Map();
	// The way a corrected word is written on the screen: "kubernetes", not the cut form that is compared.
	const shown = new Map();
	const learn = (word, weight = 1) => known.set(word, (known.get(word) ?? 0) + weight);
	const show = text => split(text).forEach(token => shown.has(token.word) || shown.set(token.word, flat(token.raw)));
	const idea = (text, key) => {
		if (!text || ideas.has(text)) return;
		ideas.set(text, `#${key}`);
		text.split(' ').forEach(word => learn(word, 3));
	};
	for (const line of IDEAS.trim().split('\n')) {
		const [key, words] = line.split(': ');
		words.split(', ').forEach(word => { idea(phrase(word), key); show(word); });
	}
	// Every tool that the portfolio lists is a word of its own, also one that is added tomorrow.
	const tools = new Map();
	for (const item of of('skill')) for (const tool of item.tags) {
		for (const name of tool.split(/[()]/).map(phrase).filter(Boolean)) if (name.length > 2) idea(name, name);
		const key = ideas.get(phrase(tool.split('(')[0])) ?? `#${SHORT_NAMES[bare(tool)]}`;
		tools.set(tool, key);
	}
	for (const item of items) {
		const titles = [...(item.kind === 'project' || item.kind === 'game' ? [item.title, ...(item.names ?? [])] : []), ...(item.kind === 'experience' || item.kind === 'education' ? [item.title.split('|')[0], (item.title_es ?? '').split('|')[0]] : [])];
		for (const title of titles.map(phrase).filter(Boolean)) {
			const short = title.replace(/^(university of|universidad de)? ?(.*?)( university)?$/, '$2').replace(/^universidad /, '');
			for (const name of new Set([title, title.replaceAll(' ', ''), short])) {
				names.set(name, [...new Set([...(names.get(name) ?? []), item])]);
				name.split(' ').forEach(word => learn(word, 3));
			}
		}
	}
	const set = text => new Set(list(text).map(single));
	const stop = new Set([...set(STOP.en), ...set(STOP.es), ...split(facts.name).map(token => token.word)]);
	const not = set(NOT), personal = set(PERSONAL), business = new Set(list(BUSINESS).map(stem)), spoken = new Set(list(SPOKEN).map(stem));
	const asks = Object.entries(ASKS).map(([name, words]) => [name, set(words)]);
	const kinds = Object.entries(KINDS).map(([name, words]) => [name, set(words)]);
	for (const words of [stop, not, personal, set(BUSINESS), ...asks.map(ask => ask[1]), ...kinds.map(kind => kind[1])]) words.forEach(word => learn(word));
	// For the first word of a phrase, the most words such a phrase has.
	const longest = new Map();
	for (const text of [...ideas.keys(), ...names.keys()]) {
		const [head, ...rest] = text.split(' ');
		longest.set(head, Math.max(longest.get(head) ?? 1, rest.length + 1));
	}

	// Join the tokens that are one idea ("large language models"), longest first.
	function join(tokens, map) {
		const found = [];
		for (let i = 0; i < tokens.length; i++) {
			let size = Math.min(longest.get(tokens[i].word) ?? 0, tokens.length - i);
			while (size && !(tokens.slice(i, i + size).every(token => token.word) && map.has(tokens.slice(i, i + size).map(token => token.word).join(' ')))) size--;
			if (!size) { found.push(tokens[i]); continue; }
			const part = tokens.slice(i, i + size);
			found.push({ raw: '', start: part[0].start, end: part[size - 1].end, value: map.get(part.map(token => token.word).join(' ')), parts: part });
			i += size - 1;
		}
		return found;
	}
	const keysOf = text => join(split(text), ideas).map(token => ({ ...token, key: token.value ?? (token.word.length > 1 ? `~${stem(token.word)}` : '') }));
	const withImplied = keys => {
		keys.exact = new Set(keys);
		for (const key of keys.exact) for (const more of IMPLIES[key.slice(1)] ?? []) keys.add(`#${more}`);
		return keys;
	};
	function wordsIn(text) {
		const keys = new Set();
		for (const token of keysOf(text)) {
			keys.add(token.key);
			// "Services in Go", but not "Go to the page" and not the "R" of a name.
			if (SHORT_NAMES[token.word] && token.start > 0 && /^[A-Z]/.test(token.raw) && !/\.\s*$/.test(text.slice(0, token.start)) && text[token.end] !== '.') keys.add(`#${SHORT_NAMES[token.word]}`);
			// "machine learning" is also found by someone who asks for "learning".
			for (const part of token.parts ?? []) if (part.word.length > 2) keys.add(`~${stem(part.word)}`);
		}
		keys.delete('');
		return withImplied(keys);
	}

	const both = (a, b) => Object.assign(new Set([...a, ...b]), { exact: new Set([...a.exact, ...b.exact]) });

	// Index
	items.forEach((item, number) => {
		item.number = number;
		const about = wordsIn([item.title, item.title_es ?? '', item.group ?? ''].join(' . '));
		const tags = withImplied(new Set(item.tags.flatMap(tag => tools.has(tag) ? [tools.get(tag)] : [...wordsIn(tag)])));
		item.about = about;
		item.tagged = tags;
		item.lines = item.facts.map(([en, es, small]) => ({
			en, es: es || null, small: !!small, item,
			keys: item.kind === 'skill' ? tags : both(wordsIn(en), wordsIn(es || ''))
		}));
		for (const text of [item.title, item.title_es ?? '', ...item.tags, ...item.facts.flatMap(fact => [fact[0], fact[1] || ''])]) {
			split(text).forEach(token => token.word.length > 1 && learn(token.word));
			show(text);
		}
	});
	const present = new Set(items.flatMap(item => [...item.about, ...item.tagged, ...item.lines.flatMap(line => [...line.keys])]));
	const jobs = of('experience');
	const now = new Date().getFullYear() + (new Date().getMonth() + 1) / 12;
	const start = Math.min(...items.filter(item => item.from).map(item => Math.floor(item.from)));

	const fixes = new Map();
	function correct(token) {
		const { word } = token, size = bare(token.raw).length, limit = size > 11 ? 2 : size > 4 ? 1 : 0;
		if (!limit || known.has(word) || /\d/.test(word)) return;
		let best = fixes.get(word) ?? null;
		if (!best) for (const [other, weight] of known) {
			if (other[0] !== word[0] || other.length < 4 || Math.abs(other.length - word.length) > limit) continue;
			const steps = distance(word, other, limit);
			// "Teach" is not "tech": a short word becomes only the name of a skill or a project.
			if (size < 7 && weight < 2) continue;
			if (steps <= limit && (!best || steps < best.steps || (steps === best.steps && weight > best.weight))) best = { other, steps, weight };
		}
		fixes.set(word, best);
		if (best) { token.word = best.other; token.fixed = shown.get(best.other) ?? best.other; }
	}

	const has = (words, token) => words.has(token.word) || words.has(bare(token.raw));

	// Words that only one of the two languages has, in the lists above and in the texts of the portfolio.
	const speaks = { en: new Set(list(STOP.en)), es: new Set(list(STOP.es)) };
	for (const words of [ASKS, KINDS].flatMap(group => Object.values(group))) {
		const [en, es] = words.split('|');
		list(en).forEach(word => speaks.en.add(word));
		list(es ?? '').forEach(word => speaks.es.add(word));
	}
	for (const item of items) for (const [en, es] of item.facts) if (es) {
		split(en).forEach(token => speaks.en.add(flat(token.raw)));
		split(es).forEach(token => speaks.es.add(flat(token.raw)));
	}
	function language(text, fallback) {
		let score = /[¿¡]/.test(text) ? 9 : /[ñáéíóú]/i.test(text) ? 2 : 0;
		for (const token of split(text)) {
			const word = flat(token.raw), spanish = speaks.es.has(word);
			if (spanish !== speaks.en.has(word)) score += spanish ? 1 : -1;
		}
		return score > 0 ? 'es' : score < 0 ? 'en' : fallback;
	}

	function read(text, lang) {
		const tokens = split(text);
		tokens.forEach(correct);
		const question = { text, lang: language(text, lang), named: [], terms: [], years: [], kinds: new Set(), asks: new Set(), tokens, not: false, personal: false, stops: 0 };
		question.corrected = tokens.filter(token => token.fixed && !stop.has(token.word)).map(token => token.fixed);
		// "R" and "Go" are also a letter and a verb: they count after a comma, "in", "use" or alone.
		tokens.forEach((token, i) => {
			const name = SHORT_NAMES[token.word];
			const before = tokens[i - 1]?.word;
			if (name && (tokens.length === 1 || /^[A-Z]/.test(token.raw) || !before || /^(in|with|know|use|used|and|or|en|con|usa|usar|usado|sabe|y|o)$/.test(before)) && tokens[i + 1]?.word !== 'to') token.word = phrase(name === 'rlang' ? 'rstudio' : 'golang');
		});
		const named = join(tokens, names).flatMap(token => {
			if (!token.value) return [token];
			question.named.push(...token.value.filter(item => !question.named.includes(item)));
			return [{ gap: true }];
		});
		for (const token of join(named, ideas)) {
			if (token.gap) continue;
			if (token.value) {
				const raw = text.slice(token.start, token.end);
				question.terms.push({ key: token.value, raw: token.parts.some(part => part.fixed) ? token.parts.map(part => part.fixed || part.raw).join(' ') : raw });
				continue;
			}
			if (/^(19|20)\d\d$/.test(token.word)) { question.years.push(+token.word); continue; }
			if (has(not, token) || (question.lang === 'es' && token.word === 'no')) question.not = true;
			let used = false;
			for (const [name, words] of kinds) if (has(words, token)) { question.kinds.add(name); used = true; }
			for (const [name, words] of asks) if (has(words, token)) { question.asks.add(name); used = true; }
			if (used || has(not, token)) continue;
			if (has(personal, token)) question.personal = true;
			else if (has(stop, token)) { question.stops++; continue; }
			question.terms.push({ key: `~${stem(token.word)}`, raw: token.fixed || token.raw, last: token.end === text.length });
		}
		// "Study app" asks for an app about studying, not for the degrees.
		if (/\b(study|estudio|estudiar)( \w+)? (apps?|projects?)|(app|proyecto|aplicacion) (de|para) (estudio|estudiar)\b/.test(flat(text))) {
			question.kinds.delete('education');
			question.terms.push({ key: `~${stem('study')}`, raw: 'study' });
		}
		question.terms = question.terms.filter((term, i, all) => all.findIndex(other => other.key === term.key) === i);
		if (question.named.length) question.terms = question.terms.filter(term => !/^~(availabl|disponibl|onlin|live|line)/.test(term.key));
		if (/\b(work(ed|s|ing)?|jobs?) (at|for)\b|trabaj\S* para\b/i.test(text) && !question.terms.some(term => term.key[0] === '#')) question.kinds.add('experience');
		return question;
	}

	const order = { experience: 0, project: 1, game: 1, certification: 2, publication: 3, education: 4, skill: 5, profile: 6 };
	// The entries where every word is found, each with the sentence that has most of them.
	// The names of journals and authors count only when the question is about publications.
	function find(terms, pool = items, options = {}) {
		const keys = terms.map(term => term.key), rows = [];
		for (const item of pool) {
			const plain = item.kind === 'publication' && !options.authors;
			const lines = plain ? [] : item.lines.filter(line => !line.small || (options.small && line.small));
			let best = null;
			for (const line of lines) {
				const inside = keys.filter(key => line.keys.has(key)).length;
				// The tags of the person belong to no sentence, so they do not complete one.
				const around = item.kind !== 'profile' || !inside;
				if (keys.every(key => line.keys.has(key) || (around && (item.about.has(key) || item.tagged.has(key)))) && inside > (best?.inside ?? -1)) best = { item, line, inside };
			}
			if (!best && !lines.length && keys.every(key => item.about.has(key) || item.tagged.has(key))) best = { item, line: item.lines[0] ?? null, inside: 0 };
			if (!best) continue;
			best.line ??= null;
			// "AWS" is also about the cloud, but a sentence that says "cloud" comes first.
			best.implied = !keys.every(key => [item.about, item.tagged, ...(best.line ? [best.line.keys] : [])].some(words => (words.exact ?? words).has(key)));
			best.tag = !best.inside && !keys.some(key => item.about.has(key));
			best.strong = keys.every(key => item.tagged.has(key) && (item.about.has(key) || best.inside > 0));
			// The other sentences of the same job or project that have all the words too.
			best.more = lines.filter(line => line !== best.line && keys.every(key => line.keys.has(key)));
			rows.push(best);
		}
		const rank = entry => (keys.some(key => ['#master', '#bachelor', '#phd', '#thesis'].includes(key)) && entry.item.kind === 'education' ? -1 : order[entry.item.kind]);
		return rows.sort((a, b) => rank(a) - rank(b) || a.implied - b.implied || b.strong - a.strong || a.tag - b.tag || a.item.number - b.item.number);
	}

	const row = (item, line = item.lines[0]) => ({ item, line: line ?? null, more: [] });
	const page = item => ({ item, line: item.lines[0] ?? null, more: item.lines.slice(1) });

	const overlaps = (item, from, to) => {
		if (item.release) return item.release[2] >= from && item.release[2] < to;
		return item.from && item.from < to && (item.to === null ? now : item.to + (item.to > item.from ? 1 / 12 : 0.01)) > from;
	};

	function answer(text, options = {}) {
		const q = read(text, options.lang ?? 'en');
		if (options.force) q.lang = options.force;
		const t = PHRASES[q.lang];
		const typed = q.terms.at(-1);
		// The last word may be half written. Wait, unless the words so far can already be answered.
		if (options.typing && typed?.last && !present.has(typed.key)) return { shape: 'wait', lang: q.lang };
		const result = { lang: q.lang, rows: [], marks: q.terms.map(term => term.key), corrected: q.corrected, ...decide(q, t) };
		result.lit = new Set(result.rows.map(entry => entry.item.number));
		result.next = suggest(q, result, t);
		return result;
	}

	// Entries about the person at work. The only ones that prove a business or a spoken language.
	const working = items.filter(item => ['experience', 'profile', 'education'].includes(item.kind));
	const inWords = (words, key) => words.has(key.slice(1));
	const says = (words, text) => new RegExp(`\\b(${words.replaceAll('{first}', flat(first))})(?!\\p{L})`, 'u').test(flat(text).replace(/[^\p{L}\p{N} ]/gu, '').trim());
	const grade = text => new RegExp(`\\b(${GRADE})\\b`).test(flat(text));

	// The words that ask for something else than a place or a spoken language: "tests in English".
	const tokensLeft = q => q.terms.filter(term => !personal.has(single(bare(term.raw))) && !spoken.has(stem(bare(term.raw)))).length;

	function decide(q, t) {
		const { terms, named, years } = q;
		const asked = name => q.asks.has(name);
		const kind = [...q.kinds][0];
		const words = terms.map(term => `“${term.raw}”`).join(' + ');
		const where = terms.length > 2 ? t.says : t.where(words);
		const none = (rows = [], title = '', message = t.none) => ({ shape: 'none', message, title, rows });

		// Nothing to look for
		if (!q.tokens.length) return { shape: 'start' };
		if (q.not) return none();
		if (says(REACH, q.text)) return { shape: 'contact', title: t.contact(first) };
		if (says(PRIVATE, q.text)) return none();
		const tongues = q.tokens.filter(token => spoken.has(stem(token.word))), tongue = tongues.map(token => `~${stem(token.word)}`);
		const about = says(PLACE, q.text) ? line => says(IS_PLACE, line.en) : says(TONGUES, q.text) || tongues.length ? line => [...line.keys].some(key => inWords(spoken, key)) : null;
		if (about && !named.length && !kind && (tongues.length || q.personal) && tokensLeft(q) < 1) {
			const rows = of('profile').flatMap(item => item.lines.filter(about).map(line => ({ item, line, more: [] }))).slice(0, 1);
			if (!rows.length) return none();
			const said = tongue.every(key => rows[0].line.keys.has(key) || rows[0].line.keys.has(ideas.get(key.slice(1))));
			return said && !grade(q.text) ? { shape: 'tool', title: t.says, rows } : none(rows, t.says);
		}
		if (q.personal && terms.length < 2 && !named.length && !kind) return none();

		// One project or one employer
		if (named.length) {
			const same = kind ? named.filter(item => item.kind === kind) : [];
			const pool = same.length ? same : named;
			const title = pool[0].title.split(' | ')[0];
			if (years.length) {
				const inYear = pool.filter(item => years.some(year => overlaps(item, year, year + 1)));
				return inYear.length ? { shape: 'time', title, rows: inYear.map(item => row(item)) } : none(pool.map(item => row(item)), t.aboutRest(title));
			}
			if (terms.length) {
				const rows = find(terms, pool, { small: true });
				if (rows.length) return { shape: 'tool', title, rows };
				return none(pool.map(item => row(item)), t.aboutRest(title));
			}
			if (asked('best') || grade(q.text) || (/\b(who|quien(es)?)\b/.test(flat(q.text)) && !/\b(who|quien) (is|es)\b/.test(flat(q.text)))) return none(pool.map(page), t.aboutRest(title));
			if (asked('time') || asked('now')) {
				const dated = pool.filter(item => item.from || item.release);
				return dated.length ? { shape: 'time', title, rows: dated.map(page) } : none(pool.map(item => row(item)), t.aboutRest(title));
			}
			return { shape: 'page', pool, title: pool.length > 1 && pool[0].kind !== 'project' ? title : '', rows: pool.map(page) };
		}

		// A year, or years
		if (years.length) {
			const from = Math.min(...years), since = /\b(since|after|from|desde|despues)\b/.test(bare(q.text)), until = /\b(before|until|antes|hasta)\b/.test(bare(q.text));
			const range = years.length > 1 ? [from, Math.max(...years) + 1] : since ? [from, 9999] : until ? [0, from] : [from, from + 1];
			let pool = items.filter(item => overlaps(item, ...range));
			if (kind) pool = pool.filter(item => item.kind === kind || (kind === 'project' && item.kind === 'game'));
			const rows = terms.length ? find(terms, pool, { authors: true }) : pool.map(item => row(item));
			if (!rows.length) return none(terms.length ? find(terms).slice(0, 4) : [], terms.length ? t.aboutRest(words) : '');
			return { shape: 'time', title: years.length > 1 ? `${from}–${range[1] - 1}` : since ? `${from}–${t.today}` : until ? t.before(from) : t.inYear(from), range, rows };
		}

		if (terms.length) {
			const field = terms.some(term => inWords(business, term.key)) && kind !== 'project';
			// "When can he start?" is not answered by an app that starts. A plain word of such a question must be in the
			// tags of an app, not only in its name or in one of its sentences.
			const chance = !kind && q.tokens.length > 2 && terms.every(term => term.key[0] === '~') && says(PERSON, q.text);
			const aside = entry => chance && ['project', 'game'].includes(entry.item.kind) && !terms.every(({ key }) => entry.item.tagged.has(key));
			const everywhere = find(terms, field ? working : items, { small: terms.some(term => SMALL_PRINT.split(' ').includes(term.key)), authors: kind === 'publication' }).filter(entry => !aside(entry));
			const wide = kind === 'project' ? ['project', 'game'] : [kind];
			const degree = entry => kind === 'education' && ['#bachelor', '#master'].some(key => entry.line?.keys.has(key));
			const rows = kind ? everywhere.filter(entry => wide.includes(entry.item.kind) || degree(entry)) : everywhere;
			if (/\b(who|quien(es)?)\b/.test(flat(q.text)) && !kind) return none(everywhere.slice(0, 4), everywhere.length ? t.aboutRest(words) : '');
			// "How many years of Python": the portfolio has the tool but not the years.
			if (asked('time') && !asked('now') && rows.length && /\b(long|many years?|years?|cuant\w+ (anos|tiempo)|anos)\b/.test(bare(q.text))) {
				const said = rows.filter(entry => entry.line && !entry.line.small && /\b\d+\+? years/.test(entry.line.en));
				if (!said.length) return none(rows.slice(0, 4), t.aboutRest(words), t.noneYears);
				return { shape: 'tool', title: where, rows: said };
			}
			if (grade(q.text) && rows.length) return none(rows.slice(0, 4), t.aboutRest(words));
			if (asked('best') && !kind && rows.length) return none(rows.slice(0, 4), t.aboutRest(words));
			if (rows.length) return { shape: 'tool', title: where, rows };
			const rest = everywhere.filter(entry => !entry.line?.small);
			if (rest.length) return none(rest.slice(0, 4), t.aboutRest(words));
			// Only part of the question is in the portfolio. Say which part.
			const parts = terms.filter(term => term.key[0] === '#').map(term => [term, find([term])]);
			const found = parts.filter(part => part[1].length);
			const lost = parts.filter(part => !part[1].length).map(part => part[0].raw);
			return {
				...none(found.flatMap(part => part[1].slice(0, 2)).filter((entry, i, all) => all.findIndex(other => other.item === entry.item) === i).slice(0, 4), found.length ? t.aboutRest(found.map(part => `“${part[0].raw}”`).join(', ')) : ''),
				lost
			};
		}

		// Only words that say what kind of answer is wanted
		if (asked('contact') && !asked('best')) return { shape: 'contact', title: t.contact(first) };
		if (asked('time') && (kind === 'experience' || !kind) && !asked('now')) {
			const rows = of('profile').flatMap(item => item.lines.filter(line => /\d+\+? years/.test(line.en) && !/last \w+ years/.test(line.en)).map(line => ({ item, line, more: [] })));
			return { shape: 'time', title: '', rows: [...rows, ...jobs.map(item => row(item))] };
		}
		if (asked('now') && (!kind || kind === 'experience')) return { shape: 'time', title: t.now, rows: jobs.filter(item => item.to === null).map(page) };
		if (kind === 'project' || (!kind && asked('made') && !asked('work'))) return { shape: 'projects', title: asked('count') ? t.count.project(of('project').length) : t.first, rows: [...of('project'), ...of('game')].map(item => row(item)) };
		if (kind) {
			const rows = of(kind).map(item => row(item));
			const listing = { shape: 'list', kind, title: asked('count') ? t.count[kind](rows.length) : t.kind[kind], rows };
			return asked('best') && kind !== 'experience' ? { ...listing, message: t.none } : listing;
		}
		if (asked('skill')) return { shape: 'skills', title: t.kind.skill, rows: of('skill').map(item => row(item)), ...(asked('best') ? { message: t.none } : {}) };
		if (asked('best') || asked('count')) return none();
		if (asked('work')) return { shape: 'list', kind: 'experience', title: t.kind.experience, rows: jobs.map(item => row(item)) };
		if (asked('who') || q.stops) return { shape: 'who', title: facts.name, rows: of('profile').map(page) };
		return none();
	}

	// Questions that this portfolio can answer, close to what was just shown.
	function suggest(q, result, t) {
		const next = t.nextNames, found = [];
		const seen = result.rows.map(entry => entry.item);
		const group = of('skill').find(item => result.marks.some(key => item.tagged.has(key)));
		const tool = group?.tags.find(tag => !result.marks.includes(tools.get(tag)) && find([{ key: tools.get(tag) }]).length > 1);
		if (tool) found.push(next.tool(tool.split(' (')[0]));
		const project = (seen.length > 6 ? [] : seen).concat(of('project')).find(item => (item.kind === 'project' || item.kind === 'game') && !q.named.includes(item));
		if (result.shape !== 'projects') found.push(next.projects());
		if (project) found.push(next.page(project.title));
		if (!['list', 'time'].includes(result.shape)) found.push(next.work(first));
		if (result.shape !== 'time') found.push(next.long(first));
		found.push(next.study(first), next.contact(first));
		return [...new Set(found)].slice(0, 4);
	}

	// Job description
	const re = words => new RegExp(`(^|[^a-z])(${words.replace(/\n/g, '')})`);
	const wants = re(JOB.wants), yes = re(JOB.yes), no = re(JOB.no), duties = re(JOB.duties), notNeeded = re(JOB.not);

	function requirements(text) {
		const found = [], skipped = [];
		let section = '';
		for (const raw of text.split(/\r?\n/)) {
			const bullet = /^\s*(?:[-*•·–▪◦✓●]|\d+[.)])\s*/.exec(raw);
			const line = raw.slice(bullet?.[0].length ?? 0).trim();
			if (!/\p{L}/u.test(line)) continue;
			const low = flat(line);
			if (!bullet && line.length < 60 && !/[.;,]$/.test(line) && (/:$/.test(line) || split(line).length < 7) && (yes.test(low) || no.test(low) || duties.test(low) || /:$/.test(line))) {
				section = no.test(low) ? 'no' : duties.test(low) ? 'duties' : yes.test(low) ? 'yes' : '';
				continue;
			}
			for (const part of line.split(/(?<=[.;!?])\s+(?=[\p{Lu}¿¡])/u)) {
				const lowPart = flat(part), offer = no.test(lowPart);
				const ideasIn = keysOf(part).some(token => token.key[0] === '#');
				const wanted = section === 'duties' ? ideasIn && !!bullet : section === 'yes' ? !!bullet || ideasIn || wants.test(lowPart) : wants.test(lowPart) || (ideasIn && !!bullet);
				(section !== 'no' && !offer && wanted && !notNeeded.test(lowPart) ? found : skipped).push(part.replace(/[.;]$/, ''));
			}
		}
		return { found, skipped };
	}

	// Words that look like the name of a tool or a place: SAP, Salesforce, ISO27001. Not the first word of the line.
	const PLAIN = /^(must|plus|nice|have|required|preferred|strong|solid|years?|etc|and|or|we|you|i|the|our|your|b2b|kpis?|q[1-4]|bonus|al|menos|senior|junior|mid|engineer|developer|manager|scientist|remote|hybrid|gmt|est|cet|b\d|c\d)$/;
	const looksNamed = (token, i) => (i > 0 && /^\p{Lu}/u.test(token.raw)) || /^\p{Lu}{2,}|\p{Ll}\p{Lu}|\p{L}\d/u.test(token.raw);

	const daily = new Set(list(JOB.daily)), plain = set(JOB.plain);
	const texts = items.map(item => ({ item, text: ` ${[item.title, ...item.tags, ...item.facts.map(fact => fact[0])].join(' ')} ` }));

	// The skills and the names in one requirement. "Spring Boot" and "Objective-C" are one name.
	function named(requirement) {
		const terms = [];
		let last = null;
		keysOf(requirement).forEach((token, i) => {
			const raw = requirement.slice(token.start, token.end);
			if (spoken.has(stem(bare(raw)))) terms.push({ key: token.key, raw });
			else if (SHORT_NAMES[token.word] && /^[A-Z]/.test(raw)) terms.push({ key: `#${SHORT_NAMES[token.word]}`, raw });
			else if (token.key[0] === '#') { if (!daily.has(token.key)) terms.push({ key: token.key, raw }); }
			else if (publications.has(token.word)) terms.push({ key: '', raw, proof: published });
			else if (last && /^[ -]$/.test(requirement.slice(last.end, token.start)) && /^\p{Lu}/u.test(raw)) {
				last.raw = requirement.slice(last.start, token.end);
				last.end = token.end;
				last.key = last.raw;
				return;
			} else if (looksNamed({ raw }, i) && !stop.has(token.word) && !PLAIN.test(token.word) && (!kinds.some(kind => kind[1].has(token.word)) || (i > 0 && /^ \p{Lu}/u.test(requirement.slice(token.end))))) {
				last = { key: raw, raw, name: true, start: token.start, end: token.end };
				terms.push(last);
				return;
			}
			last = null;
		});
		return terms;
	}
	const publications = set('publication paper publicacion articulo');
	const published = of('publication').sort((a, b) => b.tags.includes('Journal') - a.tags.includes('Journal')).slice(0, 2).map(item => row(item));

	function proof(term, keys) {
		if (term.proof) return term.proof;
		if (spoken.has(stem(bare(term.raw)))) return find([{ key: `~${stem(bare(term.raw))}` }, { key: term.key }].slice(term.key[0] === '#' ? 1 : 0, term.key[0] === '#' ? 2 : 1), working).slice(0, 1);
		// A name that is not in the list of ideas must be in the portfolio letter by letter.
		if (term.name) return texts.filter(entry => entry.text.split(/[\s,;:()|·]+/).join(' ').includes(` ${term.raw} `)).slice(0, 2).map(entry => row(entry.item, entry.item.lines.find(line => line.en.includes(term.raw))));
		// The sentence that also has the other words of the requirement says more.
		const covers = line => keys.filter(key => line?.keys.has(key)).length;
		const extra = entry => Math.max(0, keys.filter(key => entry.line?.keys.has(key) || entry.item.about.has(key)).length - 1);
		const all = find([term]).map(entry => ({ ...entry, line: entry.more.reduce((a, b) => (covers(b) > covers(a) ? b : a), entry.line) }));
		const kindsSeen = new Set();
		// Two proofs of a different kind say more than two of the same kind.
		return [...all.filter(entry => !kindsSeen.has(entry.item.kind) && kindsSeen.add(entry.item.kind)), ...all].filter((entry, i, list) => list.findIndex(other => other.item === entry.item) === i).sort((a, b) => weight(a) - 3.5 * extra(a) - weight(b) + 3.5 * extra(b)).slice(0, 2);
	}
	// What a reader believes first: a job, a certificate in the subject, a project.
	const weight = entry => ({ education: 0, experience: 0.5, certification: 2, project: 3, game: 3, publication: 4, profile: 5, skill: 6 })[entry.item.kind] + (entry.implied ? 2 : 0) + (entry.tag ? 2 : 0);

	function compare(text, lang = 'en', force = '') {
		lang = force || language(text, lang);
		const t = PHRASES[lang];
		const { found, skipped } = requirements(text);
		const said = items.flatMap(item => item.lines.flatMap(line => {
			const years = item.kind === 'profile' && /(\d+)(\+?) years of (?:\w+ )?experience/.exec(line.en);
			return years ? [{ item, line, years: +years[1], text: years[0], keys: wordsIn(line.en.slice(0, years.index)) }] : [];
		}))[0];
		const rows = found.map(requirement => {
			const terms = named(requirement);
			// The words that say what is asked, without "experience", "strong" and the like.
			const content = keysOf(requirement).filter(token => token.key && !token.parts && !stop.has(token.word) && !wants.test(token.word) && !plain.has(token.word));
			let parts = terms.filter((term, i) => terms.findIndex(other => other.key === term.key) === i).map(term => ({ ...term, raw: /^(teams? of|team|equipo de)$/i.test(term.raw) ? t.people : term.raw, proof: proof(term, [...new Set([...terms.map(other => other.key), ...content.map(token => token.key)])]) }));
			let note = '', less = false;
			const years = /(\d+)\s*(?:\+|-|–|to|a)?\s*\d*\s*\+?\s*(?:years?|yrs|anos)/.exec(flat(requirement));
			if (years) {
				// "6+ years" is proof for years in the same field, or in no field. Not for years in nursing.
				const field = keysOf(requirement).filter(token => !token.parts && !/^\d+$/.test(token.word) && !stop.has(token.word) && !plain.has(token.word));
				// "Machine learning or data science" asks for one of the two.
				const known = part => said.keys.has(part.key), either = /\b(or|o|u)\b/.test(flat(requirement));
				if (said && (parts.every(known) || (either && parts.some(known))) && (parts.length || !field.length)) {
					const entry = [{ item: said.item, line: said.line, more: [] }];
					parts = parts.length ? parts.map(part => known(part) ? { ...part, proof: entry } : part) : [{ key: '', raw: years[0], proof: entry }];
					less = +years[1] > said.years;
					if (less) note = t.yearsLess(lang === 'es' ? `${said.years}+ años` : said.text);
				} else if (parts.some(part => part.proof.length)) note = t.noYearsFor;
			}
			if (!parts.length && !years) {
				// No name of a tool: every word that is left must be in one sentence, and one word alone is chance.
				// "Thin films or coatings" asks for one of the two, so each side is tried when the whole is not found.
				const whole = [content], sides = requirement.split(/\s(?:or|o|u)\s/i).map(side => content.filter(token => side.includes(requirement.slice(token.start, token.end))));
				for (const left of sides.length > 1 ? [...whole, ...sides] : whole) {
					const all = left.length > 1 && !left.some(token => inWords(business, token.key)) ? find(left).slice(0, 2) : [];
					if (!all.length) continue;
					parts = [{ key: '', keys: left.map(token => token.key), raw: requirement, proof: all }];
					break;
				}
			}
			if (!note && parts.some(part => part.proof.length && spoken.has(stem(bare(part.raw)))) && new RegExp(`\\b(${LEVEL})`).test(flat(requirement))) note = t.noLevelFor;
			const proven = parts.filter(part => part.proof.length).length;
			return { requirement, parts, note, less, state: !proven ? 'none' : proven < parts.length || note ? 'part' : 'proof' };
		});
		const missing = [...new Map(rows.flatMap(entry => entry.parts.length && !entry.less ? entry.parts.filter(part => !part.proof.length).map(part => part.raw) : [entry.requirement]).map(name => [flat(name), name])).values()];
		return { lang, rows, missing, skipped, lit: new Set(rows.flatMap(entry => entry.parts.flatMap(part => part.proof.map(proof => proof.item.number)))) };
	}

	// Where the found words are in a sentence, to mark them.
	function marks(text, keys) {
		const wanted = new Set(keys);
		return keysOf(text).filter(token => token.word?.length !== 1 || SHORT_NAMES[token.word] ? wanted.has(token.key) || (IMPLIES[token.key.slice(1)] ?? []).some(more => wanted.has(`#${more}`)) || (token.parts ?? []).some(part => wanted.has(`~${stem(part.word)}`)) || (SHORT_NAMES[token.word] && wanted.has(`#${SHORT_NAMES[token.word]}`) && /^[A-Z]/.test(token.raw)) : false).map(token => [token.start, token.end]);
	}

	return { answer, compare, marks, items, of, first, start, now, contacts: facts.contacts, name: facts.name, url: facts.url };
}
