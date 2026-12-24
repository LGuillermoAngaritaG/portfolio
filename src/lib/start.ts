// @ts-expect-error the package has no types here
import { JSDOM } from 'jsdom';
import { facts } from './answers';
import type { Lang } from './site';
// The browser loads the same files from static/answers.
import { start } from '../../static/answers/view.js';

/** The answers as they look before the first question, drawn while the site is built. */
export async function startState(lang: Lang): Promise<string> {
	const { window } = new JSDOM('<div id="box"></div>');
	const box = window.document.getElementById('box')!;
	const before = globalThis.document;
	globalThis.document = window.document;
	try {
		start(box, { facts: facts(), language: lang });
		return box.shadowRoot!.innerHTML;
	} finally {
		globalThis.document = before;
	}
}
