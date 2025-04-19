/** @type {import('./$types').RequestHandler} */
export async function POST({ url, request, locals: { supabase } }) {
	const { provider, next = '/' } = Object.fromEntries(await request.formData())
	
	console.log(`${request.headers.get('origin')}/auth/confirm?next=${next}`)
	
	const { data, error } = await supabase.auth.signInWithOAuth({
		provider,
		options: {
			redirectTo: `${request.headers.get('origin')}/auth/confirm?next=${next}`,
		},
	})

	if (error) {
		console.error(error)
		return new Response(null, {
			status: 303,
			headers: {
				Location: '/auth/error'
			}
		})
	} else {
		return new Response(null, {
			status: 303,
			headers: {
				Location: data.url
			}
		})
	}
}
