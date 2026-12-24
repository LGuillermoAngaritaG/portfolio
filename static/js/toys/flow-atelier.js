// @ts-nocheck -- plain browser code
// Four steps that really run in order. The second one is two at the same time, and one of them
// fails the first time. Then everything waits for a person.
export function start(root) {
	const steps = Object.fromEntries(
		[...root.querySelectorAll('[data-step]')].map((step) => [step.dataset.step, step])
	);
	const words = root.querySelector('.flow').dataset;
	const say = root.querySelector('[data-say]');
	const [begin, yes, no] = ['begin', 'yes', 'no'].map((name) =>
		root.querySelector(`[data-${name}]`)
	);
	const names = [begin.textContent, begin.dataset.stop, begin.dataset.again];
	let round = 0;
	let tries = 0;

	const set = (step, state, text = words[state]) => {
		steps[step].dataset.state = state;
		steps[step].querySelector('small').textContent = text;
	};
	const ask = (open) => {
		for (const button of [yes, no]) button.setAttribute('aria-disabled', !open);
	};
	// One step: it takes its time, and it ends well or not. Nothing goes on after "Stop".
	const work = (step, time, good = true) =>
		new Promise((done) => {
			const mine = round;
			steps[step].style.setProperty('--time', `${time}ms`);
			set(step, 'run');
			setTimeout(() => {
				if (mine !== round) return;
				set(step, good ? 'done' : 'fail');
				done();
			}, time);
		});
	const wait = (time) => {
		const mine = round;
		return new Promise((done) => setTimeout(() => mine === round && done(), time));
	};
	async function check() {
		ask(false);
		set('you', 'wait');
		const facts = async () => {
			tries++;
			if (tries === 1) {
				await work('facts', 1300, false);
				await wait(900);
			}
			await work('facts', 1200);
		};
		await Promise.all([facts(), work('spelling', 1900)]);
		set('you', 'ask');
		ask(true);
		say.textContent = say.dataset.ask;
	}
	function clear() {
		round++;
		tries = 0;
		ask(false);
		for (const step in steps) set(step, 'wait');
	}
	begin.addEventListener('click', async () => {
		const running = begin.textContent === names[1];
		clear();
		say.textContent = running ? say.dataset.stopped : say.dataset.run;
		begin.textContent = names[running ? 0 : 1];
		if (running) return;
		await work('write', 1200);
		check();
	});
	const answer = (button, act) =>
		button.addEventListener('click', () => {
			if (button.getAttribute('aria-disabled') !== 'true') act();
		});
	answer(no, () => {
		say.textContent = say.dataset.no;
		check();
	});
	answer(yes, async () => {
		ask(false);
		set('you', 'done', words.said);
		await work('send', 900);
		say.textContent = say.dataset.done;
		begin.textContent = names[2];
	});
}
