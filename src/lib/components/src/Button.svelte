<script>
    import { busy } from '$lib/stores'
	import Loader from './Loader.svelte'

	let {
		loading = false,
		disabled = false,
		ghost = false,

		onclick = () => {
			return null
		},
		onclickloading = null,

		children,
		...rest
	} = $props()

	async function onClick(e) {
		if (onclickloading === null) return onclick()

		loading = true
		busy.set(true)

		await onclickloading(e)

		loading = false
		busy.set(false)
	}
</script>

<button
	onclick={onClick}
	disabled={disabled || loading}
	class:relative={true}
	class:px-[1.25rem]={true}
	class:py-[.375rem]={true}
	class:text-center={true}
	class:opacity-25={disabled || loading}
	class:bg-transparent={disabled || loading}
	class:bg-1={!ghost}
	class:bg-0={ghost}
	class:hover:bg-2={true}
	class:rounded-[var(--rounded)]={true}
	class:border-none={true}
	class:outline-[0px]={true}
	class:outline-transparent={true}
	class:outline-offset-[1px]={true}
	class:focus-visible:outline-2={true}
	class:focus-visible:outline-[2px]={true}
	class:select-none={true}
	class:cursor-pointer={true}
	class:pointer-events-none={disabled || loading}
	class:transition-all={true}
	{...rest}
>
	{#if loading}
		<Loader class='absolute top-[50%] left-[50%] -translate-[50%]' />
		<div class='invisible'>
			{@render children()}
		</div>
	{:else}
		{@render children()}
	{/if}
</button>
