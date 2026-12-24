import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig, type Plugin } from 'vite';

// The pages are plain HTML (csr = false), so the browser never runs the code that reads files.
// SvelteKit still compiles that code for the browser, and needs these names to exist.
const noFilesInTheBrowser: Plugin = {
	name: 'no-files-in-the-browser',
	enforce: 'pre',
	resolveId: (id, _from, { ssr }) => (!ssr && id === 'node:fs' ? '\0no-files' : undefined),
	load: (id) =>
		id === '\0no-files'
			? 'export const existsSync = 0, openSync = 0, readFileSync = 0, readSync = 0, closeSync = 0;'
			: undefined
};

// Only reviewed images in static/ are public. Draft Markdown assets are not copied.
export default defineConfig({ plugins: [noFilesInTheBrowser, sveltekit()] });
