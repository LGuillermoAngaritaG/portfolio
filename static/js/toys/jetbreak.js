// Hold to fly, and catch the people who come down over the city. All 212 have to get home.
const ALL = 212;
export function start(root) {
	const button = root.querySelector('button');
	const pilot = root.querySelector('.pilot');
	const radio = root.querySelector('.radio');
	const people = [...root.querySelectorAll('.lost-one')].map((node) => ({ node, x: 0, y: 0 }));
	let home = 0;
	let height = 0;
	let speed = 0;
	let up = false;
	let frame = 0;
	let before = 0;
	let idle = 0;

	// A group enters at the right, always high enough that somebody has to fly.
	const enter = (group, x) => {
		group.x = x;
		group.y = 0.35 + Math.random() * 0.65;
		group.many = 14 + Math.floor(Math.random() * 14);
		group.node.querySelector('b').textContent = `+${group.many}`;
	};
	const begin = () => {
		home = 0;
		people.forEach((group, i) => enter(group, 1 + i * 0.4));
	};
	function step(time) {
		const passed = before ? Math.min(0.04, (time - before) / 1000) : 0.016;
		const wide = root.clientWidth;
		const top = root.clientHeight * 0.5;
		before = time;
		speed = Math.max(-620, Math.min(430, speed + (up ? 900 : -1000) * passed));
		height = Math.max(0, Math.min(top, height + speed * passed));
		if (height === 0 || height === top) speed = 0;
		idle = height > 0 || up ? 0 : idle + passed;
		pilot.style.transform = `translate3d(0, ${-height}px, 0)`;
		pilot.classList.toggle('air', height > 2);
		pilot.classList.toggle('burn', up);

		const near = pilot.offsetLeft + pilot.offsetWidth / 2;
		for (const group of people) {
			group.x -= passed * 0.24;
			if (group.x < -0.15) enter(group, 1.05);
			const x = group.x * wide;
			const y = group.y * top;
			group.node.style.transform = `translate3d(${x}px, ${-y}px, 0)`;
			const caught =
				Math.abs(x + 24 - near) < pilot.offsetWidth * 0.32 &&
				Math.abs(y - height) < pilot.offsetHeight * 0.5;
			if (!caught || home === ALL) continue;
			home = Math.min(ALL, home + group.many);
			radio.textContent = home === ALL ? radio.dataset.end : `${home} ${radio.dataset.home}`;
			enter(group, 1.05 + Math.random() * 0.15);
		}
		const over = home === ALL && height === 0;
		root.classList.toggle('playing', !over && idle < 6);
		// Nothing moves when nobody plays, or when the sheet went to the back.
		frame = !over && idle < 6 && root.offsetParent ? requestAnimationFrame(step) : 0;
		if (!frame) before = 0;
	}
	const press = (value) => {
		up = value;
		if (!up) return;
		if (home === ALL || !people[0].many) begin();
		idle = 0;
		frame ||= requestAnimationFrame(step);
	};
	button.addEventListener('pointerdown', (event) => {
		if (event.button) return;
		button.setPointerCapture(event.pointerId);
		press(true);
	});
	for (const end of ['pointerup', 'pointercancel', 'blur'])
		button.addEventListener(end, () => press(false));
	button.addEventListener('contextmenu', (event) => event.preventDefault());
	button.addEventListener('keydown', (event) => {
		if (event.key !== ' ' && event.key !== 'Enter') return;
		event.preventDefault();
		if (!event.repeat) press(true);
	});
	button.addEventListener('keyup', () => press(false));
}
