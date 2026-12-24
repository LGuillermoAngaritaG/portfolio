import { marked } from 'marked';
import matter from 'gray-matter';
import { isPublished } from './publication';
import { basename, join } from 'path';
import { readFileSync, readdirSync } from 'fs';
import { processImagePath } from './imageUtils';
import { projectDetails, projectShot } from './projectDetails';
import { sortByOrderAndDate } from './dateSortUtils';
import type { MarkdownContent } from '$lib/types/types';

/**
 * Load and process markdown files from a directory
 * @param directory - The directory path containing markdown files
 * @returns Array of processed markdown content
 */
export function loadMarkdownFiles(directory: string): MarkdownContent[] {
	try {
		// Normalize the path to always include src and remove any trailing slashes
		const normalizedPath = directory
			.replace(/\/$/, '') // remove trailing slash
			.replace(/^\//, ''); // remove leading slash

		// Ensure path starts with src/
		const pathWithSrc = normalizedPath.startsWith('src/')
			? normalizedPath
			: `src/${normalizedPath}`;

		const fullPath = join(process.cwd(), pathWithSrc);

		// Extract section type from path for image processing
		const sectionType = pathWithSrc.split('/').pop() || 'default';

		const files = readdirSync(fullPath).filter((file) => file.endsWith('.md'));
		const content = files
			.map((file) => {
				const raw = readFileSync(join(fullPath, file), 'utf-8');
				const slug = basename(file, '.md');
				const { data: metadata, content: markdown } = matter(raw);
				if (!isPublished(metadata)) return null;
				const details = projectDetails(slug);
				const html = marked.parse(details?.body ?? markdown) as string;

				// Safely process image with error handling
				let processedImage = '';
				if (details) {
					processedImage = projectShot(slug, 'list');
				} else if (metadata.image) {
					try {
						processedImage = processImagePath(metadata.image, fullPath, sectionType);
					} catch (imageError) {
						console.warn(
							`Warning: Could not process image "${metadata.image}" for ${slug}:`,
							imageError
						);
						// Fallback to empty string - this will prevent the image from showing but won't break the section
						processedImage = '';
					}
				}

				return {
					slug,
					metadata: {
						title: metadata.title ?? 'Untitled',
						date: metadata.date || '',
						link: metadata.link || '',
						tags: Array.isArray(metadata.tags)
							? metadata.tags
							: metadata.tags?.split(',').map((t: string) => t.trim()) || [],
						description: details?.description || metadata.description || '',
						skip: metadata.skip || false,
						display_order:
							typeof metadata.display_order === 'number' ? metadata.display_order : Infinity,
						image: processedImage,
						image_alt: details?.image_alt || metadata.image_alt,
						image_fit: details ? 'cover' : metadata.image_fit
					},
					html
				};
			})
			.filter((item): item is NonNullable<typeof item> => item !== null);

		// Sort by order and date
		content.sort(sortByOrderAndDate);

		return content;
	} catch (e) {
		console.warn(`Warning: Could not load files from directory ${directory}:`, e);
		return [];
	}
}

/**
 * Calculate tag frequencies and get all tags sorted by frequency
 * @param items - Array of items with metadata containing tags
 * @returns Array of tags sorted by frequency (most frequent first)
 */
export function getTagsByFrequency(
	items: Array<{ metadata: { tags?: string[] | string } }>
): string[] {
	const tagFrequency: { [key: string]: number } = {};
	items.forEach((item) => {
		const tags = item.metadata.tags || [];
		(Array.isArray(tags) ? tags : tags.split(',').map((t: string) => t.trim())).forEach(
			(tag: string) => {
				tagFrequency[tag] = (tagFrequency[tag] || 0) + 1;
			}
		);
	});
	return Object.entries(tagFrequency)
		.sort(([, a], [, b]) => b - a)
		.map(([tag]) => tag);
}
