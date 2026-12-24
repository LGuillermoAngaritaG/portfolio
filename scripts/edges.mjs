// Draws the torn edges once: node scripts/edges.mjs  ->  src/edges.css
// Each edge is a tile that repeats, used as a mask, so one shape works in every color.
import { writeFileSync } from 'node:fs';

function random(seed) {
	return () => {
		seed = (seed + 0x6d2b79f5) | 0;
		let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
		t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
		return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
	};
}

/** Heights of a torn line. Waves of different lengths, and the end meets the start. */
function line(count, waves, seed) {
	const next = random(seed);
	const layers = waves.map(([size, height]) => ({
		knots: Array.from({ length: Math.round(count / size) }, () => (next() * 2 - 1) * height),
		size: count / Math.round(count / size)
	}));
	return Array.from({ length: count + 1 }, (_, i) =>
		layers.reduce((sum, { knots, size }) => {
			const at = i / size;
			const from = Math.floor(at);
			const part = at - from;
			return (
				sum + knots[from % knots.length] * (1 - part) + knots[(from + 1) % knots.length] * part
			);
		}, 0)
	);
}

const STEP = 4;
const DEPTH = 32;
const round = (value) => String(Math.round(value * 10) / 10).replace(/^(-?)0\./, '$1.');

function tile(length, heights, across) {
	let at = [0, 0];
	const path = heights
		.map((height, i) => {
			const point = [i * STEP, Number(round(height))];
			const move = [point[0] - at[0], point[1] - at[1]];
			at = point;
			const [x, y] = across ? move : [-move[1], move[0]];
			return i ? `${round(x)} ${round(y)}` : null;
		})
		.filter(Boolean)
		.join(' ')
		.replaceAll(' -', '-');
	const first = round(heights[0]);
	const svg = across
		? `<svg xmlns='http://www.w3.org/2000/svg' width='${length}' height='${DEPTH}'><path d='M0 ${DEPTH}V${first}l${path}V${DEPTH}z'/></svg>`
		: `<svg xmlns='http://www.w3.org/2000/svg' width='${DEPTH}' height='${length}'><path d='M0 0H${round(DEPTH - heights[0])}l${path}H0z'/></svg>`;
	return `url("data:image/svg+xml,${svg.replaceAll('<', '%3C').replaceAll('>', '%3E')}")`;
}

function edge(length, seed) {
	const count = length / STEP;
	const paper = line(
		count,
		[
			[60, 5.5],
			[19, 2.6],
			[6, 1.6],
			[2, 1]
		],
		seed
	).map((height) => height + 19);
	const fibre = line(
		count,
		[
			[24, 2],
			[5, 1.5],
			[1, 1.1]
		],
		seed + 1
	).map((height, i) => Math.max(0.5, paper[i] - 6.5 + height));
	return [paper, fibre];
}

const [paperX, fibreX] = edge(1440, 7);
const [paperY, fibreY] = edge(1000, 41);
writeFileSync(
	'src/edges.css',
	`/* Made by scripts/edges.mjs. */\n:root {\n\t--tear-x: ${tile(1440, paperX, true)};\n\t--fibre-x: ${tile(1440, fibreX, true)};\n\t--tear-y: ${tile(1000, paperY, false)};\n\t--fibre-y: ${tile(1000, fibreY, false)};\n}\n`
);
