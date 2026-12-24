// @ts-nocheck -- plain browser code, also used to draw the sheet at build time
// Six strings that sound. Each number is a fret, from the thin E to the thick E. -1 is not played.
export const CHORDS = {
	G: [3, 0, 0, 0, 2, 3],
	C: [0, 1, 0, 2, 3, -1],
	Em: [0, 0, 0, 2, 2, 0],
	D: [2, 3, 2, 0, -1, -1]
};
const OPEN = [329.63, 246.94, 196, 146.83, 110, 82.41];

export function start(root) {
	const calm = matchMedia('(prefers-reduced-motion: reduce)');
	const neck = root.querySelector('.neck');
	const strings = [...neck.querySelectorAll('.string')];
	const waves = new Map();
	let frets = CHORDS.G;
	let audio;
	let frame = 0;
	let last;

	// A plucked string: noise that goes around and loses a little each time.
	function sound(i, delay) {
		const rate = audio.sampleRate;
		const size = Math.round(rate / (OPEN[i] * 2 ** (frets[i] / 12)));
		const data = new Float32Array(rate * 1.6);
		for (let k = 0; k < data.length; k++)
			data[k] =
				k < size
					? Math.random() * 2 - 1
					: (data[k - size] + data[k - size + (k > size ? -1 : 0)]) * 0.498;
		const buffer = audio.createBuffer(1, data.length, rate);
		buffer.copyToChannel(data, 0);
		const source = audio.createBufferSource();
		const volume = audio.createGain();
		source.buffer = buffer;
		volume.gain.value = 0.16;
		source.connect(volume).connect(audio.destination);
		source.start(audio.currentTime + delay);
	}
	function draw(time) {
		for (const [i, from] of waves) {
			const age = (time - from) / 1000;
			const swing = age < 0 ? 0 : Math.sin(age * (60 + (5 - i) * 9)) * 26 * Math.exp(-age * 3.6);
			if (age > 1.3) waves.delete(i);
			strings[i]
				.querySelector('path')
				.setAttribute('d', `M0 20Q500 ${age > 1.3 ? 20 : 20 + swing} 1000 20`);
		}
		frame = waves.size ? requestAnimationFrame(draw) : 0;
	}
	function pluck(i, delay = 0) {
		if (frets[i] < 0) return;
		sound(i, delay);
		if (calm.matches) return;
		waves.set(i, performance.now() + delay * 1000);
		frame ||= requestAnimationFrame(draw);
	}
	const wake = () => {
		audio ??= new AudioContext();
		audio.resume();
	};
	for (const input of root.querySelectorAll('input')) {
		// "click" also comes when the chord is already chosen, and from the arrow keys.
		input.addEventListener('click', () => {
			wake();
			frets = CHORDS[input.value];
			strings.forEach((string, i) => {
				string.style.setProperty('--fret', frets[i]);
				string.dataset.fret = frets[i];
			});
			for (let i = 5; i >= 0; i--) pluck(i, (5 - i) * 0.035);
		});
	}
	const at = (event) => {
		const box = neck.getBoundingClientRect();
		return Math.max(0, Math.min(5, Math.floor(((event.clientY - box.top) / box.height) * 6)));
	};
	neck.addEventListener('pointerdown', (event) => {
		wake();
		neck.setPointerCapture(event.pointerId);
		last = at(event);
		pluck(last);
	});
	neck.addEventListener('pointermove', (event) => {
		if (last === undefined) return;
		while (last !== at(event)) {
			last += Math.sign(at(event) - last);
			pluck(last);
		}
	});
	for (const end of ['pointerup', 'pointercancel'])
		neck.addEventListener(end, () => (last = undefined));
}
