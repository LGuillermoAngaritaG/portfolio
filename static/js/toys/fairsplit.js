// @ts-nocheck -- plain browser code, also used to draw the sheet at build time
// A tank is as wide as an income. The water is what each one pays of a bill of $800.
const INCOME = 5000;
const BILL = 800;
export const money = (value, lang) =>
	`$${Math.round(value)
		.toString()
		.replace(/\B(?=(\d{3})+$)/g, lang === 'es' ? '.' : ',')}`;

/** For each of the two: the income, what it pays, and which part of the income that is. */
export const split = (share, half) =>
	[share, 100 - share].map((part) => {
		const earns = (INCOME * part) / 100;
		const pays = half ? BILL / 2 : (BILL * part) / 100;
		return { earns, pays, part: Math.round((pays / earns) * 100) };
	});

export function start(root, lang) {
	const input = root.querySelector('[type=range]');
	const modes = root.querySelectorAll('[type=radio]');
	const box = root.querySelector('.tanks');
	const tanks = box.querySelectorAll('.tank');
	const say = root.querySelector('[data-say]');
	const show = () => {
		const half = modes[1].checked;
		const both = split(Number(input.value), half);
		box.style.setProperty('--share', input.value);
		both.forEach(({ earns, pays, part }, i) => {
			tanks[i].style.setProperty('--level', part / 45);
			tanks[i].querySelector('[data-pays]').textContent = money(pays, lang);
			tanks[i].querySelector('[data-earns]').textContent = money(earns, lang);
			tanks[i].querySelector('[data-part]').textContent = `${part}%`;
		});
		say.textContent = both[0].part === both[1].part ? say.dataset.level : say.dataset.uneven;
	};
	let holding = false;
	const follow = (event) => {
		if (!holding) return;
		const { left, width } = box.getBoundingClientRect();
		input.value = ((event.clientX - left) / width) * 100;
		show();
	};
	box.addEventListener('pointerdown', (event) => {
		holding = !event.button;
		box.setPointerCapture(event.pointerId);
		follow(event);
	});
	box.addEventListener('pointermove', follow);
	for (const end of ['pointerup', 'pointercancel'])
		box.addEventListener(end, () => (holding = false));
	for (const control of [input, ...modes]) control.addEventListener('input', show);
}
