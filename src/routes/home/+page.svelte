<script lang="ts">
	import { MapSettings } from '#lib/components/map/MapSettings.svelte.ts';
	import { mapMarkers, markerEvents } from '#lib/components/map/Markers.svelte.ts';
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import { onMount } from 'svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	let focusedPaths = $derived(data.explorePaths);

	function focusOnPath(lat: string, long: string) {
		MapSettings.center = [Number(long), Number(lat)];
	}

	function focusOnLocation(lat: string, long: string) {
		MapSettings.center = [Number(long), Number(lat)];
		focusedPaths = data.explorePaths.filter((path) => path.locLat === lat && path.locLong === long);
	}

	onMount(() => {
		markerEvents.onClick = (feature) => {
			focusOnLocation(
				String(feature.geometry.coordinates[1]),
				String(feature.geometry.coordinates[0])
			);
		};
	});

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
<div class="pointer-events-auto absolute top-0 left-0 z-50 flex h-full w-1/3">
	<div class="relative flex max-h-full w-full flex-col gap-8 bg-white p-8">
		<p class="text-2xl font-bold text-ppBlue">Explore</p>
		<div class="grid grid-cols-2 gap-4">
			{#each focusedPaths as path (path.id)}
				<div class="flex flex-col gap-4">
					<div class="flex h-50 w-full items-center justify-center rounded-xl bg-gray-200">
						<p>Photo</p>
					</div>
					<button
						onclick={() => goto(resolve(`/home/${path.id}`))}
						class="flex cursor-pointer flex-col gap-2 text-left"
					>
						<p class="text-xl">{path.title}</p>
						<div class="flex gap-2 text-sm">
							<p>{path.location}</p>
						</div>
					</button>
				</div>
			{/each}
		</div>
	</div>
</div>
