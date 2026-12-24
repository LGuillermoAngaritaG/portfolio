// @ts-nocheck -- plain browser code, also used to draw the sheet at build time
// A real test of a rule, on prices that are a random walk. Any rule that wins here wins by luck.
const PRICES = (() => {
	let seed = 47;
	let price = 100;
	const next = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
	return Array.from({ length: 620 }, () => (price *= 1 + (next() + next() + next() - 1.5) * 0.026));
})();
const FROM = 120;

/** Buy when the price is above its average of some days. Each trade costs 0.1%. */
export function backtest(days) {
	const rule = [];
	const hold = [];
	let cash = 10000;
	let inside = false;
	for (let i = FROM; i < PRICES.length; i++) {
		const mean = PRICES.slice(i - days, i).reduce((sum, price) => sum + price, 0) / days;
		const want = PRICES[i - 1] > mean;
		if (want !== inside) cash *= 0.999;
		inside = want;
		if (inside) cash *= PRICES[i] / PRICES[i - 1];
		rule.push(cash);
		hold.push((10000 * PRICES[i]) / PRICES[FROM - 1]);
	}
	const path = (line) =>
		line
			.map((value, i) =>
				i % 4 && i < line.length - 1
					? ''
					: `${i ? 'L' : 'M'}${((i / (line.length - 1)) * 600).toFixed(0)} ${(250 - ((value - 6000) / 9000) * 240).toFixed(0)}`
			)
			.join('');
	return { rule: cash, hold: hold.at(-1), rulePath: path(rule), holdPath: path(hold) };
}

export function start(root, lang) {
	const input = root.querySelector('input');
	const [line, days, money, tries] = ['.rule', '[data-days]', '[data-money]', '[data-tries]'].map(
		(name) => root.querySelector(name)
	);
	// The answer comes when the hand rests, so that running over the bar is one try and not fifty.
	const tried = new Set([input.value]);
	let timer;
	input.addEventListener('input', () => {
		const result = backtest(Number(input.value));
		line.setAttribute('d', result.rulePath);
		days.textContent = input.value;
		money.textContent = `$${Math.round(result.rule)
			.toString()
			.replace(/\B(?=(\d{3})+$)/g, lang === 'es' ? '.' : ',')}`;
		clearTimeout(timer);
		timer = setTimeout(() => {
			tried.add(input.value);
			const { many, win } = tries.dataset;
			tries.textContent = `${tried.size} ${result.rule > result.hold ? win : many}`;
		}, 200);
	});
}
