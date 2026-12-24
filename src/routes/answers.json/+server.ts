export const prerender = true;
import { json } from '@sveltejs/kit';
import { facts } from '$lib/answers';

export const GET = () => json(facts());
