<script lang="ts">
	import Home from '$lib/Home.svelte';
	let { data } = $props();
</script>

<Home lang={data.lang} answers={data.answers} />
