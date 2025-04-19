<script>
    import { page } from '$app/state'
    import { preferences } from '$lib/stores'
    import { getLogger } from '$lib/utils/logger'

	let { data } = $props()
	let { m } = $derived(data)
	let l = getLogger(page.url, $preferences)
</script>

<h1>Welcome to SvelteKit</h1>
<p>Visit <a href='https://svelte.dev/docs/kit'>svelte.dev/docs/kit</a> to read the documentation</p>

<button onclick={() => l.reset()}>test</button>
