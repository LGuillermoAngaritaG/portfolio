<script lang="ts">
	import { TEXT } from './text';
	import type { App, Lang } from './site';

	let { app, lang }: { app: App; lang: Lang } = $props();
	const t = $derived(TEXT[lang]);
</script>

<span class="status" class:on={app.online}>{app.online ? t.online : t.waiting}</span>
