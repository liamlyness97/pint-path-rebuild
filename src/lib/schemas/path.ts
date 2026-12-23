import { z } from 'zod';
import { pubSchema } from './pub.ts';

export const pathSchema = z.object({
    title: z.string().trim().min(1, 'Title required'),
    description: z.string().trim().optional(),
    location: z.string().trim().min(1, 'Location required'),
    locLat: z.string().trim().min(1, 'Location required'),
    locLong: z.string().trim().min(1, 'Location required'),
    pubs: z
        .array(pubSchema)
        .min(1, 'Add at least one pub')
        .refine((pubs) => new Set(pubs.map((p) => p.mapboxId)).size === pubs.length, {
            message: 'A pub can only appear once in a path'
        })
});

export type PintPath = z.infer<typeof pathSchema>;
