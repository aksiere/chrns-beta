<script>
	let { type = 'text', value = $bindable(), ...rest } = $props()
</script>

{#if type === 'text'}
	<input
		bind:value
		class:bg-0={true}
		class:border-[1px]={true}
		class:border-1={true}
		class:px-[.75rem]={true}
		class:py-[.375rem]={true}
		class:flex={true}
		class:gap-[.5rem]={true}
		class:rounded-[var(--rounded)]={true}
		class:outline-none={true}
		class:focus:border-brand={true}
		{...rest}
	/>
{:else if type === 'area'} 
	<textarea
		bind:value
		rows={3}
		class:bg-0={true}
		class:border-[1px]={true}
		class:border-1={true}
		class:px-[.75rem]={true}
		class:py-[.375rem]={true}
		class:flex={true}
		class:gap-[.5rem]={true}
		class:rounded-[var(--rounded)]={true}
		class:outline-none={true}
		class:focus:border-brand={true}
		{...rest}
	></textarea>
{/if}
