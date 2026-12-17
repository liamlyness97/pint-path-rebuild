<script lang="ts">
	import { MapSettings } from '#lib/components/map/MapSettings.svelte.ts';
	import { mapMarkers } from '#lib/components/map/Markers.svelte.ts';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	function focusOnPath(lat: string, long: string) {
		MapSettings.center = [Number(long), Number(lat)];
	}

	$effect(() => {
		// TODO: Focus on the path when icon is clicked
		mapMarkers.features = data.explorePaths.map((path) => ({
			type: 'feature',
			properties: { id: path.id, title: path.title, iconSize: [26.5, 40] },
			geometry: { type: 'Point', coordinates: [Number(path.locLong), Number(path.locLat)] }
		}));

		return () => {
			mapMarkers.features = [];
		};
	});
</script>

<!-- TODO: Design the layout that will be in the place of this -->
<div class="pointer-events-auto absolute top-0 left-0 z-50 flex h-full w-1/4 p-4">
	<div class="relative flex max-h-full w-full flex-col gap-8 rounded-2xl bg-white p-8">
		<p class="text-2xl font-bold text-ppBlue">Explore</p>
		<div class="flex flex-col gap-4">
			{#each data.explorePaths as path (path.id)}
				<button
					onclick={() => focusOnPath(path.locLat, path.locLong)}
					class="flex cursor-pointer flex-col gap-2 rounded border border-ppBlue/50 p-4 text-left"
				>
					<p class="text-xl">{path.title}</p>
					<div class="flex gap-2 text-sm">
						<p>{path.location}</p>
					</div>
				</button>
			{/each}
		</div>
	</div>
</div>
