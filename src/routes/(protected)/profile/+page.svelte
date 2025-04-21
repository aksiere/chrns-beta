<script>
    import { invalidate } from '$app/navigation'
    import { page } from '$app/state'
	
    import { getPreferences } from '$lib'
    import { Button, Input, Select, Switch } from '$lib/components'
    import { getLocales } from '$lib/locales'
    import { themes, brands } from '$lib'
    import { busy, preferences } from '$lib/stores'
    import { generatePreferencesObject, isEqual } from '$lib/utils'

	let { data } = $props()
	let { supabase, user, m } = $derived(data)

	let curPreferences = $state($preferences)
	let oldPreferences = $state.raw($preferences)
	let defPreferences = $state.raw(generatePreferencesObject(user, true))

	async function save() {
		try {
			const { data, error } = await supabase.auth.updateUser({ data: { custom: curPreferences } })

			if (error) {
				curPreferences = oldPreferences
			} else {
				await invalidate('supabase:auth')
				oldPreferences = $state.snapshot(curPreferences)
			}
		} catch (e) {
			console.error(e)
		}
	}

	function reset() {
		curPreferences = $state.snapshot(defPreferences)
	}

	// hot-change
	$effect(async () => {
		if (curPreferences.theme) {
			const theme = themes[curPreferences.theme]
			document.documentElement.setAttribute('data-theme', curPreferences.theme)
			
			Object.entries(theme.colors).forEach(([key, value]) => {
				document.documentElement.style.setProperty(`--theme-color-${key}`, value)
			})
			
			document.querySelector('meta[name="theme-color"]').setAttribute('content', theme.background)
		}

		if (curPreferences.accent) {
			document.documentElement.setAttribute('data-accent', curPreferences.accent)
			
			Object.entries(brands).forEach(([key, value]) => {
				document.documentElement.style.setProperty(`--theme-color-brand-${key}`, value)
			})

			document.documentElement.style.setProperty('--color-brand', `var(--theme-color-brand-${curPreferences.accent})`)
		}

		if (curPreferences.language) {
			m = await getLocales(curPreferences.language)
		}
	})
</script>

<!-- <pre><code>{JSON.stringify(curPreferences, null, 2)}</code></pre> -->
<!-- <pre><code>{JSON.stringify(oldPreferences, null, 2)}</code></pre> -->

<div class='flex flex-col gap-[1rem]'>
	<div>
		<p class='text-2xl'>{m('profile:title')}</p>
		<p class='text-sm text-muted'>{m('profile:desc')}</p>
	</div>

	<div class='flex flex-col gap-[1rem]'>
		{#each getPreferences(user, m) as { id, type, default: d, values, disabled }, i (i)}
			<div class:pointer-events-none={disabled} class:opacity-25={disabled}>
				{#if type === 'input'}
					<div class='flex flex-col gap-[.125rem]'>
						<p>{m(`preferences:settings:${id}:title`)}</p>
						<Input bind:value={curPreferences[id]} placeholder={d} autocomplete='off' />
					</div>
				{/if}

				{#if type === 'textarea'}
					<div class='flex flex-col gap-[.125rem]'>
						<p>{m(`preferences:settings:${id}:title`)}</p>
						<Input type='area' rows={3} bind:value={curPreferences[id]} placeholder={d} autocomplete='off' />
					</div>
				{/if}

				{#if type === 'select'}
					<div class='flex gap-[1rem] items-center'>
						<p>{m(`preferences:settings:${id}:title`)}</p>
						<div class='ml-auto'>
							<Select class='w-[200px]!' options={values.map(i => ({ ...i, label: i.label ? i.label : m(`preferences:settings:${id}:${i.value}`) }))} bind:selected={curPreferences[id]} close_on_select enable_transitions />
						</div>
					</div>
				{/if}

				{#if type === 'switch'}
					<div class='flex gap-[1rem] items-center'>
						<p>{m(`preferences:settings:${id}:title`)}</p>
						<div class='ml-auto'>
							<Switch bind:checked={curPreferences[id]} />
						</div>
					</div>
				{/if}
			</div>
		{/each}
	</div>
</div>

<Button disabled={$busy || isEqual(curPreferences, oldPreferences)} onclickloading={save}>save</Button>
<Button disabled={$busy || isEqual(curPreferences, defPreferences)} onclickloading={reset}>reset</Button>
