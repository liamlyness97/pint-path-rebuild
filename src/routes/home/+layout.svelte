<script lang="ts">
	import { MapSettings } from '#lib/components/map/MapSettings.svelte.ts';
	import { mapMarkers } from '#lib/components/map/Markers.svelte.ts';
	import NavBar from '#lib/components/ui/NavBar.svelte';
	import { beforeNavigate, goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import type { LayoutProps } from './$types';
	import { Map, setWorkerUrl, Marker } from 'maplibre-gl';
	import workerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url';
	import { onMount } from 'svelte';

	setWorkerUrl(workerUrl);

	let { children }: LayoutProps = $props();
	let container: HTMLDivElement;

	beforeNavigate(() => {
		MapSettings.routing = false;
	});

	onMount(() => {
		const map = new Map({
			container,
			style: 'https://api.maptiler.com/maps/streets-v2/style.json?key=9cDINCOorz5lJlUPCldA',
			center: [-1.55, 52.84],
			zoom: MapSettings.zoom
		});

		mapMarkers.features.forEach((point) => {
			const el = document.createElement('div');
			el.className = 'marker';
			el.style.backgroundImage = `url(/map-icon.svg)`;
			el.style.backgroundSize = 'cover';
			el.style.backgroundRepeat = 'no-repeat';
			el.style.width = `${point.properties.iconSize[0]}px`;
			el.style.height = `${point.properties.iconSize[1]}px`;

			el.addEventListener('click', () => {
				/* PathInfo.show = true;
				PathInfo.title = point.properties.title;
				PathInfo.price = 'Average';
				PathInfo.pubs = 5;
				PathInfo.length = '2.2km';
				MapSettings.center = point.geometry.coordinates;
				MapSettings.zoom = 14; */
				goto(resolve(`/home/feed/${point.properties.id}`));
			});

			el.addEventListener('mouseover', () => {
				el.style.cursor = 'pointer';
			});

			new Marker({ element: el }).setLngLat(point.geometry.coordinates).addTo(map);
		});

		return () => map.remove();
	});
</script>

<div class="flex h-screen w-full flex-col overflow-hidden">
	<NavBar />

	<div class="relative z-20 min-h-0 flex-1">
		<div bind:this={container} class="h-full w-full bg-ppBlue"></div>

		<div class="pointer-events-none absolute inset-0 z-10">
			{#key page.url}
				{@render children()}
			{/key}
		</div>
	</div>
</div>
