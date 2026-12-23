export type Feature = {
    type: string;
    properties: {
        id: number;
        title: string;
        pubs?: number;
        price?: string;
        length?: string;
        iconSize: number[]
    }
    geometry: {
        type: string;
        coordinates: number[]
    }
}

type Markers = {
    type: string;
    features: Feature[]
}

export const mapMarkers: Markers = $state({
    type: 'FeatureCollection',
    features: []
})

export const markerEvents = $state<{ onClick: ((feature: Feature) => void) | null }>({
    onClick: null
})