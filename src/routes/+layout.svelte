<script>
	import '../app.css'

	import { navigating, page } from '$app/state'
    import { Loader } from '$lib/components'
    import { blur } from 'svelte/transition'

	let { data, children } = $props()
	let { m } = $derived(data)

	let items = $derived([
		{ href: '/', label: m('home:title') },
		{ divider: true },
		{ href: '/profile', label: m('profile:title') },
	])
</script>

<div class='h-[100dvh] max-w-[60rem] mx-auto p-[1rem] flex flex-col gap-[1rem]'>
	<ul class='flex gap-[1rem] lowercase'>
		{#each items as { href, label, divider } (href)}
			{#if divider}
				<li class:ml-auto={true}></li>
			{:else}
				<li><a {href} class:underline={page.url.pathname === href}>{label}</a></li>
			{/if}
			
		{/each}
	</ul>

	{#if navigating.to}
		{@const path = new URL(navigating.to.url).pathname.slice(1)}

		<div class='flex-1 flex flex-col gap-[1rem]'>
			<div>
				<p class='text-2xl'>{m(`${path}:title`)}</p>
				<p class='text-sm text-muted'>{m(`${path}:desc`)}</p>
			</div>

			<Loader />
		</div>
	{:else}
		<div class='flex-1'>
			{@render children?.()}
		</div>
	{/if}
</div>
