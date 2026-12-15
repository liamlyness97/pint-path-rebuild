<script lang="ts">
	import Field from '#lib/components/forms/Field.svelte';
	import { MapSettings } from '#lib/components/map/MapSettings.svelte.ts';
	import { enhance } from '$app/forms';
	import type { PageProps } from './$types';

	type GeocodeFeature = {
		properties: {
			full_address: string;
			coordinates: { latitude: number; longitude: number };
		};
	};

	let { form }: PageProps = $props();

	let locTerm = $state('');
	let locRes = $state<GeocodeFeature[]>([]);
	let location = $state<string | null>(null);
	let locLat = $state<number | null>(null);
	let locLong = $state<number | null>(null);

	let timer: ReturnType<typeof setTimeout>;

	// Wait for a pause in typing before searching
	function onLocationInput() {
		clearTimeout(timer);
		if (locTerm.trim() === '') {
			locRes = [];
			return;
		}
		timer = setTimeout(locationSearch, 300);
	}

	async function locationSearch() {
		const params = new URLSearchParams({
			q: locTerm,
			proximity: 'ip',
			types: 'region,district,place,neighborhood,locality',
			access_token:
				'REMOVED_USE_MAPBOX_TOKEN_ENV'
		});
		const req = await fetch(`https://api.mapbox.com/search/geocode/v6/forward?${params}`);
		const res = (await req.json()) as { features: GeocodeFeature[] };
		locRes = res.features;
	}

	function selectLocation(loc: string, lat: number, long: number) {
		location = loc;
		locLat = lat;
		locLong = long;
		locRes = [];
		MapSettings.center = [long, lat];
		MapSettings.zoom = 14;
	}
</script>

<div class="pointer-events-auto absolute top-0 left-0 z-50 flex h-full w-1/4 p-4">
	<div class="relative flex h-full w-full flex-col gap-4 rounded-2xl bg-white p-8">
		<div>
			<p class="text-2xl font-bold text-ppBlue">Create a PintPath</p>
		</div>
		<form method="POST" class="relative z-50 mt-4 flex flex-col gap-2 bg-ppBlue p-4" use:enhance>
			<Field
				label="Title"
				name="title"
				value={form?.values?.title ?? ''}
				errors={form?.errors?.title}
				placeholder="Enter a title for your path"
				type="text"
			/>
			<Field
				label="Description"
				name="description"
				value={form?.values?.description ?? ''}
				errors={form?.errors?.description}
				placeholder="Enter a description"
				type="text"
			/>
			<div class="grid">
				<label for="location"><span class="font-semibold text-white">Location</span></label>
				{#if location === null}
					<input
						id="location"
						placeholder="Set a location for your path"
						autocomplete="off"
						class="mt-2 w-full rounded-lg bg-neutral-100 px-3 py-2 placeholder:text-sm"
						bind:value={locTerm}
						oninput={onLocationInput}
					/>
					{#if locRes.length > 0}
						<div
							class="absolute top-full left-0 z-30 flex w-full flex-col rounded-lg bg-white shadow"
						>
							{#each locRes as res (res.properties.full_address)}
								<button
									type="button"
									class="rounded-lg p-2 text-left duration-200 hover:bg-indigo-100"
									onclick={() =>
										selectLocation(
											res.properties.full_address,
											res.properties.coordinates.latitude,
											res.properties.coordinates.longitude
										)}
								>
									{res.properties.full_address}
								</button>
							{/each}
						</div>
					{/if}
				{:else}
					<p class="rounded-xl py-2 font-medium text-white">{location}</p>
				{/if}
			</div>
			<input type="hidden" name="location" value={location} />
			<input type="hidden" name="locLat" bind:value={locLat} />
			<input type="hidden" name="locLong" bind:value={locLong} />
			<!-- Pubs Section Fields -->
		</form>
	</div>
</div>
