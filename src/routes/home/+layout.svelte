<script lang="ts">
	import { enhance } from '$app/forms';
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';

	// Temp user state
	let user = $state({
		name: 'Liam Lyness',
		iconColor: 'blue',
		followers: 52,
		pp: 5,
		karma: 120,
		initial: 'LL'
	});
</script>

<div class="flex h-screen w-full grow-0 flex-col overflow-hidden">
	<div class="flex w-full items-center justify-between gap-20 px-10 py-2">
		<a class="h-20" href={resolve('/home')}>
			<img class="h-full w-full object-contain" src="/pintpath.svg" alt="PintPath" />
		</a>
		<form class="w-full" action="">
			<input
				type="text"
				class="w-full rounded-full bg-neutral-100 px-8 py-3"
				placeholder="Search pint paths..."
			/>
		</form>
		<nav class="flex shrink-0 gap-4">
			<a
				href={resolve('/home/feed')}
				class=" bg-white font-medium text-neutral-400 duration-100 hover:text-ppBlue"
			>
				Feed
			</a>
			<a href="#" class=" bg-white font-medium text-neutral-400 duration-100 hover:text-ppBlue">
				Discover
			</a>
			<a href="#" class=" bg-white font-medium text-neutral-400 duration-100 hover:text-ppBlue">
				Your PintPaths
			</a>
			<form method="post" action="/home?/logout" use:enhance>
				<button class="hover:text-pintpath bg-white font-medium text-neutral-400 duration-100">
					Logout
				</button>
			</form>
		</nav>
		<div
			class="font-moderustic flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-ppBlue font-bold text-white"
		>
			{user.initial}
		</div>
	</div>
</div>
