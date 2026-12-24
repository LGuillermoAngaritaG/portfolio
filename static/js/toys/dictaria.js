// @ts-nocheck -- plain browser code, also used to draw the sheet at build time
// A made-up meeting. After some sentences a note falls out: [kind, text, whose].
export const MEETING = {
	en: [
		['Marta', 'The bread was late again. The oven needs forty minutes to get hot.'],
		['Iván', 'Then we cannot open at six.', ['Note', 'The oven needs 40 minutes to get hot.']],
		['Marta', 'Right. From Monday we open at seven.', ['Decision', 'Open at seven from Monday.']],
		[
			'Iván',
			'I will tell the neighbors tomorrow.',
			['Task', 'Tell the neighbors.', 'Iván, tomorrow']
		]
	],
	es: [
		['Marta', 'El pan volvió a salir tarde. El horno tarda cuarenta minutos en calentar.'],
		['Iván', 'Entonces no podemos abrir a las seis.', ['Nota', 'El horno tarda 40 minutos.']],
		[
			'Marta',
			'Listo. El lunes abrimos a las siete.',
			['Decisión', 'Abrir a las siete desde el lunes.']
		],
		[
			'Iván',
			'Yo les aviso mañana a los vecinos.',
			['Tarea', 'Avisar a los vecinos.', 'Iván, mañana']
		]
	]
};

export function start(root) {
	const calm = matchMedia('(prefers-reduced-motion: reduce)');
	const [play, plug] = root.querySelectorAll('button');
	const internet = root.querySelector('[data-internet]');
	const lines = [...root.querySelectorAll('.talk p')];
	// Every word on its own, so that they can arrive one by one.
	for (const line of lines) {
		const said = line.querySelector('span');
		const words = said.textContent.split(' ').map((word) => {
			const part = document.createElement('span');
			part.textContent = `${word} `;
			return part;
		});
		said.replaceWith(...words);
	}
	const notes = [...root.querySelectorAll('.notes li')];
	const names = [play.textContent, play.dataset.stop];
	let timer;

	const end = () => {
		clearTimeout(timer);
		timer = undefined;
		play.textContent = names[0];
		root.querySelectorAll('.off').forEach((part) => part.classList.remove('off'));
	};
	const begin = () => {
		play.textContent = names[1];
		// What arrives, in order: the name with the first word, the other words, then the note.
		const steps = lines.flatMap((line) => {
			const [name, ...words] = line.children;
			const said = calm.matches
				? [[name, ...words]]
				: [[name, words[0]], ...words.slice(1).map((w) => [w])];
			const note = notes.find((item) => item.dataset.from === line.dataset.line);
			return note ? [...said, [note]] : said;
		});
		steps.flat().forEach((part) => part.classList.add('off'));
		const next = () => {
			const parts = steps.shift();
			if (!parts) return end();
			parts.forEach((part) => part.classList.remove('off'));
			const [last] = parts.slice(-1);
			timer = setTimeout(next, calm.matches ? 1200 : /[.] ?$/.test(last.textContent) ? 480 : 150);
		};
		timer = setTimeout(next, 300);
	};
	play.addEventListener('click', () => (timer ? end() : begin()));
	plug.addEventListener('click', () => {
		const out = plug.getAttribute('aria-pressed') !== 'true';
		plug.setAttribute('aria-pressed', out);
		internet.textContent = out ? internet.dataset.out : internet.dataset.in;
	});
	if (!calm.matches) begin();
}
