<script lang="ts">
	import { SITE, name } from './career';
	import { TEXT } from './text';
	import type { Lang } from './site';

	let {
		lang,
		path = '',
		title,
		description,
		share = 'home',
		data
	}: {
		lang: Lang;
		path?: string;
		title: string;
		description: string;
		share?: string;
		data?: object;
	} = $props();

	const here = $derived(`${SITE}/${lang === 'es' ? 'es/' : ''}${path}`);
	const image = $derived(`${SITE}/share/${share}-${lang}.jpg`);
	const json = $derived(
		data &&
			`<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', ...data }).replaceAll('<', '\\u003c')}<` +
				'/script>'
	);
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="description" content={description} />
	<link rel="canonical" href={here} />
	<link rel="alternate" hreflang="en" href="{SITE}/{path}" />
	<link rel="alternate" hreflang="es" href="{SITE}/es/{path}" />
	<link rel="alternate" hreflang="x-default" href="{SITE}/{path}" />
	<link rel="alternate" type="application/rss+xml" title={name} href="{SITE}/feed.xml" />
	<meta property="og:type" content={path ? 'article' : 'profile'} />
	<meta property="og:site_name" content={name} />
	<meta property="og:locale" content={lang === 'es' ? 'es_CO' : 'en_US'} />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={description} />
	<meta property="og:url" content={here} />
	<meta property="og:image" content={image} />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta property="og:image:alt" content="{name}. {TEXT[lang].role}." />
	<meta name="twitter:card" content="summary_large_image" />
	<!-- eslint-disable-next-line svelte/no-at-html-tags -- our own data, with every < escaped -->
	{@html json ?? ''}
</svelte:head>
