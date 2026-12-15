<script lang="ts">
	import { MapSettings } from '#lib/components/map/MapSettings.svelte.ts';
	import NavBar from '#lib/components/ui/NavBar.svelte';
	import { beforeNavigate } from '$app/navigation';
	import { page } from '$app/state';
	import type { LayoutProps } from './$types';
	import { Map, setWorkerUrl } from 'maplibre-gl';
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
