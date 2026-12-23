<script lang="ts">
	import Field from '#lib/components/forms/Field.svelte';
	import { MapSettings } from '#lib/components/map/MapSettings.svelte.ts';
	import { mapMarkers, type Feature } from '#lib/components/map/Markers.svelte.ts';
	import {
		searchLocations,
		searchPubs,
		toPub,
		type LocationResult,
		type PubResult
	} from '#lib/components/map/Mapbox.svelte.ts';
	import type { Pub } from '#lib/schemas/pub.ts';
	import { createSearch } from '#lib/components/map/Search.svelte.ts';
	import { enhance } from '$app/forms';
	import { cubicOut } from 'svelte/easing';
	import { fly } from 'svelte/transition';
	import type { PageProps } from './$types';

	let { form }: PageProps = $props();

	const locationSearch = createSearch(searchLocations);
	const pubSearch = createSearch(searchPubs);

	let location = $state<{ name: string; lat: number; long: number } | null>(null);
	let pubs = $state<Pub[]>([]);

	function selectLocation(result: LocationResult) {
		const { full_address, coordinates } = result.properties;
		location = { name: full_address, lat: coordinates.latitude, long: coordinates.longitude };
		locationSearch.clear();
		MapSettings.center = [coordinates.longitude, coordinates.latitude];
		MapSettings.zoom = 14;
	}

	function addPub(result: PubResult) {
		const pub = toPub(result);
		if (pubs.some((p) => p.mapboxId === pub.mapboxId)) return;

		pubs.push(pub);
		pubSearch.clear();
	}

	function removePub(mapboxId: string) {
		pubs = pubs.filter((pub) => pub.mapboxId !== mapboxId);
	}

	// Markers follow the pubs list, so the two can never drift apart
	$effect(() => {
		MapSettings.fitMarkers = true;
		mapMarkers.features = pubs.map((pub, index): Feature => ({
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

<div class="pointer-events-auto absolute top-0 left-0 z-50 flex h-full w-1/4">
	<div class="relative flex h-full w-full flex-col gap-4 bg-white p-8">
		<p class="text-2xl font-semibold text-blue-950">Create a PintPath</p>

		<form
			method="POST"
			action="/home/create-path?/createPath"
			class="relative z-50 mt-4 flex flex-col gap-2"
			use:enhance
		>
			<Field
				label="Title"
				name="title"
				value={form?.values?.title ?? ''}
				errors={form?.errors?.title}
				placeholder="Enter a title for your path"
				type="text"
			/>

			<div class="relative grid">
				<label for="location"><span class="font-semibold text-blue-950">Location</span></label>
				{#if location === null}
					<input
						id="location"
						placeholder="Set a location for your path"
						autocomplete="off"
						class="mt-2 w-full rounded-lg px-3 py-2 placeholder:text-sm"
						bind:value={locationSearch.term}
						oninput={locationSearch.input}
					/>
					{#if locationSearch.results.length > 0}
						<div
							class="absolute top-full left-0 z-30 flex w-full flex-col rounded-lg bg-white shadow"
						>
							{#each locationSearch.results as result (result.properties.full_address)}
								<button
									type="button"
									class="rounded-lg p-2 text-left duration-200 hover:bg-indigo-100"
									onclick={() => selectLocation(result)}
								>
									{result.properties.full_address}
								</button>
							{/each}
						</div>
					{/if}
				{:else}
					<div class="mt-2 flex items-center justify-between gap-2 text-blue-950">
						<p class="font-medium">{location.name}</p>
						<button type="button" class="text-sm underline" onclick={() => (location = null)}>
							Change
						</button>
					</div>
				{/if}
			</div>

			<div class="relative grid">
				<label for="pub"><span class="font-semibold text-blue-950">Pubs</span></label>
				<input
					id="pub"
					placeholder="Select pubs for your path"
					autocomplete="off"
					class="mt-2 w-full rounded-lg bg-white px-3 py-2 placeholder:text-sm"
					bind:value={pubSearch.term}
					oninput={pubSearch.input}
				/>
				{#if pubSearch.results.length > 0}
					<div
						class="absolute top-full left-0 z-30 flex w-full flex-col rounded-lg bg-white shadow"
					>
						{#each pubSearch.results as result (result.properties.mapbox_id)}
							<button
								type="button"
								class="rounded-lg p-2 text-left duration-200 hover:bg-indigo-100"
								onclick={() => addPub(result)}
							>
								{result.properties.name} - {result.properties.place_formatted}
							</button>
						{/each}
					</div>
				{/if}
				{#if pubs.length > 0}
					<div class="mt-4 flex flex-col gap-2">
						{#each pubs as pub (pub.mapboxId)}
							<div
								transition:fly={{ duration: 500, x: -20, easing: cubicOut }}
								class="border-ppblue/20 flex list-inside items-center justify-between rounded-xl border p-3 font-semibold text-blue-950"
							>
								<div class="flex gap-2">
									<p>1</p>
									<p>{pub.name} - {pub.address}</p>
								</div>
								<button
									type="button"
									class="ml-2 self-end text-sm font-normal underline"
									aria-label="Remove {pub.name}"
									onclick={() => removePub(pub.mapboxId)}
								>
									x
								</button>
							</div>
						{/each}
					</div>
				{/if}
			</div>

			{#each [form?.errors?.location, form?.errors?.pubs] as errs}
				{#each errs ?? [] as err}
					<p class="text-sm text-red-200">{err}</p>
				{/each}
			{/each}

			<input type="hidden" name="location" value={location?.name ?? ''} />
			<input type="hidden" name="locLat" value={location?.lat ?? ''} />
			<input type="hidden" name="locLong" value={location?.long ?? ''} />
			<input type="hidden" name="pubs" value={JSON.stringify(pubs)} />
			<Field
				label="Description"
				name="description"
				value={form?.values?.description ?? ''}
				errors={form?.errors?.description}
				placeholder="Enter a description"
				type="text"
			/>
			<button
				class="relative z-10 mt-3 rounded-xl bg-ppBlue px-5 py-3 font-semibold text-white"
				type="submit"
			>
				Publish path
			</button>
		</form>
	</div>
</div>
