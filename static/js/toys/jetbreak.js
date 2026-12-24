// Hold to fly.
export function start(root) {
	const button = root.querySelector('button');
	const pilot = root.querySelector('.pilot');
	let height = 0;
	let speed = 0;
	let up = false;
	let frame = 0;
	let before = 0;
	function step(time) {
		const passed = before ? Math.min(0.04, (time - before) / 1000) : 0.016;
		const top = root.clientHeight * 0.5;
		before = time;
		speed = Math.max(-620, Math.min(430, speed + (up ? 900 : -1000) * passed));
		height = Math.max(0, Math.min(top, height + speed * passed));
		if (height === 0 || height === top) speed = 0;
		pilot.style.transform = `translate3d(0, ${-height}px, 0)`;
		pilot.classList.toggle('air', height > 2);
		pilot.classList.toggle('burn', up);
		frame = height > 0 || up ? requestAnimationFrame(step) : 0;
		if (!frame) before = 0;
	}
	const press = (value) => {
		up = value;
		if (up) frame ||= requestAnimationFrame(step);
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
		press(true);
	});
	button.addEventListener('keyup', () => press(false));
}
