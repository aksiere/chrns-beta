export async function handleFetch({ event, request, fetch }) {
	console.log(request.url, request.method)
	return await fetch(request)
}
