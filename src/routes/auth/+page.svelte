<script>
	import { page } from '$app/state'
</script>

<form method='POST' action='/auth/in'>
	<input type='hidden' name='provider' value='discord'>
	<input type='hidden' name='next' value={page.url?.searchParams.get('next')}>

	<button>signin</button>
</form>
