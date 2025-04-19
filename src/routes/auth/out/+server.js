import { redirect } from '@sveltejs/kit'

/** @type {import('./$types').RequestHandler} */
export async function POST({ request, locals: { supabase } }) {
	const { next } = await request.json()
	const { error } = await supabase.auth.signOut()

	// redirect(303, '/me')

	return new Response(null, {
		status: 303,
		headers: {
			Location: `/auth?next=${next}`
		}
	})
}
