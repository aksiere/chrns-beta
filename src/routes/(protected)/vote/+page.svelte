<script>
	let { data } = $props()
	let { supabase, user, m } = $derived(data)
</script>

<div class='flex flex-col gap-[1rem]'>
	<div>
		<p class='text-2xl'>{m('vote:title')}</p>
		<p class='text-sm text-muted'>{m('vote:desc')}</p>
	</div>
</div>
