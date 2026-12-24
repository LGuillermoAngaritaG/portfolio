<script lang="ts">
	import { page } from '$app/state';
	import Cv from '$lib/Cv.svelte';
</script>

<Cv lang={page.params.lang === 'es' ? 'es' : 'en'} />
