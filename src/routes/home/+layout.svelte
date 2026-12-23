<script lang="ts">
	import { MapSettings } from '#lib/components/map/MapSettings.svelte.ts';
	import { mapMarkers, markerEvents } from '#lib/components/map/Markers.svelte.ts';
	import NavBar from '#lib/components/ui/NavBar.svelte';
	import { beforeNavigate } from '$app/navigation';
	import { page } from '$app/state';
	import type { LayoutProps } from './$types';
	import 'maplibre-gl/dist/maplibre-gl.css';
	import { LngLatBounds, Map, setWorkerUrl, Marker } from 'maplibre-gl';
	import MapLibreGlDirections from '@maplibre/maplibre-gl-directions';
	import workerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url';
	import { onMount } from 'svelte';

	setWorkerUrl(workerUrl);

	let { children }: LayoutProps = $props();
	let container: HTMLDivElement;

	beforeNavigate(() => {
		MapSettings.routing = false;
		MapSettings.fitMarkers = false;
	});

	let map = $state.raw<Map>();

	onMount(() => {
		map = new Map({
			container,
			style: 'https://api.maptiler.com/maps/streets-v2/style.json?key=9cDINCOorz5lJlUPCldA',
			center: MapSettings.center as [number, number],
			zoom: MapSettings.zoom
		});

		return () => {
			map?.remove();
			map = undefined;
		};
	});

	// Fly to the centre/zoom whenever they are changed (e.g. a location is selected)
	$effect(() => {
		const center = MapSettings.center as [number, number];
		const zoom = MapSettings.zoom;
		map?.flyTo({ center, zoom });
	});

	// Re-draw the markers whenever mapMarkers.features changes
	$effect(() => {
		if (!map) return;

		const markers = mapMarkers.features.map((point) => {
			const el = document.createElement('div');
			el.className = 'marker';
			el.style.backgroundImage = `url(/map-icon.svg)`;
			el.style.backgroundSize = 'cover';
			el.style.backgroundRepeat = 'no-repeat';
			el.style.width = `${point.properties.iconSize[0]}px`;
			el.style.height = `${point.properties.iconSize[1]}px`;
			el.style.cursor = 'pointer';

			el.addEventListener('click', (e) => {
				e.stopPropagation();
				markerEvents.onClick?.(point);
			});

			return new Marker({ element: el })
				.setLngLat(point.geometry.coordinates as [number, number])
				.addTo(map!);
		});

		if (MapSettings.fitMarkers && markers.length > 0) {
			const bounds = new LngLatBounds();
			markers.forEach((marker) => bounds.extend(marker.getLngLat()));

			// Keep markers clear of the create-path panel on the left (a quarter of the width)
			// and allow for the marker icons, which are ~40px tall
			map.fitBounds(bounds, {
				padding: { top: 60, bottom: 60, right: 60, left: container.clientWidth / 4 + 60 },
				maxZoom: 16
			});
		}

		return () => {
			markers.forEach((marker) => marker.remove());
		};
	});

	// Draw the walking route between the markers while routing is enabled
	$effect(() => {
		if (!map || !MapSettings.routing) return;

		const currentMap = map;
		const waypoints = mapMarkers.features.map(
			(point) => point.geometry.coordinates as [number, number]
		);
		const profiles = waypoints.map(() => 'foot');
		let directions: MapLibreGlDirections | undefined;

		const start = () => {
			directions = new MapLibreGlDirections(currentMap);
			directions.interactive = false;
			void directions.setWaypoints(waypoints, profiles);
		};

		if (currentMap.isStyleLoaded()) start();
		else currentMap.once('load', start);

		return () => {
			currentMap.off('load', start);
			directions?.destroy();
		};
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
