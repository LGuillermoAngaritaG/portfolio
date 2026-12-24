// The pictures that people see when they share a link: static/share/<page>-<language>.jpg
//   npm install --no-save playwright-core
//   npm run dev        (in another terminal)
//   node scripts/share.mjs [http://localhost:5173] [id of one app]
// The label (online or not) is left out, so the pictures stay true when online.yaml changes.
import { mkdirSync, readFileSync } from 'node:fs';
import * as yaml from 'js-yaml';
import { chromium } from 'playwright-core';

const [site = 'http://localhost:5173', only] = process.argv.slice(2);
const apps = yaml.load(readFileSync('src/content/data/apps.yaml', 'utf8'));
const pages = [
	['home', ''],
	...apps.map(({ id, type = 'projects' }) => [id, `${type}/${id}/`])
].filter(([id]) => !only || id === only);

mkdirSync('static/share', { recursive: true });
const browser = await chromium.launch({ executablePath: process.env.BROWSER_PATH });
const page = await browser.newPage({
	viewport: { width: 1200, height: 630 },
	colorScheme: 'light',
	reducedMotion: 'reduce'
});
for (const [id, path] of pages) {
	for (const lang of ['en', 'es']) {
		await page.goto(`${site}/${lang === 'es' ? 'es/' : ''}${path}`, { waitUntil: 'load' });
		await page.addStyleTag({
			content: `.top, .status, .acts, .turn, .more, .opening .lead { display: none !important }
				.who { padding-top: 56px !important } .hero { min-height: 640px !important }
				.opening { min-height: 640px; padding-block: 0 24px !important }`
		});
		await page.evaluate(() => document.fonts.ready);
		await page.waitForTimeout(150);
		await page.screenshot({ path: `static/share/${id}-${lang}.jpg`, type: 'jpeg', quality: 80 });
	}
}
await browser.close();
