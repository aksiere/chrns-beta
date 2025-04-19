<script>
    import { invalidate } from '$app/navigation'
    import { page } from '$app/state'
	
    import { getPreferences } from '$lib'
    import { Button, Select } from '$lib/components'
    import { getLocales } from '$lib/locales'
    import { themes, brands } from '$lib/themes'
    import { busy, preferences } from '$lib/stores'
    import { generatePreferencesObject, isEqual } from '$lib/utils'
	import { getLogger } from '$lib/utils/logger'

	let { data } = $props()
	let { supabase, user, m } = $derived(data)
	let l = getLogger(page.url, $preferences)

	let curPreferences = $state($preferences)
	let oldPreferences = $state.raw($preferences)
	let defPreferences = $state.raw(generatePreferencesObject(user, true))

	$effect(() => {
		if (l) {
			l.save = async ({ old, cur }) => {
				try {
					const { data, error } = await supabase.auth.updateUser({ data: { custom: cur } })

					if (error) {
						curPreferences = old
					} else {
						await invalidate('supabase:auth')
						oldPreferences = $state.snapshot(cur)
					}
				} catch (e) {
					console.error(e)
				}
			}

			l.reset = async () => {
				curPreferences = $state.snapshot(defPreferences)
			}
		}
	})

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

<h1>{m('profile:title')}</h1>

{#each getPreferences(user, m) as { id, type, default: d, values }, i (i)}
	<p>{m(`preferences:settings:${id}:title`)}</p>

	{#if type === 'input'}
		<input bind:value={curPreferences[id]} placeholder={d} autocomplete='off' />
	{/if}

	{#if type === 'textarea'}
		<textarea rows={3} bind:value={curPreferences[id]} placeholder={d} autocomplete='off'></textarea>
	{/if}

	{#if type === 'select'}
		<Select options={values.map(i => ({ ...i, label: i.label ? i.label : m(`preferences:settings:${id}:${i.value}`) }))} bind:selected={curPreferences[id]} close_on_select enable_transitions />
	{/if}

	{#if type === 'switch'}
		<input type='checkbox' bind:checked={curPreferences[id]} />
	{/if}
{/each}

<Button disabled={$busy || isEqual(curPreferences, oldPreferences)} onclickloading={() => l.save({ old: $state.snapshot(oldPreferences), cur: $state.snapshot(curPreferences) })}>save</Button>
<Button disabled={$busy || isEqual(curPreferences, defPreferences)} onclickloading={() => l.reset()}>reset</Button>
