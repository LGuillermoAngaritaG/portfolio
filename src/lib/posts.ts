import { readdirSync, readFileSync } from 'node:fs';
import matter from 'gray-matter';
import { isPublished } from './publication';

const FOLDER = 'src/content/blogs';

/** Blog posts with "publication: published". There are none today, so nothing is listed. */
export const posts = () =>
	readdirSync(FOLDER)
		.filter((file) => file.endsWith('.md'))
		.map((file) => {
			const { data, content } = matter(readFileSync(`${FOLDER}/${file}`, 'utf8'));
			return {
				data,
				content,
				slug: file.replace(/\.md$/, ''),
				title: String(data.title ?? 'Untitled'),
				description: String(data.description ?? '')
			};
		})
		.filter(({ data }) => isPublished(data));
