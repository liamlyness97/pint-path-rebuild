import { MAPBOX_TOKEN } from '$app/env/public';
import type { Pub } from '#lib/schemas/pub.ts';

type Coordinates = { latitude: number; longitude: number };

export type LocationResult = {
    properties: { full_address: string; coordinates: Coordinates }
}

export type PubResult = {
    properties: {
		name: string;
		address?: string;
		mapbox_id: string;
		place_formatted?: string;
		coordinates: Coordinates;
		context?: {
			place?: { name: string };
			postcode?: { name: string };
			country?: { name: string };
		};
	};
};

const PUB_CATEGORIES =
	'bar,beach_bar,beer_bar,brewery,casino,champagne_bar,cocktail_bar,distillery,gastropub,gay_bar,hotel_bar,karaoke_bar,music_venue,nightclub,nightlife,pub,social_club,tiki_bar,whiskey_bar';

async function mapboxSearch<T>(
    url: string,
    params: Record<string, string>,
    signal: AbortSignal
): Promise<T[]> {
    const query = new URLSearchParams({ ...params, access_token: MAPBOX_TOKEN });
	const res = await fetch(`${url}?${query}`, { signal });
	if (!res.ok) throw new Error(`Mapbox request failed: ${res.status}`);
	const body = (await res.json()) as { features: T[] };
	return body.features;
}

export function searchLocations(term: string, signal: AbortSignal) {
	return mapboxSearch<LocationResult>(
		'https://api.mapbox.com/search/geocode/v6/forward',
		{ q: term, proximity: 'ip', types: 'region,district,place,neighborhood,locality' },
		signal
	);
}

export function searchPubs(term: string, signal: AbortSignal) {
	return mapboxSearch<PubResult>(
		'https://api.mapbox.com/search/searchbox/v1/forward',
		{ q: term, poi_category: PUB_CATEGORIES },
		signal
	);
}

export function toPub({ properties }: PubResult): Pub {
	return {
		name: properties.name,
		address: properties.address ?? properties.place_formatted ?? '',
		city: properties.context?.place?.name ?? '',
		postcode: properties.context?.postcode?.name ?? '',
		country: properties.context?.country?.name ?? '',
		lat: String(properties.coordinates.latitude),
		long: String(properties.coordinates.longitude),
		mapboxId: properties.mapbox_id
	};
}
