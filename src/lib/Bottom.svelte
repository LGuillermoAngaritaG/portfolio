<script lang="ts">
	import { base } from '$app/paths';
	import { email, links } from './career';
	import { TEXT } from './text';
	import type { Lang } from './site';

	let { lang }: { lang: Lang } = $props();
	const t = $derived(TEXT[lang]);
</script>

<footer class="sheet teja" id="contact">
	<div class="wide">
		<h2>{t.contactTitle}</h2>
		<p class="lead">{t.contactText}</p>
		<a class="mail" href="mailto:{email}">{email.split('@')[0]}<wbr />@{email.split('@')[1]}</a>
		<p class="links">
			{#each links as item (item.name)}<a href={item.link}>{item.name}</a>{/each}
			<a href="{base}/{lang === 'es' ? 'es/' : ''}cv/">{t.cv}</a>
		</p>
	</div>
</footer>
