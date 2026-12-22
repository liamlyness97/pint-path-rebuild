<script lang="ts">
	import { MapSettings } from '#lib/components/map/MapSettings.svelte.ts';
	import { mapMarkers } from '#lib/components/map/Markers.svelte.ts';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	let pubs = $derived(data.path?.stops.map((stop) => stop.pub) ?? []);

	$effect(() => {
		MapSettings.fitMarkers = true;
		mapMarkers.features = pubs.map((pub, index) => ({
			type: 'feature',
			properties: { id: index + 1, title: pub.name, iconSize: [26.5, 40] },
			geometry: { type: 'Point', coordinates: [Number(pub.long), Number(pub.lat)] }
		}));

		return () => {
			mapMarkers.features = [];
			MapSettings.fitMarkers = false;
		};
	});
</script>
