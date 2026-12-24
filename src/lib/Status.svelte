<script lang="ts">
	import { TEXT } from './text';
	import type { App, Lang } from './site';

	let { app, lang }: { app: App; lang: Lang } = $props();
</script>

<span class="status" class:on={app.state === 'online' || app.state === 'older'}
	>{TEXT[lang].state[app.state]}</span
>
