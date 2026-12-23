<script lang="ts">
	import { MapSettings } from '#lib/components/map/MapSettings.svelte.ts';
	import { mapMarkers } from '#lib/components/map/Markers.svelte.ts';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	let pubs = $derived(data.path?.stops.map((stop) => stop.pub) ?? []);

	$effect(() => {
		MapSettings.fitMarkers = true;
		MapSettings.routing = true;
		mapMarkers.features = pubs.map((pub, index) => ({
			type: 'feature',
			properties: { id: index + 1, title: pub.name, iconSize: [26.5, 40] },
			geometry: { type: 'Point', coordinates: [Number(pub.long), Number(pub.lat)] }
		}));

		return () => {
			mapMarkers.features = [];
			MapSettings.fitMarkers = false;
			MapSettings.routing = false;
		};
	});
</script>

<!-- TODO: Design the layout that will be in the place of this -->
<div class="pointer-events-auto absolute top-0 left-0 z-50 flex h-full w-1/3">
	<div class="relative flex max-h-full w-full flex-col gap-8 bg-white p-8">
		<div class="flex flex-col gap-2">
			<p class="text-2xl font-bold text-ppBlue">{data.path.title}</p>
			<p class="text-xl font-light text-ppBlue">{data.path.location}</p>
			<p>{data.path.description}</p>
		</div>
		<div class="mt-4 flex flex-col gap-2">
			{#each pubs as pub, i (pub.mapboxId)}
				<div
					class="border-ppblue/20 flex list-inside items-center justify-between rounded-xl border p-3 font-semibold text-blue-950"
				>
					<div class="flex gap-2">
						<p>{i + 1}</p>
						<p>{pub.name} - {pub.address}</p>
					</div>
				</div>
			{/each}
		</div>
	</div>
</div>
