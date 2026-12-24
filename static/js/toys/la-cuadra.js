// @ts-nocheck -- plain browser code, also used to draw the sheet at build time
// Is this rent fair? Millions of pesos a month, 24 real listings of 70 m² in Cedritos, Bogotá.
export const FAIR = [2.26, 3.91];
export const NEIGHBORS = [
	3.2, 2.7, 3.5, 2.6, 3.6, 3.05, 2.9, 3.5, 3.2, 3.9, 2.85, 3.4, 1.9, 2.2, 2.65, 2.75, 4.5, 2.65,
	3.1, 3.5, 2.95, 4.2, 3.05, 4.9
];
const pesos = (millions, lang) =>
	`$${Math.round(millions * 1e6)
		.toString()
		.replace(/\B(?=(\d{3})+$)/g, lang === 'es' ? '.' : ',')}`;

/** The verdict, in words. */
export function verdict(rent, lang) {
	const [low, high] = FAIR;
	const [over, under, fair] =
		lang === 'es'
			? ['al mes por encima de lo justo', 'al mes por debajo de lo justo', 'Está en el rango justo']
			: ['a month over the fair range', 'a month under the fair range', 'It is in the fair range'];
	const cheaper = NEIGHBORS.filter((price) => price < rent).length;
	const many = NEIGHBORS.length;
	const rest =
		lang === 'es'
			? cheaper === many
				? `Sus ${many} vecinos piden menos.`
				: `De ${many} vecinos, ${cheaper} ${cheaper === 1 ? 'pide' : 'piden'} menos.`
			: cheaper === many
				? `All ${many} neighbors ask for less.`
				: `${cheaper} of ${many} neighbors ${cheaper === 1 ? 'asks' : 'ask'} for less.`;
	const head =
		rent > high
			? `${pesos(rent - high, lang)} ${over}`
			: rent < low
				? `${pesos(low - rent, lang)} ${under}`
				: fair;
	return { price: pesos(rent, lang), head: `${head}.`, rest };
}

export function start(root, lang) {
	const input = root.querySelector('input');
	const house = root.querySelector('.mine');
	const street = root.querySelector('svg');
	const [price, head, rest] = ['price', 'head', 'rest'].map((part) =>
		root.querySelector(`[data-${part}]`)
	);
	const show = () => {
		const said = verdict(Number(input.value), lang);
		house.style.setProperty('--rent', input.value);
		price.textContent = said.price;
		head.textContent = said.head;
		rest.textContent = said.rest;
	};
	const unit = Number(street.dataset.unit);
	let from;
	house.addEventListener('pointerdown', (event) => {
		if (event.button) return;
		house.setPointerCapture(event.pointerId);
		from = [event.clientY, Number(input.value), street.getScreenCTM().d * unit];
	});
	house.addEventListener('pointermove', (event) => {
		if (!from) return;
		input.value = from[1] + (from[0] - event.clientY) / from[2];
		show();
	});
	for (const end of ['pointerup', 'pointercancel'])
		house.addEventListener(end, () => (from = undefined));
	input.addEventListener('input', show);
}
