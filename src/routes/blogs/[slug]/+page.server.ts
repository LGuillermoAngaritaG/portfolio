import { error } from '@sveltejs/kit';
import { marked } from 'marked';
import { posts } from '$lib/posts';

// There is no published post today, so there may be no page to build.
export const prerender = 'auto';
export const entries = () => posts().map(({ slug }) => ({ slug }));

export const load = async ({ params }) => {
	const post = posts().find(({ slug }) => slug === params.slug);
	if (!post) error(404);
	return {
		slug: post.slug,
		title: post.title,
		description: post.description,
		html: await marked.parse(post.content)
	};
};
