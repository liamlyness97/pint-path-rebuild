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

<div class="flex w-full items-center justify-between gap-20 border-b border-ppBlue/20 px-4 py-2">
	<div class="flex items-center gap-8">
		<a class="h-12" href={resolve('/home')}>
			<img class="h-full w-full object-contain" src="/pintpath.svg" alt="PintPath" />
		</a>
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
	</div>
	<div class="flex items-center justify-end gap-4">
		<a
			class="rounded-full bg-ppBlue px-3 py-2 text-sm font-semibold text-white"
			href={resolve('/home/create-path')}
		>
			Create a path
		</a>
		<div
			class="font-moderustic flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-950 font-semibold text-white"
		>
			{user.initial}
		</div>
	</div>
</div>
