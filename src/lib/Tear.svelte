<script lang="ts">
	import { base } from '$app/paths';
	import { picture, type App, type Lang } from './site';
	import { TEXT } from './text';

	let { app, lang }: { app: App; lang: Lang } = $props();
	const t = $derived(TEXT[lang]);
	const wide = $derived({ old: picture(app.id, 'old'), new: picture(app.id, 'new') });
	const tall = $derived({ old: picture(app.id, 'oldp'), new: picture(app.id, 'newp') });
	const both = $derived(Boolean(wide.old && tall.old));
	const names = $derived({
		old: app.online || !app.today ? t.old : t.oldOnline,
		new: app.online ? t.new : t.waiting
	});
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
			<span class="tag left" aria-hidden="true">{names.old}</span>
			<span class="tag right" aria-hidden="true">{names.new}</span>
		</div>
		<label class="grip" hidden>
			<span class="unseen">{t.tearHandle}</span>
			<input type="range" min="0" max="100" value="50" />
		</label>
	</div>
{/if}
