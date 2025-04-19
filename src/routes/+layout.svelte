<script>
	import '../app.css'

    import { page } from '$app/state'
    import { afterNavigate } from '$app/navigation'

	import { getLogger } from '$lib/utils/logger'
    import { preferences } from '$lib/stores'

	let { children } = $props()
	let l = $derived(getLogger(page.url, $preferences))

	afterNavigate(() => {
		l.navigate = () => {}
		l.navigate()
	})
</script>

<ul class='flex gap-[1rem]'>
	<li><a href='/' class:underline={page.url.pathname === '/'}>home</a></li>
	<li><a href='/profile' class:underline={page.url.pathname === '/profile'}>profile</a></li>
</ul>

<hr>

{@render children()}
