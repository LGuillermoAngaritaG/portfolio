<script lang="ts" module>
	/** The apps whose sheet can be used. The code of each one is in static/js/toys. */
	export const TOYS =
		'la-cuadra day-conductor fairsplit chord-changes jetbreak smart-nutrition quire-writer simple-backtest'.split(
			' '
		);
</script>

<script lang="ts">
	import { base } from '$app/paths';
	import { CHORDS } from '../../static/js/toys/chord-changes.js';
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
		let path = '';
		for (let y = top + 16; y < tall - 18; y += 24)
			for (let k = 0; k < across; k++) path += `M${x + side + k * 15} ${y}h8v12h-8z`;
		return path;
	};
	const said = $derived(verdict(RENT, lang));

	const tasks = $derived([
		['guayacan', t('Run for 20 minutes', 'Correr 20 minutos')],
		['jacaranda', t('Write one page', 'Escribir una página')],
		['ocobo', t('Call home', 'Llamar a la casa')],
		['avocado', t('Cook for two', 'Cocinar para dos')]
	]);

	const meal = $derived(t('2 arepas with cheese and a coffee', '2 arepas con queso y un café'));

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
</script>

<div class="toy {id}" data-toy={id}>
	{#if id === 'la-cuadra'}
		<p class="verdict" data-live>
			<b data-head>{said.head}</b> <span data-rest>{said.rest}</span>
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
			<text class="range" x="688" y={FLOOR - FAIR[1] * UNIT + 26}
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
		<button type="button" class="button" data-keep>{t('Hold to fly', 'Mantén para volar')}</button>
	{:else if id === 'smart-nutrition'}
		<label class="line" data-keep
			><span>{t('What did you eat?', '¿Qué comiste?')}</span><input
				type="text"
				value={meal}
				autocomplete="off"
				spellcheck="false"
				maxlength="120"
			/></label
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
				'This sheet knows 27 foods. The app knows 400.',
				'Esta hoja conoce 27 alimentos. La app, 400.'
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
				data-one={t('rule tried.', 'regla probada.')}
				data-many={t('rules tried.', 'reglas probadas.')}
				>1 {t('rule tried.', 'regla probada.')}</span
			>
			{t(
				'It starts with $10,000. The prices are random: a rule that wins here wins by luck.',
				'Empieza con $10.000 y precios al azar: la regla que gana aquí, gana por suerte.'
			)}
		</p>
	{/if}
</div>
