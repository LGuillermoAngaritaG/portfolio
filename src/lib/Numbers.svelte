<script lang="ts">
	import { bars, measure, numbers, type App, type Lang } from './site';
	import { TEXT } from './text';

	let { app, lang, max = 9 }: { app: App; lang: Lang; max?: number } = $props();
	const t = $derived(TEXT[lang]);
</script>

<ul class="numbers">
	{#each app.numbers.slice(0, max) as line (line.en)}
		{@const size = bars(line)}
		<li>
			<p class="what">{numbers(line[lang], lang)}</p>
			<p class="figure">
				{#if line.before}
					<span class="was"><span class="unseen">{t.old}: </span>{measure(line.before, lang)}</span>
					<span class="arrow" aria-hidden="true">→</span>
				{/if}
				<b><span class="unseen">{t.new}: </span>{measure(line.now, lang)}</b>
			</p>
			{#if size}
				<div class="bars" aria-hidden="true">
					<i style="width: {(size[0] * 100).toFixed(1)}%"></i>
					<i class="now" style="width: {(size[1] * 100).toFixed(1)}%"></i>
				</div>
			{/if}
			<p class="small">{numbers(line.how[lang], lang)}</p>
		</li>
	{/each}
</ul>
{#if app.race}
	<div class="race" data-race={app.race.join(' ')} hidden>
		<button type="button" class="quiet" data-start={t.race} data-stop={t.raceStop}>{t.race}</button>
		<span class="small">{t.raceNote}</span>
		<div class="track">
			{#each app.race as seconds, i (i)}
				<p>
					<span>{i ? t.new : t.old}</span><i class:now={i === 1}></i><output
						>{measure(`${seconds} s`, lang)}</output
					>
				</p>
			{/each}
		</div>
	</div>
{/if}
