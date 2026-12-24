<script lang="ts">
	import { base } from '$app/paths';
	import { TEXT } from './text';
	import type { Lang } from './site';

	let { lang, path = '', named = true }: { lang: Lang; path?: string; named?: boolean } = $props();
	const t = $derived(TEXT[lang]);
	const home = $derived(`${base}/${lang === 'es' ? 'es/' : ''}`);
	const other = $derived(lang === 'es' ? 'en' : 'es');
</script>

<a class="skip" href="#main">{t.skip}</a>
<header class="top">
	{#if named}<a class="home" href={home}>Guillermo Angarita</a>{/if}
	<nav aria-label={t.menu}>
		<a href="{home}#projects">{t.work}</a>
		<a href="{home}#ask">{t.ask}</a>
		<a href="{home}#about">{t.career}</a>
		<a href="{base}/{other === 'es' ? 'es/' : ''}{path}" hreflang={other} lang={other}>{t.other}</a>
		<button type="button" class="theme" data-theme-switch aria-label={t.dark} title={t.dark} hidden>
			<svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true">
				<circle cx="10" cy="10" r="8" fill="none" stroke="currentColor" stroke-width="2" />
				<path d="M10 2a8 8 0 0 1 0 16z" fill="currentColor" />
			</svg>
		</button>
	</nav>
</header>
