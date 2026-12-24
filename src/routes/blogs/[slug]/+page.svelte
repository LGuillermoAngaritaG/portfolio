<script lang="ts">
	import Bottom from '$lib/Bottom.svelte';
	import Top from '$lib/Top.svelte';
	import { SITE } from '$lib/career';
	let { data } = $props();
</script>

<svelte:head>
	<title>{data.title}. Guillermo Angarita</title>
	<meta name="description" content={data.description} />
	<link rel="canonical" href="{SITE}/blogs/{data.slug}/" />
</svelte:head>

<Top lang="en" />
<main id="main" class="cv">
	<h1>{data.title}</h1>
	<!-- eslint-disable-next-line svelte/no-at-html-tags -- posts of this repository -->
	{@html data.html}
</main>
<Bottom lang="en" />
