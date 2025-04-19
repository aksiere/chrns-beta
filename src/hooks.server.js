import { createServerClient } from '@supabase/ssr'
import { redirect } from '@sveltejs/kit'
import { sequence } from '@sveltejs/kit/hooks'

import { PUBLIC_SUPABASE_URL, PUBLIC_SUPABASE_ANON_KEY } from '$env/static/public'

const supabase = async ({ event, resolve }) => {
	event.locals.supabase = createServerClient(PUBLIC_SUPABASE_URL, PUBLIC_SUPABASE_ANON_KEY, {
		cookies: {
			getAll: () => event.cookies.getAll(),
			setAll: (cookiesToSet) => {
				cookiesToSet.forEach(({ name, value, options }) => {
					event.cookies.set(name, value, { ...options, path: '/' })
				})
			},
		},
	})

	event.locals.safeGetSession = async () => {
		const {
			data: { session },
		} = await event.locals.supabase.auth.getSession()
		if (!session) {
			return { session: null, user: null }
		}

		const {
			data: { user },
			error,
		} = await event.locals.supabase.auth.getUser()
		if (error) {
			return { session: null, user: null }
		}

		return { session, user }
	}

	const themes = {
		lux: '#ffffff',
		dune: '#FFFCF3',
		nox: '#121214',
		tenebrae: '#000000'
	}

	return resolve(event, {
		transformPageChunk: ({ html }) => {
			return html
				.replace('%sveltekit.theme%', event.locals.user?.user_metadata?.custom?.theme || 'nox')
				.replace('%sveltekit.accent%', event.locals.user?.user_metadata?.custom?.accent || 'chronos')
				.replace('%sveltekit.theme.color%', themes[event.locals.user?.user_metadata?.custom?.theme] || themes.nox)
		},
		filterSerializedResponseHeaders: (name) => {
			return name === 'content-range' || name === 'x-supabase-api-version'
		}
	})
}

const authGuard = async ({ event, resolve }) => {
	const { session, user } = await event.locals.safeGetSession()
	event.locals.session = session
	event.locals.user = user

	if (!event.locals.session && event.route?.id?.includes('(protected)')) {
		redirect(303, `/auth?next=${event.url.pathname}`)
	}

	if (event.locals.session && event.url.pathname === '/auth') {
		redirect(303, '/profile')
	}

	return resolve(event)
}

export const handle = sequence(supabase, authGuard)
