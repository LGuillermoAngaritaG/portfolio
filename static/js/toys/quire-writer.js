// Three corrections in red. Nothing changes until somebody says yes.
export function start(root) {
	const fixes = [...root.querySelectorAll('.fix')];
	const [yes, no] = root.querySelectorAll('button');
	const state = root.querySelector('[data-state]');
	const words = state.dataset;
	const take = yes.textContent;
	let at = 0;
	const show = () => {
		const left = fixes.length - at;
		fixes.forEach((fix, i) => fix.classList.toggle('here', i === at));
		state.textContent = left ? `${left} ${left === 1 ? words.one : words.many}` : words.end;
		no.hidden = !left;
		yes.textContent = left ? take : words.again;
	};
	const decide = (choice) => {
		if (at === fixes.length) {
			at = 0;
			for (const fix of fixes) fix.classList.remove('took', 'kept');
		} else fixes[at++].classList.add(choice);
		show();
		if (at === fixes.length) yes.focus({ preventScroll: true });
	};
	yes.addEventListener('click', () => decide('took'));
	no.addEventListener('click', () => decide('kept'));
	show();
}
