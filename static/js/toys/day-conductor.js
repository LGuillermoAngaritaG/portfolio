// Finish a task and its tree grows.
export function start(root) {
	const farmer = root.querySelector('.farmer');
	const plots = root.querySelectorAll('.plot');
	let timer;
	root.querySelectorAll('input').forEach((box, i) =>
		box.addEventListener('change', () => {
			plots[i].classList.toggle('done', box.checked);
			farmer.style.setProperty('--at', i);
			clearTimeout(timer);
			farmer.classList.toggle('happy', box.checked);
			timer = setTimeout(() => farmer.classList.remove('happy'), 900);
		})
	);
}
