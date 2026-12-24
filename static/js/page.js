// The whole page works without this file. It adds the pulling, the live sheets and the answers.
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

// Many computers have no mail program, so the address is copied too, and the page says it.
const lang = document.documentElement.lang;
for (const link of all('a[href^="mailto:"]')) {
	link.addEventListener('click', async () => {
		const address = link.href.slice(7);
		try {
			await navigator.clipboard.writeText(address);
		} catch {
			return; // The mail program opens anyway, and the address is at the bottom of the page.
		}
		const note = one('.copied', link.parentElement) ?? document.createElement('span');
		note.className = 'copied';
		note.setAttribute('role', 'status');
		link.after(note);
		note.textContent = `${lang === 'es' ? 'Copiado' : 'Copied'}: ${address}`;
	});
}

// The pile: pull the top sheet away and it goes to the back.
async function wake(toy) {
	if (!toy || toy.dataset.woke) return;
	toy.dataset.woke = 'yes';
	const { start } = await import(`./toys/${toy.dataset.toy}.js`);
	start(toy, lang);
	toy.classList.add('alive');
	// Results are read aloud only after somebody touched something.
	const speak = () =>
		all('[data-live]', toy).forEach((part) => part.setAttribute('aria-live', 'polite'));
	for (const type of ['pointerdown', 'keydown'])
		toy.addEventListener(type, speak, { once: true, capture: true });
}
function startPile(pile) {
	const leaves = all('.leaf', pile);
	const count = one('[data-count]', pile);
	const names = all('[data-names] a', pile.parentElement);
	// True when somebody knows that there are more sheets.
	let touched = false;
	let held;

	const top = () => leaves.find((leaf) => leaf.dataset.at === '0');
	// Puts one sheet on top. The others keep their order under it.
	const arrange = (first) => {
		leaves.forEach((leaf, i) => {
			leaf.dataset.at = (i - first + leaves.length) % leaves.length;
			leaf.inert = i !== first;
		});
		count.textContent = first + 1;
		names.forEach((name, i) => name.setAttribute('aria-current', i === first));
	};
	// Pull the top sheet away. The next one is under it, or the one that was asked for.
	function pull(way, next = (leaves.indexOf(top()) + 1) % leaves.length) {
		const leaf = top();
		if (leaf.classList.contains('gone') || leaf === leaves[next]) return;
		touched = true;
		clearTimeout(rest);
		leaf.classList.add('gone');
		leaf.style.transform = `translateX(${way * 112}%) rotate(${way * 4}deg)`;
		arrange(next);
		wake(one('[data-toy]', top()));
		setTimeout(
			() => {
				leaf.classList.add('held');
				leaf.classList.remove('gone');
				leaf.style.transform = '';
				requestAnimationFrame(() => leaf.classList.remove('held'));
			},
			calm.matches ? 0 : 320
		);
	}

	pile.addEventListener('pointerdown', (event) => {
		if (event.target.closest('.turn, [data-keep]')) return;
		const leaf = event.target.closest('.leaf');
		if (event.button || !leaf || leaf.dataset.at !== '0') return;
		held = {
			leaf,
			id: event.pointerId,
			x: event.clientX,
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
	one('[data-next]', pile).addEventListener('click', () => pull(1));
	names.forEach((name, i) =>
		name.addEventListener('click', (event) => {
			if (event.metaKey || event.ctrlKey || event.shiftKey) return;
			event.preventDefault();
			pull(1, i);
		})
	);

	// When somebody has played with a sheet and rests, it lifts once: there is more under it.
	let rest;
	const played = (event) => {
		clearTimeout(rest);
		if (touched || calm.matches || !event.target.closest('[data-keep], [data-toy] input')) return;
		rest = setTimeout(() => {
			touched = true;
			const lift = 'translateX(56px) rotate(2deg)';
			top().animate([{}, { transform: lift, offset: 0.4 }, { transform: lift, offset: 0.55 }, {}], {
				duration: 1100,
				easing: 'ease-in-out'
			});
		}, 1800);
	};
	for (const type of ['pointerup', 'keyup']) pile.addEventListener(type, played);
	// Not while a finger or a key is still down, and not on a sheet that is leaving.
	for (const type of ['pointerdown', 'keydown'])
		pile.addEventListener(type, () => clearTimeout(rest));

	// A link from the page of an app opens its sheet.
	const asked = leaves.findIndex((leaf) => leaf.id && `#${leaf.id}` === location.hash);
	if (asked >= 0) {
		arrange(asked);
		pile.scrollIntoView({ block: 'end', behavior: 'instant' });
	}

	// After the first sheet is there: its code, and the pictures of the second one.
	const ready = () => {
		pile.classList.add('ready');
		wake(one('[data-toy]', top()));
	};
	if (document.readyState === 'complete') ready();
	else addEventListener('load', ready, { once: true });
	one('.turn', pile).hidden = false;
}
for (const pile of all('[data-pile]')) startPile(pile);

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
			import(`${from}/words.js`),
			import(`${from}/sheet.js`)
		]);
		const typed = box.shadowRoot && one('input', box.shadowRoot)?.value;
		const answers = start(box, { facts, language: lang });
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
