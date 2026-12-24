import { join } from 'path';
import { existsSync, readFileSync } from 'fs';
import * as yaml from 'js-yaml';
import { processImagePath } from './imageUtils';

export interface ProjectDetails {
	description: string;
	image_alt: string;
	links: Record<string, string>;
	body: string;
}

const details = yaml.load(
	readFileSync(join(process.cwd(), 'src', 'content', 'data', 'project-details.yaml'), 'utf-8')
) as Record<string, ProjectDetails>;

/** The words of a project that replace the generated ones, if there are any. */
export function projectDetails(slug: string): ProjectDetails | undefined {
	return details[slug];
}

/** The real picture of a project: the large one for its page, the small one for the list. */
export function projectShot(slug: string, size: 'page' | 'list'): string {
	const file = `shots/${slug}${size === 'list' ? '-s' : ''}.webp`;
	if (!existsSync(join(process.cwd(), 'static', file)))
		throw new Error(`Missing picture: static/${file}`);
	return processImagePath(file, '', '');
}
