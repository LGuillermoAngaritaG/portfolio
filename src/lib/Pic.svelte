<script lang="ts">
	import { base } from '$app/paths';
	import { picture, type App, type Lang } from './site';

	let {
		app,
		lang,
		eager = false,
		kind,
		lifted = false,
		sizes = '(min-width: 900px) 50vw, 90vw'
	}: {
		app: App;
		lang: Lang;
		eager?: boolean;
		kind?: 'phone';
		lifted?: boolean;
		sizes?: string;
	} = $props();

	// On a phone the phone picture is shown, because the letters of a wide one would be too small.
	const wide = $derived(picture(app.id, 'pic'));
	const small = $derived(picture(app.id, 'pic-s'));
	const phone = $derived(picture(app.id, 'newp'));
	// A part of the picture, larger, on top of it.
	const piece = $derived(lifted ? picture(app.id, 'piece') : undefined);
	const main = $derived(wide ?? phone);
	const said = $derived(app.alt?.[lang] ?? app.name);
</script>

{#if main}
	<picture>
		{#if phone && kind === 'phone' && phone !== main}
			<source
				media="(max-width: 700px)"
				srcset="{base}/{phone.src}"
				width={phone.width}
				height={phone.height}
			/>
		{/if}
		<img
			src="{base}/{main.src}"
			srcset={small
				? `${base}/${small.src} ${small.width}w, ${base}/${main.src} ${main.width}w`
				: undefined}
			sizes={small ? sizes : undefined}
			width={main.width}
			height={main.height}
			alt={said}
			loading={eager ? undefined : 'lazy'}
			fetchpriority={eager ? 'high' : undefined}
			decoding="async"
			draggable="false"
		/>
	</picture>
	{#if piece}
		<img
			class="piece"
			src="{base}/{piece.src}"
			width={piece.width}
			height={piece.height}
			alt=""
			loading={eager ? undefined : 'lazy'}
			decoding="async"
			draggable="false"
		/>
	{/if}
{/if}
