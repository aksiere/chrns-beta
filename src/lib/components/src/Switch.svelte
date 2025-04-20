<script>
	let {
		id = crypto.randomUUID(),
		checked = $bindable(),
		...rest
	} = $props()

	let usingKeyboard = $state(false)

	function handleMouseDown() {
		usingKeyboard = false
	}

	function handleKeyDown(event) {
		if (event.key === 'Tab') {
			usingKeyboard = true
		}
	}
</script>

<svelte:window onkeydown={handleKeyDown} />

<div
	class:w-[36px]={true}
	onmousedown={handleMouseDown}
>
	<input class='peer' type='checkbox' bind:checked {id} {...rest} />
	<label
		for={id}
		class:block={true}
		class:bg-1={true}
		class:cursor-pointer={true}
		class:border-none={true}
		class:rounded-full={true}
		class:p-[2px]={true}
		class:outline-[1px]={true}
		class:outline-transparent={true}
		class:outline-offset-[1px]={true}
		class:peer-focus:outline-brand={usingKeyboard}
		class:peer-active:outline-brand={usingKeyboard}
		class:bg-brand={checked}
	>
		<div	
			class:h-[16px]={true}
			class:w-[16px]={true}
			class:bg-0={true}
			class:rounded-full={true}
			class:transition-[translate,width]={true}
			class:w-[16px]!={checked}
			class:translate-x-[16px]={checked}
		></div>
	</label>
</div>

<style>
	input {
		opacity: 0;
		position: absolute;
		pointer-events: none;
	}

	input:is(:focus, :active) + label {
		/* border-color: var(--color-brand); */
	}
</style>
