// The whole page works without this file. It adds the pulling, the timers and the answers.
const all = (selector, inside = document) => [...inside.querySelectorAll(selector)];
const one = (selector, inside = document) => inside.querySelector(selector);
const calm = matchMedia('(prefers-reduced-motion: reduce)');

// Dark or light
for (const button of all('[data-theme-switch]')) {
	button.hidden = false;
	button.addEventListener('click', () => {
		const root = document.documentElement;
		const now =
			root.dataset.theme ?? (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
		root.dataset.theme = now === 'dark' ? 'light' : 'dark';
		try {
			localStorage.setItem('paper', root.dataset.theme);
		} catch {
			// Without storage the choice lasts until the page is closed.
		}
	});
}
for (const button of all('[data-print]')) {
	button.hidden = false;
	button.addEventListener('click', () => print());
}

// The pile: pull the top sheet away and it goes to the back.
function startPile(pile) {
	const leaves = all('.leaf', pile);
	const play = one('[data-play]', pile);
	let playing = !calm.matches;
	let seen = true;
	let timer;
	let held;

	const top = () => leaves.find((leaf) => leaf.dataset.at === '0');
	const place = (leaf, at) => {
		leaf.dataset.at = at;
		leaf.inert = at > 0;
	};
	function pull(way) {
		const leaf = top();
		if (leaf.classList.contains('gone')) return;
		leaf.classList.add('gone');
		leaf.style.transform = `translateX(${way * 112}%) rotate(${way * 4}deg)`;
		for (const other of leaves) if (other !== leaf) place(other, other.dataset.at - 1);
		place(leaf, leaves.length - 1);
		setTimeout(
			() => {
				leaf.classList.add('held');
				leaf.classList.remove('gone');
				leaf.style.transform = '';
				requestAnimationFrame(() => leaf.classList.remove('held'));
			},
			calm.matches ? 0 : 320
		);
		wait();
	}
	function wait() {
		clearTimeout(timer);
		if (playing && seen && !document.hidden) timer = setTimeout(() => pull(1), 6500);
	}
	function setPlaying(value) {
		playing = value;
		play.classList.toggle('off', !playing);
		play.setAttribute('aria-label', playing ? play.dataset.pause : play.dataset.go);
		pile.setAttribute('aria-live', playing ? 'off' : 'polite');
		wait();
	}

	pile.addEventListener('pointerdown', (event) => {
		if (event.target.closest('.turn')) return;
		setPlaying(false);
		const leaf = event.target.closest('.leaf');
		if (event.button || !leaf || leaf.dataset.at !== '0') return;
		held = {
			leaf,
			id: event.pointerId,
			x: event.clientX,
			y: event.clientY,
			time: event.timeStamp,
			moved: 0
		};
	});
	pile.addEventListener('pointermove', (event) => {
		if (!held || event.pointerId !== held.id) return;
		held.moved = event.clientX - held.x;
		if (!held.leaf.classList.contains('held')) {
			if (Math.abs(held.moved) < 6) return;
			held.leaf.classList.add('held');
			pile.setPointerCapture(event.pointerId);
		}
		held.leaf.style.transform = `translateX(${held.moved}px) rotate(${(held.moved / pile.clientWidth) * 5}deg)`;
	});
	const drop = (event) => {
		if (!held || event.pointerId !== held.id) return;
		const { leaf, moved, time } = held;
		held = undefined;
		if (!leaf.classList.contains('held')) return;
		leaf.classList.remove('held');
		const speed = Math.abs(moved) / (event.timeStamp - time);
		const far = Math.abs(moved) > pile.clientWidth * 0.22 || (speed > 0.45 && Math.abs(moved) > 30);
		// One frame, so that the way out starts where the finger was.
		requestAnimationFrame(() => {
			if (event.type === 'pointerup' && far) pull(Math.sign(moved));
			else leaf.style.transform = '';
		});
		// The press that ends a pull is not a press on the link under it.
		addEventListener('click', (click) => click.preventDefault(), { capture: true, once: true });
		setTimeout(() => dispatchEvent(new Event('click')), 0);
	};
	pile.addEventListener('pointerup', drop);
	pile.addEventListener('pointercancel', drop);
	pile.addEventListener('dragstart', (event) => event.preventDefault());
	pile.addEventListener('focusin', (event) => {
		if (!event.target.closest('[data-play]') && event.target.matches(':focus-visible'))
			setPlaying(false);
	});
	one('[data-next]', pile).addEventListener('click', () => {
		setPlaying(false);
		pull(1);
	});
	play.addEventListener('click', () => setPlaying(!playing));
	document.addEventListener('visibilitychange', wait);
	new IntersectionObserver(([entry]) => {
		seen = entry.isIntersecting;
		wait();
	}).observe(pile);

	// The picture of the second sheet comes after the first one is there.
	const ready = () => pile.classList.add('ready');
	if (document.readyState === 'complete') ready();
	else addEventListener('load', ready, { once: true });
	one('.turn', pile).hidden = false;
	setPlaying(playing);
}
for (const pile of all('[data-pile]')) startPile(pile);

// The old version over the new one
for (const [index, tear] of all('[data-tear]').entries()) {
	const stage = one('.stage', tear);
	const grip = one('.grip', tear);
	const input = one('input', grip);
	const show = (value, slow = false) => {
		tear.classList.toggle('slow', slow && !calm.matches);
		input.value = value;
		tear.style.setProperty('--p', input.value);
	};
	let holding = false;
	input.step = 'any';
	grip.hidden = false;
	const follow = (event, slow) => {
		const box = stage.getBoundingClientRect();
		show(((event.clientX - box.left) / box.width) * 100, slow);
	};
	input.addEventListener('input', () => show(input.value));
	input.addEventListener('keydown', (event) => {
		const step = { ArrowLeft: -5, ArrowDown: -5, ArrowRight: 5, ArrowUp: 5 }[event.key];
		if (!step) return;
		event.preventDefault();
		show(Number(input.value) + step);
	});
	stage.addEventListener('pointerdown', (event) => {
		if (event.button) return;
		holding = true;
		if (event.pointerType === 'mouse') stage.setPointerCapture(event.pointerId);
		follow(event, true);
	});
	stage.addEventListener('pointermove', (event) => holding && follow(event, false));
	for (const end of ['pointerup', 'pointercancel'])
		stage.addEventListener(end, () => (holding = false));
	stage.addEventListener('dragstart', (event) => event.preventDefault());

	// The first one opens itself once, to show how it works.
	if (index === 0 && !calm.matches) {
		show(100);
		const watch = new IntersectionObserver(
			([entry]) => {
				if (!entry.isIntersecting) return;
				watch.disconnect();
				if (!holding) show(50, true);
			},
			{ threshold: 0.45 }
		);
		watch.observe(stage);
	}
}

// Both bars take as long as the real thing took.
for (const race of all('[data-race]')) {
	const button = one('button', race);
	const seconds = race.dataset.race.split(' ').map(Number);
	const bars = all('.track i', race);
	const clocks = all('output', race);
	const final = clocks.map((clock) => clock.textContent);
	const comma = document.documentElement.lang === 'es' ? ',' : '.';
	let running = [];
	race.hidden = false;
	const stop = () => {
		running.forEach((animation) => animation.cancel());
		running = [];
		clocks.forEach((clock, i) => (clock.textContent = final[i]));
		button.textContent = button.dataset.start;
	};
	button.addEventListener('click', () => {
		if (running.length) return stop();
		button.textContent = button.dataset.stop;
		running = bars.map((bar, i) =>
			bar.animate([{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }], seconds[i] * 1000)
		);
		const mine = running;
		const tick = () => {
			if (running !== mine) return;
			const at = Math.max(...mine.map((animation) => Number(animation.currentTime ?? 0))) / 1000;
			clocks.forEach((clock, i) => {
				clock.textContent =
					mine[i].playState === 'finished' ? final[i] : `${at.toFixed(1).replace('.', comma)} s`;
			});
			if (mine.every((animation) => animation.playState === 'finished')) stop();
			else requestAnimationFrame(tick);
		};
		requestAnimationFrame(tick);
	});
}

// The answers come when somebody is close to them.
for (const box of all('[data-answers]')) {
	const from = new URL(box.dataset.answers, document.baseURI).href;
	let asked = false;
	const load = async () => {
		if (asked) return;
		asked = true;
		const [{ start }, facts] = await Promise.all([
			import(`${from}/view.js`),
			fetch(`${from}.json`).then((response) => response.json()),
			import(`${from}/engine.js`),
			import(`${from}/words.js`)
		]);
		const typed = box.shadowRoot && one('input', box.shadowRoot)?.value;
		const answers = start(box, { facts, language: document.documentElement.lang });
		if (typed) answers.ask(typed);
	};
	new IntersectionObserver(
		([entry], watch) => {
			if (!entry.isIntersecting) return;
			watch.disconnect();
			load();
		},
		{ rootMargin: '700px' }
	).observe(box);
}
