<script lang="ts">
	import { base } from '$app/paths';
	import { measure, picture, type App, type Lang } from './site';
	import { TEXT } from './text';

	let { app, lang }: { app: App; lang: Lang } = $props();
	const t = $derived(TEXT[lang]);
	const wide = $derived({ old: picture(app.id, 'old'), new: picture(app.id, 'new') });
	const tall = $derived({ old: picture(app.id, 'oldp'), new: picture(app.id, 'newp') });
	const both = $derived(Boolean(wide.old && tall.old));
	const names = $derived({
		old: app.state === 'older' ? t.oldOnline : t.old,
		new: app.online ? t.new : t.waiting
	});
	const said = $derived(
		app.race?.map((time) => measure(`${time < 1 ? time : time.toFixed(1)} s`, lang))
	);
</script>

{#snippet shot(kind: 'old' | 'new')}
	{@const main = (wide[kind] ?? tall[kind])!}
	<picture>
		{#if both}<source media="(max-width: 700px)" srcset="{base}/{tall[kind]!.src}" />{/if}
		<img
			src="{base}/{main.src}"
			width={main.width}
			height={main.height}
			alt="{names[kind]}: {kind === 'new' ? (app.alt?.[lang] ?? app.name) : app.name}"
			loading="lazy"
			decoding="async"
			draggable="false"
		/>
	</picture>
{/snippet}

{#if (wide.old && wide.new) || (tall.old && tall.new)}
	<div class="tear" class:tall={!wide.old} class:both data-tear>
		<div class="stage">
			{@render shot('new')}
			<div class="old">
				<i class="rip"></i>
				<div class="paper">{@render shot('old')}</div>
			</div>
			{#if said}<b class="clock left" hidden></b><b class="clock right" hidden></b>{/if}
			<span class="tag left" aria-hidden="true">{names.old}</span>
			<span class="tag right" aria-hidden="true">{names.new}</span>
		</div>
		<label class="grip" hidden>
			<span class="unseen">{t.tearHandle}</span>
			<input type="range" min="0" max="100" value="50" />
		</label>
		{#if app.race && said}
			<p class="race" data-race={app.race.join(' ')} hidden>
				<button type="button" class="button" data-stop={t.raceStop}>{t.race}</button>
				<span
					>{app.numbers[0][lang]}. {t.old}: <b>{said[0]}</b>. {t.new}: <b>{said[1]}</b>. {t.raceNote}</span
				>
			</p>
		{/if}
	</div>
{/if}
