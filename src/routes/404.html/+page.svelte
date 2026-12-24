<script lang="ts">
	import { base } from '$app/paths';
	import Top from '$lib/Top.svelte';
	import { TEXT } from '$lib/text';
</script>

<svelte:head>
	<title>404. Guillermo Angarita</title>
	<meta name="robots" content="noindex" />
</svelte:head>

<Top lang="en" />
<main id="main" class="lost wide">
	<h1>{TEXT.en.lost}</h1>
	<p class="lead">{TEXT.en.lostText}</p>
	<p><a class="button" href="{base}/">{TEXT.en.home}</a></p>
	<div lang="es">
		<h2>{TEXT.es.lost}</h2>
		<p class="lead">{TEXT.es.lostText}</p>
		<p><a class="button" href="{base}/es/">{TEXT.es.home}</a></p>
	</div>
</main>
