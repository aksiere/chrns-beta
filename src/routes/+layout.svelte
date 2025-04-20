<script>
	import '../app.css'

	import { page } from '$app/state'
	import { afterNavigate, onNavigate } from '$app/navigation'

	import { getLogger } from '$lib/utils/logger'
	import { preferences } from '$lib/stores'

	let { data, children } = $props()
	let { m } = $derived(data)
	let l = $derived(getLogger(page.url, $preferences))

	// log navigate
	afterNavigate(() => {
		l.navigate = () => {}
		l.navigate()
	})

	let items = $derived([
		{ href: '/', label: m('home:title') },
		{ href: '/vote', label: m('vote:title') },
		{ href: '/profile', label: m('profile:title') },
	])

	let nav

	$effect(() => {
		if (nav) {
			const c = items.findIndex((i) => i.href === page.url.pathname)
			const o = c === 0 ? 0 : nav.children[c].offsetLeft - nav.children[0].offsetLeft

			nav.style.transform = `translateX(${-o}px)`

			Array.from(nav.children).forEach((item, i) => {
				if (i <= c) {
					const distance = c - i
					const opacity = Math.max(0.3, 1 - distance * 0.3)
					item.style.filter = `blur(${distance * 0.5}px) opacity(${opacity})`
				} else {
					item.style.filter = ''
				}
			})
		}
	})
</script>

<div class='h-[100dvh] max-w-[60rem] mx-auto p-[1rem] flex flex-col gap-[1rem]'>
	<ul bind:this={nav} class='flex gap-[1rem] lowercase transition-all'>
		{#each items as { href, label } (href)}
			<li><a {href} class:underline={page.url.pathname === href} class='transition-opacity'>{label}</a></li>
		{/each}
	</ul>

	<div class='flex-1'>
		{@render children?.()}
	</div>
</div>
