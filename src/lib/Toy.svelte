<script lang="ts" module>
	/** The apps whose sheet can be used. The code of each one is in static/js/toys. */
	export const TOYS =
		'la-cuadra day-conductor fairsplit chord-changes jetbreak smart-nutrition quire-writer simple-backtest dictaria flow-atelier'.split(
			' '
		);
</script>

<script lang="ts">
	import { base } from '$app/paths';
	import { CHORDS } from '../../static/js/toys/chord-changes.js';
	import { MEETING } from '../../static/js/toys/dictaria.js';
	import { money, split } from '../../static/js/toys/fairsplit.js';
	import { FAIR, NEIGHBORS, verdict } from '../../static/js/toys/la-cuadra.js';
	import { backtest } from '../../static/js/toys/simple-backtest.js';
	import { bands, read } from '../../static/js/toys/smart-nutrition.js';
	import type { Lang } from './site';

	let { id, lang }: { id: string; lang: Lang } = $props();
	const t = (en: string, es: string) => (lang === 'es' ? es : en);
	const art = (name: string) => `${base}/toys/${name}.webp`;

	// La Cuadra: one unit of height is a million pesos.
	const UNIT = 66;
	const FLOOR = 372;
	const WIDE = 49;
	const RENT = 4.8;
	const houses = NEIGHBORS.map((price, i) => {
		const x = (i < 12 ? i : i + 2) * WIDE - 16;
		const top = FLOOR - price * UNIT;
		return { x, top, skew: ((i * 7) % 5) - 2, tone: (i * 5) % 4 };
	});
	const windows = (x: number, top: number, wide: number, tall: number) => {
		const across = Math.floor((wide - 8) / 15);
		const side = (wide - across * 15 + 7) / 2;
		// Each column of windows is one dashed line.
		const end = Math.round(top) + 4 + Math.ceil((tall - 34 - top) / 24) * 24;
		let path = '';
		for (let k = 0; k < across; k++)
			path += `M${x + side + k * 15 + 4} ${Math.round(top) + 16}V${end}`;
		return path;
	};
	const said = $derived(verdict(RENT, lang));

	const tasks = $derived([
		['guayacan', t('Run for 20 minutes', 'Correr 20 minutos')],
		['jacaranda', t('Write one page', 'Escribir una página')],
		['ocobo', t('Call home', 'Llamar a la casa')],
		['avocado', t('Cook for two', 'Cocinar para dos')]
	]);

	const meal = $derived(
		t(
			'Cheese arepa, bandeja paisa with avocado, coconut lemonade and a mango',
			'Arepa con queso, bandeja paisa con aguacate, limonada de coco y un mango'
		)
	);

	const letter = $derived([
		[t('Bread is ', 'El pan es ')],
		[
			t('a very old and ancient food', 'un alimento muy viejo y antiguo'),
			t('an old food', 'un alimento antiguo')
		],
		[
			t(
				'. Flour, water and time do the work. The dough ',
				'. Harina, agua y tiempo hacen el trabajo. La masa '
			)
		],
		[t('rise', 'crecen'), t('rises', 'crece')],
		[
			t(
				' while you sleep, and in the morning the kitchen ',
				' mientras duermes, y por la mañana la cocina '
			)
		],
		[t('has a smell that is good', 'tiene un olor que es bueno'), t('smells good', 'huele bien')],
		['.']
	]);
	const rule = backtest(40);

	const flow = $derived([
		['write', t('Write the text', 'Escribir el texto')],
		['facts', t('Check the facts', 'Revisar los datos')],
		['spelling', t('Check the spelling', 'Revisar la ortografía')],
		['you', t('Your yes', 'Tu sí')],
		['send', t('Publish', 'Publicar')]
	]);
</script>

<div class="toy {id}" data-toy={id}>
	{#if id === 'la-cuadra'}
		<p class="verdict" data-live>
			<b data-head>{said.head}</b> <span data-rest>{said.rest}</span>
			<small
				>{t(
					'Real listings in Bogotá, about 70 m², in pesos.',
					'Anuncios reales en Bogotá, de unos 70 m².'
				)}</small
			>
		</p>
		<label class="unseen"
			>{t(
				'Rent of your home, in millions of pesos',
				'Arriendo de tu casa, en millones de pesos'
			)}<input type="range" min="1.5" max="5.2" step="0.05" value={RENT} /></label
		>
		<svg
			viewBox="0 0 1240 400"
			preserveAspectRatio="xMidYMax slice"
			data-unit={UNIT}
			aria-hidden="true"
		>
			<path class="fair" d="M0 {FLOOR - FAIR[1] * UNIT}H1240V{FLOOR - FAIR[0] * UNIT}H0z" />
			{#each houses as { x, top, skew, tone } (x)}<path
					class="h{tone}"
					d="M{x} {FLOOR}V{top + skew}L{x + WIDE} {top - skew}V{FLOOR}z"
				/>{/each}
			<path class="glass" d={houses.map(({ x, top }) => windows(x, top, WIDE, FLOOR)).join('')} />
			<text class="range" x="688" y={FLOOR - FAIR[0] * UNIT - 32}
				>{t('Fair range', 'Rango justo')}</text
			>
			<g class="mine" style="--rent:{RENT}" data-keep>
				<path class="red" d="M565 0L620 -18L675 0V400H565z" />
				<path class="lit" d={windows(565, 26, 110, 380)} />
				<path class="arrow" d="M620 -48l11 13h-22zM620 -22l11 -9h-22z" />
				<text class="arrow" x="642" y="-28">{t('Pull the roof', 'Jala el techo')}</text>
				<text x="620" y="22" text-anchor="middle" data-price>{said.price}</text>
			</g>
			<path class="ground" d="M0 374L210 370L430 375L640 370L880 374L1060 370L1240 373V400H0z" />
		</svg>
	{:else if id === 'day-conductor'}
		<fieldset data-keep>
			<legend class="unseen">{t('Tasks for today', 'Tareas de hoy')}</legend>
			{#each tasks as [tree, task], i (tree)}
				<label><input type="checkbox" checked={i === 0} /><span>{task}</span></label>
			{/each}
		</fieldset>
		<div class="farm">
			<img src={art('farm')} width="1400" height="602" alt="" loading="lazy" draggable="false" />
			{#each tasks as [tree], i (tree)}
				<span class="plot" class:done={i === 0} style="--n:{i}">
					<img class="bud" src={art(`tree-${tree}-bud`)} alt="" loading="lazy" draggable="false" />
					<img
						class="open"
						src={art(`tree-${tree}-open`)}
						alt=""
						loading="lazy"
						draggable="false"
					/>
				</span>
			{/each}
			<span class="farmer">
				<img class="work" src={art('farmer')} alt="" loading="lazy" draggable="false" />
				<img class="jump" src={art('farmer-jump')} alt="" loading="lazy" draggable="false" />
			</span>
		</div>
	{:else if id === 'fairsplit'}
		<p class="verdict" data-live>
			<span>{t('Rent and food:', 'Arriendo y mercado:')} {money(800, lang)}.</span>
			<b
				data-say
				data-level={t('Level. Nobody owes anybody.', 'A nivel. Nadie le debe a nadie.')}
				data-uneven={t(
					'Not level. One of them gives a bigger part.',
					'Desnivelado. Alguien pone una parte más grande.'
				)}>{t('Level. Nobody owes anybody.', 'A nivel. Nadie le debe a nadie.')}</b
			>
		</p>
		<div class="tanks" style="--share:62" data-keep>
			{#each split(62, false) as { earns, pays, part }, i (i)}
				<div class="tank" style="--level:{part / 45}">
					<i></i>
					<p>
						<strong>{i ? 'Leo' : 'Ana'}</strong>
						<span>{t('earns', 'gana')} <span data-earns>{money(earns, lang)}</span></span>
						<b>{t('pays', 'paga')} <span data-pays>{money(pays, lang)}</span></b>
						<span data-part>{part}%</span>
					</p>
				</div>
			{/each}
			<label
				><span class="unseen"
					>{t(
						'How much of the income is Ana’s, in percent',
						'Qué parte del ingreso es de Ana, en porcentaje'
					)}</span
				><input type="range" min="20" max="80" value="62" /></label
			>
		</div>
		<fieldset class="choice" data-keep>
			<legend class="unseen">{t('How to split', 'Cómo dividir')}</legend>
			<label
				><input type="radio" name="split" checked /><span>{t('By income', 'Por ingreso')}</span
				></label
			>
			<label
				><input type="radio" name="split" /><span>{t('Half each', 'Mitad y mitad')}</span></label
			>
		</fieldset>
		<p class="try">
			{t('Move the wall between them.', 'Mueve la pared entre los dos.')}
		</p>
	{:else if id === 'chord-changes'}
		<fieldset class="choice" data-keep>
			<legend class="unseen">{t('Play a chord', 'Toca un acorde')}</legend>
			{#each Object.keys(CHORDS) as chord, i (chord)}
				<label
					><input type="radio" name="chord" value={chord} checked={i === 0} /><span>{chord}</span
					></label
				>
			{/each}
		</fieldset>
		<div class="neck" aria-hidden="true" data-keep>
			{#each CHORDS.G as fret, i (i)}
				<div class="string" data-fret={fret} style="--fret:{fret}">
					<svg viewBox="0 0 1000 40" preserveAspectRatio="none"
						><path d="M0 20Q500 20 1000 20" style="stroke-width:{1.6 + i * 0.6}" /></svg
					><i></i>
				</div>
			{/each}
		</div>
		<p class="try">
			{t(
				'Press a chord or run across the strings. It sounds.',
				'Toca un acorde o pasa por las cuerdas. Suena.'
			)}
		</p>
	{:else if id === 'jetbreak'}
		<img
			class="city"
			src={art('city')}
			width="1400"
			height="788"
			alt=""
			loading="lazy"
			draggable="false"
		/>
		<span class="pilot">
			<img class="stand" src={art('monk-stand')} alt="" loading="lazy" draggable="false" />
			<img class="fly" src={art('monk-fly')} alt="" loading="lazy" draggable="false" />
		</span>
		<p
			class="radio"
			data-live
			data-home={t('of 212 people are home.', 'de 212 personas están en casa.')}
			data-end={t('All 212 are home. Again?', 'Las 212 están en casa. ¿Otra vez?')}
		>
			{t('Hold the button and catch the people.', 'Mantén oprimido y recoge a la gente.')}
		</p>
		{#each [0, 1, 2] as i (i)}<span class="lost-one" aria-hidden="true"
				><svg viewBox="0 0 40 48"
					><path class="chute" d="M2 20a18 18 0 0 1 36 0z" /><path
						class="cord"
						d="M3 20l17 16M37 20L20 36M20 20v16"
					/><path class="body" d="M16 31a4 4 0 1 1 8 0 4 4 0 0 1-8 0M14 48l2-11h8l2 11z" /></svg
				><b></b></span
			>{/each}
		<button type="button" class="button" data-keep>{t('Hold to fly', 'Oprime para volar')}</button>
	{:else if id === 'smart-nutrition'}
		<label class="line" data-keep
			><span>{t('What did you eat today?', '¿Qué comiste hoy?')}</span><textarea
				rows="2"
				autocomplete="off"
				spellcheck="false"
				maxlength="160"
				value={meal}
			></textarea></label
		>
		<ul data-live>
			<!-- eslint-disable-next-line svelte/no-at-html-tags -- only names from our own table -->
			{@html bands(read(meal, lang).found, lang)}
		</ul>
		<p
			class="try"
			data-note
			data-unknown={t('This small piece does not know:', 'Este pedazo pequeño no conoce:')}
		>
			{t(
				'Change the line. This sheet knows 38 foods; the app knows 400.',
				'Cambia la línea. Esta hoja conoce 38 alimentos; la app, 400.'
			)}
		</p>
	{:else if id === 'quire-writer'}
		<p class="letter">
			{#each letter as [text, better], i (i)}{#if better}<span class="fix"
						><del>{text}</del> <ins>{better}</ins></span
					>{:else}{text}{/if}{/each}
		</p>
		<p class="choice" data-keep>
			<button type="button" class="button">{t('Take it', 'Aceptar')}</button>
			<button type="button" class="quiet">{t('Leave mine', 'Dejar el mío')}</button>
			<span
				data-state
				data-live
				data-one={t('correction left', 'corrección por decidir')}
				data-many={t('corrections left', 'correcciones por decidir')}
				data-end={t('Done. You decided every word.', 'Listo. Tú decidiste cada palabra.')}
				data-again={t('Start again', 'Empezar de nuevo')}
				>3 {t('corrections left', 'correcciones por decidir')}</span
			>
		</p>
	{:else if id === 'simple-backtest'}
		<p class="stamp"><b>{t('Not proven.', 'No está probado.')}</b></p>
		<label class="line" data-keep
			><span
				>{t(
					'Buy when the price is above its average of',
					'Compra si el precio está sobre su promedio de'
				)}
				<b><span data-days>40</span> {t('days', 'días')}</b></span
			><input type="range" min="5" max="120" value="40" /></label
		>
		<svg viewBox="0 0 600 260" preserveAspectRatio="none" aria-hidden="true"
			><path class="hold" d={rule.holdPath} /><path class="rule" d={rule.rulePath} /></svg
		>
		<p class="legend">
			<span class="a"
				><b data-money>{money(rule.rule, lang)}</b> {t('with your rule', 'con tu regla')}</span
			>
			<span class="b"><b>{money(rule.hold, lang)}</b> {t('doing nothing', 'sin hacer nada')}</span>
		</p>
		<p class="try">
			<span
				data-tries
				data-live
				data-many={t(
					'rules tried. Can you find one that wins?',
					'reglas probadas. ¿Encuentras una que gane?'
				)}
				data-win={t(
					'rules, and you won. But these prices are random: it was only luck.',
					'reglas, y ganaste. Pero estos precios son al azar: fue pura suerte.'
				)}
				>{t(
					'Move the bar until your rule wins. Both start with $10,000.',
					'Mueve la barra hasta que tu regla gane. Las dos empiezan con $10.000.'
				)}</span
			>
		</p>
	{:else if id === 'dictaria'}
		<p class="choice" data-keep>
			<button type="button" class="button" data-stop={t('Show it all', 'Mostrar todo')}
				>{t('Play the meeting', 'Ver la reunión')}</button
			>
			<button
				type="button"
				class="plug"
				aria-pressed="false"
				aria-label={t('Pull the plug of the internet', 'Desconectar el internet')}
			>
				<svg viewBox="0 0 120 40" width="120" height="40" aria-hidden="true"
					><path class="wall" d="M2 4h26v32H2z" /><path
						class="holes"
						d="M12 13h16v4H12zM12 23h16v4H12z"
					/><g
						><path d="M28 13h12v4H28zM28 23h12v4H28zM40 8h20l8 7v10l-8 7H40z" /><path
							class="cable"
							d="M68 20C84 20 84 32 100 32S116 24 120 20"
						/></g
					></svg
				><span class="plug-text">{t('Pull the plug', 'Desconectar')}</span></button
			>
			<span
				data-internet
				data-live
				data-in={t('The internet is on, and not used.', 'Hay internet, y no se usa.')}
				data-out={t('No internet. It keeps going.', 'Sin internet. Todo sigue igual.')}
				>{t('The internet is on, and not used.', 'Hay internet, y no se usa.')}</span
			>
		</p>
		<div class="talk">
			<div>
				{#each MEETING[lang] as [who, words], i (i)}
					<p data-line={i}>
						<b>{who}</b>
						<span>{words}</span>
					</p>
				{/each}
			</div>
		</div>
		<ul class="notes" data-live>
			{#each MEETING[lang] as [, , note], i (i)}{#if note}<li data-from={i}>
						<b>{note[0]}</b>
						<span
							>{note[1] + ' '}{#if note[2]}<strong>{note[2]}</strong>{/if}</span
						>
					</li>{/if}{/each}
		</ul>
		<p class="try">
			{t('An example with invented people.', 'Un ejemplo con personas inventadas.')}
			<span
				>{t(
					'In the app, sound and words stay on your computer unless you choose the cloud.',
					'En la app, el audio y las palabras se quedan en tu computador, salvo que escojas la nube.'
				)}</span
			>
		</p>
	{:else if id === 'flow-atelier'}
		<ol
			class="flow"
			data-keep
			data-wait={t('waiting', 'en espera')}
			data-run={t('working', 'trabajando')}
			data-fail={t('failed, tries again', 'falló, lo intenta otra vez')}
			data-done={t('done', 'listo')}
			data-ask={t('it waits for you', 'te está esperando')}
			data-said={t('you said yes', 'dijiste que sí')}
		>
			{#each flow as [step, what] (step)}
				<li data-step={step} data-state="wait">
					<b>{what}</b>
					<small>{t('waiting', 'en espera')}</small>
					{#if step === 'you'}<span class="gate">
							<button type="button" data-yes aria-disabled="true">{t('Yes', 'Sí')}</button>
							<button type="button" data-no aria-disabled="true">No</button>
						</span>{/if}
				</li>
			{/each}
		</ol>
		<p class="choice" data-keep>
			<button
				type="button"
				class="button"
				data-begin
				data-stop={t('Stop', 'Parar')}
				data-again={t('Again', 'Otra vez')}>{t('Start the flow', 'Arrancar el flujo')}</button
			>
			<span
				data-say
				data-live
				data-run={t('Two agents check at the same time.', 'Dos agentes revisan al mismo tiempo.')}
				data-ask={t(
					'Nothing is published without you. Yes or no?',
					'Nada se publica sin ti. ¿Sí o no?'
				)}
				data-no={t('You said no. It goes back one step.', 'Dijiste que no. Vuelve un paso atrás.')}
				data-done={t(
					'Published with your yes. It is only a demo.',
					'Publicado con tu sí. Es solo una demostración.'
				)}
				data-stopped={t('Stopped.', 'Detenido.')}
				>{t(
					'A small demo. It runs in this page.',
					'Una demostración pequeña. Corre en esta página.'
				)}</span
			>
		</p>
	{/if}
</div>
