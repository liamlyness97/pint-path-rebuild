import { z } from 'zod';

export const pubSchema = z
    .object({
        name: z.string().trim().min(1, 'Pub name required'),
        address: z.string().trim().min(1, 'Address is required'), 
        city: z.string().trim().min(1, 'City required'), 
        postcode: z.string().trim().min(1, 'Postcode required'), 
        country: z.string().trim().min(1, 'Country required'), 
        lat: z.string().trim().min(1, 'Latitude required'), 
        long: z.string().trim().min(1, 'Longitude required'), 
        mapboxId: z.string().trim().min(1, 'Mapbox ID required'), 
    });

    export type Pub = z.infer<typeof pubSchema>;