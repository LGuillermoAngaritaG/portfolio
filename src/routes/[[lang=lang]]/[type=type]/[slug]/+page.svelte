<script lang="ts">
	import AppPage from '$lib/AppPage.svelte';
	let { data } = $props();
</script>

<AppPage lang={data.lang} app={data.app} next={data.next} />
