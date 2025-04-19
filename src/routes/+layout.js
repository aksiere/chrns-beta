import { createBrowserClient, createServerClient, isBrowser } from '@supabase/ssr'
import { PUBLIC_SUPABASE_ANON_KEY, PUBLIC_SUPABASE_URL } from '$env/static/public'

import { generatePreferencesObject } from '$lib/utils'
import { preferences } from '$lib/stores'
import { getLocales } from '$lib/locales/index.js'
import { getLogger } from '$lib/utils/logger.js'

export const load = async ({ url, data, depends, fetch }) => {
	depends('supabase:auth')

	const supabase = isBrowser()
		? createBrowserClient(PUBLIC_SUPABASE_URL, PUBLIC_SUPABASE_ANON_KEY, {
			global: {
				fetch,
			},
		})
		: createServerClient(PUBLIC_SUPABASE_URL, PUBLIC_SUPABASE_ANON_KEY, {
			global: {
				fetch,
			},
			cookies: {
				getAll() {
					return data.cookies
				},
			},
		})

	const {
		data: { session },
	} = await supabase.auth.getSession()

	const {
		data: { user },
	} = await supabase.auth.getUser()

	const p = generatePreferencesObject(user)
	preferences.set(p)

	return { session, supabase, user, m: await getLocales(p.language) }
}
