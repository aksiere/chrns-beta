<script>
	import { source } from 'sveltekit-sse'

    import { page } from '$app/state'

    import { preferences } from '$lib/stores'
	import { Loader } from '$lib/components'
    import { goto } from '$app/navigation'

	let { data } = $props()
	let { m } = $derived(data)

	const value = source('/events/vote').select('message')
</script>

<div class='grid grid-cols-3 gap-[1rem]'>
	<div class='group col-span-3 p-[1rem] rounded-[var(--rounded)] relative overflow-hidden transition-all cursor-pointer' onclick={() => goto('/vote')}>
		<div class='absolute top-[50%] left-[0%] translate-[-50%] size-64 rounded-full bg-9/10 group-hover:bg-brand/30 blur-[4rem] animate-pulse -z-20' style='transition: all .5s ease-in-out !important;'></div>
		<!-- <div class='absolute top-[50%] left-[50%] translate-[-50%] size-256 rounded-full bg-0 blur-[4rem] animate-pulse -z-20' style='transition: all .5s ease-in-out !important;'></div> -->
		<div class='absolute top-[50%] left-[100%] translate-[-50%] size-64 rounded-full bg-9/10 group-hover:bg-brand/30 blur-[4rem] animate-pulse -z-20' style='transition: all .5s ease-in-out !important;'></div>
		
		<div class='light1 rotate-180'>
			<div style='left: 50%' class='ray bg-9/25 group-hover:bg-brand'></div>
		</div>
		
		<div class='light2 rotate-180'> 
			<div style='left: 50%' class='ray bg-9/25 group-hover:bg-brand'></div>
		</div>

		<div class='light3 rotate-180'> 
			<div style='left: 50%' class='ray bg-9/25 group-hover:bg-brand'></div>
		</div>

		<div class='flex flex-col justify-center items-center min-h-[100px] z-100!'>
			<p class='text-xl'>vote</p>
			<p class='text-sm text-muted'>{$value}</p>
		</div>
	</div>

	<div class='col-span-2 border-[1px] border-1 px-[1rem] py-[.75rem] rounded-[var(--rounded)] bg-0 hover:bg-1 transition-all cursor-pointer' onclick={() => goto('/pickem')}>
		<p class='text-xl'>pickem</p>
		<p class='text-sm text-muted'>pick the matches that will be on the week's ballot.</p>
	</div>

	<div>
		3
	</div>
</div>

<style>
	.ray {
		clip-path: polygon(0% 45%, 100% 0%, 100% 100%, 0% 55%);
		transition: 4s;
		transform: translateY(-50%) translateX(-50%) rotate(var(--angle)) translateY(50%) translateX(50%) translateY(-50%); 
		position: absolute;
		top: -130px;
		width: 100%;
		height: 100px;
		/* background: linear-gradient(0.25turn,rgba(255,255,255,0.7), rgba(255,255,255,0)); */
	}

	.light1 {
		animation-duration: 10s;
		animation-name: wave;
		animation-iteration-count: infinite;
		filter: blur(20px);
	}

	.light2 {
		animation-duration: 7s;
		animation-name: wave;
		animation-iteration-count: infinite;
		filter: blur(14px);
	}

	.light3 {
		animation-duration: 7s;
		animation-name: wave;
		animation-iteration-count: infinite;
		animation-direction: reverse;
		filter: blur(10px);
	}

	@keyframes wave {
		0% {
			--angle: 90deg;
		}
		
		33% {
			--angle: 160deg;
		}

		66% {
			--angle: 20deg;
		}

		100% {
			--angle: 90deg;
		}
	}
</style>
