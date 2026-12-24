import { posts } from '$lib/posts';
import { SITE } from '$lib/career';
import { apps } from '$lib/site';

export const prerender = true;

export function GET() {
	const both = ['', 'cv/', ...apps.map((app) => app.path)];
	const other = (path: string) =>
		`<xhtml:link rel="alternate" hreflang="en" href="${SITE}/${path}"/><xhtml:link rel="alternate" hreflang="es" href="${SITE}/es/${path}"/>`;
	const urls = [
		...both.flatMap((path) =>
			['', 'es/'].map((lang) => `<url><loc>${SITE}/${lang}${path}</loc>${other(path)}</url>`)
		),
		...posts().map(({ slug }) => `<url><loc>${SITE}/blogs/${slug}/</loc></url>`)
	];
	return new Response(
		`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${urls.join('')}</urlset>`,
		{ headers: { 'Content-Type': 'application/xml' } }
	);
}
