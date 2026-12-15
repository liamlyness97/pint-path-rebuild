<script lang="ts">
	import { enhance } from '$app/forms';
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

<div class="flex w-full items-center justify-between gap-20 px-4">
	<a class="h-18" href={resolve('/home')}>
		<img class="h-full w-full object-contain" src="/pintpath.svg" alt="PintPath" />
	</a>
	<form class="w-full" action="">
		<input
			type="text"
			class="w-full rounded-full border-none bg-neutral-100 px-6 py-2"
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
			<button
				class="cursor-pointer bg-white font-medium text-neutral-400 duration-100 hover:text-ppBlue"
			>
				Logout
			</button>
		</form>
	</nav>
	<div
		class="font-moderustic flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ppBlue font-bold text-white"
	>
		{user.initial}
	</div>
</div>
