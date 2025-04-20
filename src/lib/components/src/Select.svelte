<script>
    import { browser } from '$app/environment'
    import { onMount } from 'svelte'
    import { blur, fade } from 'svelte/transition'

	const uid = $props.id()

    let { 
        options = [], 
        selected = $bindable(), 
       	close_on_select = false, 
        enable_transitions = false, 
		direction = undefined,
        multiple = false, 
        show_selected_list = true, 
        selected_text_pattern = '%s selected', 
        max_selection = 0, 
        placeholder = 'Not selected',
        ...rest 
    } = $props()

    let wrapper
    let button
    let opened = $state(false)
    let mousing = $state(false)
    let hightlighted = $state(Math.max(options.findIndex((option) => option.value === selected), 0))
	let directionEditable = $state(direction === undefined)
	let blurTimeout

	if (selected === undefined) {
        selected = []
    }

	onMount(() => {
		adjustDropdownDirection()
		return () => {
			if (blurTimeout) clearTimeout(blurTimeout)
		}
	})

    const onclick = (option, i) => {
        if (multiple) {
            if (selected.includes(option.value)) {
                selected = selected.filter((value) => value !== option.value)
            } else {
                if (max_selection === 0 || selected.length < max_selection) {
                    if (option.disabled) return
                    selected = [...selected, option.value]
                }
            }
        } else {
            if (option.disabled) return
            selected = option.value
            if (close_on_select && mousing) {
                opened = false
            }
        }
        hightlighted = i
        mousing = false
    }

    const onmouseenter = () => (mousing = true)
    const onmouseleave = () => (mousing = false)
    const onoutclick = () => {
        opened = false
        mousing = false
		adjustDropdownDirection()
    }

    const toggle = (event) => {
        if (event.target !== button) return
        if (opened) {
			if (multiple) return
			opened = false
			adjustDropdownDirection()
        } else {
            adjustDropdownDirection()
            opened = true
            mousing = false
        }
    }

    const onkeydown = (e) => {
		const keysToPrevent = ['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown']
		if (keysToPrevent.includes(e.key) && opened) {
			e.preventDefault()
		}

        if (e.keyCode === 40) { // down
            if (!opened || mousing) return
			do {
				hightlighted = (hightlighted + 1) % options.length
			} while (options[hightlighted].disabled)
        }

        if (e.keyCode === 38) { // up
            if (!opened || mousing) return
			do {
				hightlighted = (hightlighted - 1 + options.length) % options.length
			} while (options[hightlighted].disabled)
        }

        if (e.keyCode === 13) { // enter
            if (!opened || mousing) return
            onclick(options[hightlighted], hightlighted)
        }

		if (e.keyCode === 32) { // space
			if (!opened || mousing) return
			e.preventDefault()
			opened = false
		}
    }

    function adjustDropdownDirection() {
        if (!wrapper) return

        const rect = wrapper.getBoundingClientRect()
        const spaceBelow = window.innerHeight - rect.bottom
        const spaceAbove = rect.top

		if (directionEditable)
       	 	direction = (spaceBelow < 200 && spaceAbove > spaceBelow) ? 'up' : 'down'
    }

	const onscroll = () => {
		if (!opened) {
			adjustDropdownDirection()
		}
	}

	function cubic_out(t) {
		const f = t - 1.0
		return f * f * f + 1.0
	}

	const scale = (node, { delay = 0, duration = 400, easing = cubic_out, start = 0, opacity = 0, y = 0 } = {}) => {
		const style = getComputedStyle(node)
		const target_opacity = +style.opacity
		const transform = style.transform === 'none' ? '' : style.transform
		const sd = 1 - start
		const od = target_opacity * (1 - opacity)
		return {
			delay,
			duration,
			easing,
			css: (_t, u) => `
				transform: ${transform} scale(${1 - sd * u}) translateY(${y * u}px);
				opacity: ${target_opacity - od * u}
			`
		}
	}

	const anim = (node, args) => {
        if (!enable_transitions) return
        return scale(node, args)
    }

	function clickOutside(node) {
		window.addEventListener('click', handleClick)

		function handleClick(e) {
			if (!node.contains(e.target)) {
				node.dispatchEvent(new CustomEvent('outclick'))
			}
		}

		return {
			destroy() {
				// the node has been removed from the DOM
				window.removeEventListener('click', handleClick)
			}
		}
	} 

	const onblur = (event) => {
		 // Clear any existing timeout
		if (blurTimeout) clearTimeout(blurTimeout)
		
		blurTimeout = setTimeout(() => {
			const newFocus = event.relatedTarget
			if (!wrapper?.contains(newFocus)) {
				opened = false
				adjustDropdownDirection()
			}
		}, 100)
	}
</script>

<svelte:window {onkeydown} {onscroll} />

<div bind:this={wrapper} class:relative={true} class:w-max={true} class:select-none={true} {...rest} use:clickOutside {onoutclick} onclick={toggle}>
	<div class='w-max bg-0 border-nonepx-[2px] flex flex-col gap-[2px] h-0 invisible'>
		{#each options as option, i (i)}
			<div class='flex gap-[.5rem] px-[.625rem] py-[.375rem] hover:bg-1 cursor-pointer'>
				{#if option.color}
					<span style:color={option.color} class='w-[16px] h-[16px]'></span>
				{/if}
				<span class='truncate pr-[1rem]'>{option.label}</span>
				<span class='ml-auto'>✓</span>
			</div>
		{/each}
	</div>
	
    <button
        bind:this={button}
        onblur={onblur}
        class='bg-0 border-[1px] border-1 text-left w-full cursor-pointer px-[.75rem] py-[.375rem] flex gap-[.5rem] rounded-[var(--rounded)] outline-none focus:border-brand'
        style:max-width={wrapper?.clientWidth + 'px'}
    >
		<!-- {@debug selected} -->
        <span class='truncate pointer-events-none' class:text-muted={selected.length === 0}>
            {#if multiple}
                {#if selected.length > 0}
                    {#if show_selected_list }
                        {selected.map((value) => options.find((option) => option.value === value)?.label).join(', ')}
                    {:else}
                        {selected_text_pattern .replace('%s', selected.length).replace('%m', max_selection)}
                    {/if}
                {:else}
                    {placeholder}
                {/if}
            {:else}
                {options.find((option) => option.value === selected)?.label || placeholder}
            {/if}
        </span>
		<span
			transition:fade={{ amount: 1, duration: 150 }}
			class='ml-auto pointer-events-none'
			class:transition-all={enable_transitions}
			class:-rotate-45={direction === 'down'}
			class:-rotate-90={direction === 'down' && opened}
			class:rotate-45={direction === 'up'}
			class:rotate-90={direction === 'up' && opened}
		>
			←
		</span>
    </button>

    {#if opened}
        <div
            transition:scale={{ start: 0.8, y: direction === 'up' ? 16 : -16, duration: 150 }}
            class='absolute z-1 bg-0 border-[1px] border-1 w-full p-[2px] flex flex-col gap-[2px] rounded-[var(--rounded)]'
            class:top-full={direction === 'down'}
            class:bottom-full={direction === 'up'}
            class:mt-[2px]={direction === 'down'}
            {onmouseenter}
            {onmouseleave}
        >
            {#each options as option, i (i)}
                <div
                    onclick={() => onclick(option, i)}
                    onmouseenter={() => (hightlighted = i)}
                    class='flex items-center gap-[.5rem] px-[.625rem] py-[.375rem] bg-0 hover:bg-1 cursor-pointer rounded-[calc(var(--rounded)-2px)]'
                    class:bg-1={i === hightlighted}
                    class:pointer-events-none={(max_selection > 0 && selected.length === max_selection && !selected.includes(option.value)) || option.disabled}
                    class:opacity-50={(max_selection > 0 && selected.length === max_selection && !selected.includes(option.value)) || option.disabled}
                >
					{#if option.color}
						<span style:background={option.color} class='w-[2px] h-[12px] rounded-[1px]'></span>
					{/if}
                    <span class='truncate'>{option.label}</span>
                    <span class='ml-auto' class:hidden={!multiple ? selected !== option.value : !selected.includes(option.value)}>
                        ✓
                    </span>
                </div>
            {/each}
        </div>
    {/if}
</div>
