<script>
    import { page } from '$app/state'
	import '../app.css'
	
	let { children } = $props()
</script>

<ul class='flex gap-[1rem]'>
	<li><a href='/' class:underline={page.url.pathname === '/'}>home</a></li>
	<li><a href='/profile' class:underline={page.url.pathname === '/profile'}>profile</a></li>
</ul>

{@render children()}
