<script lang="ts">
	import { measure, numbers, type App, type Lang } from './site';

	let { app, lang }: { app: App; lang: Lang } = $props();
</script>

<ul class="numbers">
	{#each app.numbers as line (line.en)}
		<li>
			<p class="what">{numbers(line[lang], lang)}</p>
			<p class="figure"><b>{measure(line.now, lang)}</b></p>
			<p class="small">{numbers(line.how[lang], lang)}</p>
		</li>
	{/each}
</ul>
