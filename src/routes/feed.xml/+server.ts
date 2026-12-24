import { posts } from '$lib/posts';
import { SITE, name } from '$lib/career';

export const prerender = true;
const xml = (value: string) =>
	value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');

export const GET = () =>
	new Response(
		`<?xml version="1.0"?><rss version="2.0"><channel><title>${name}</title><link>${SITE}/</link><description>Published writing by ${name}</description>${posts()
			.map(
				({ slug, title, description }) =>
					`<item><title>${xml(title)}</title><description>${xml(description)}</description><link>${SITE}/blogs/${slug}/</link></item>`
			)
			.join('')}</channel></rss>`,
		{ headers: { 'Content-Type': 'application/rss+xml' } }
	);
