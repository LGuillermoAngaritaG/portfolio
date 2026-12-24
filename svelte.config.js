import adapter from '@sveltejs/adapter-static';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';
import fs from 'fs';
import path from 'path';
import * as yaml from 'js-yaml';

const dataFilePath = path.join(process.cwd(), 'src', 'content', 'data', 'portfolio-data.yaml');

// Add error handling for file reading
let portfolioData;
try {
	portfolioData = yaml.load(fs.readFileSync(dataFilePath, 'utf-8'));
} catch (error) {
	console.error('Error reading portfolio-data.yaml:', error);
	portfolioData = { settings: { basePath: '' } };
}
/** @type {import('@sveltejs/kit').Config} */
const config = {
	preprocess: vitePreprocess(),

	kit: {
		// Styles go inside the page: one request less before the first text.
		inlineStyleThreshold: Infinity,
		adapter: adapter({
			pages: 'build',
			assets: 'build',
			precompress: false,
			// Blog pages are only built when a post is published. The tests check all other addresses.
			strict: false
		}),

		alias: {
			$components: './src/components',
			$lib: './src/lib',
			$utils: './src/utils',
			$routes: './src/routes',
			$content: './src/content'
		},

		paths: {
			// Apply '/your-repo-name' only when building for production (npm run build)
			// Use an empty string '' for local development (npm run dev)
			base: process.env.NODE_ENV === 'production' ? portfolioData.settings.basePath : ''
		}
	}
};

export default config;
