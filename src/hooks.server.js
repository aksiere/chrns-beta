import { createServerClient } from '@supabase/ssr'
import { redirect } from '@sveltejs/kit'
import { sequence } from '@sveltejs/kit/hooks'
import { themes, brands } from '$lib/themes'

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

	return resolve(event, {
		transformPageChunk: ({ html }) => {
			const themeId = event.locals.user?.user_metadata?.custom?.theme || 'nox'
			const accentId = event.locals.user?.user_metadata?.custom?.accent || 'chronos'
			const theme = themes[themeId]

			const themeColorVars = Object.entries(theme.colors)
				.map(([key, value]) => `--theme-color-${key}: ${value};`)
				.join('\n')
				
			const brandColorVars = Object.entries(brands)
				.map(([key, value]) => `--theme-color-brand-${key}: ${value};`)
				.join('\n')
			
			const styleTag = `<style>:root { 
				${themeColorVars}
				${brandColorVars}
				--color-brand: var(--theme-color-brand-${accentId});
			}</style>`
			
			return html
				.replace('%sveltekit.theme%', themeId)
				.replace('%sveltekit.accent%', accentId)
				.replace('%sveltekit.theme.color%', theme.background)
				.replace('</head>', `${styleTag}</head>`)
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
