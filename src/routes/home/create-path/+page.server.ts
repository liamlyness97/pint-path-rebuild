import { db } from '#lib/server/db/index.ts';
import { pathStop, pintPath } from '#lib/server/db/schema/pintPath.ts';
import { pub } from '#lib/server/db/schema/pub.ts';
import { pathSchema } from '#lib/schemas/path.ts';
import { resolve } from '$app/paths';
import { error, fail, redirect, type Actions } from '@sveltejs/kit';
import { eq } from 'drizzle-orm';
import { z } from 'zod';

function parseJson(value: string): unknown {
    try {
        return JSON.parse(value);
    } catch {
        return [];
    }
}

const text = (value: FormDataEntryValue | null) => (typeof value === 'string' ? value : '');

export const actions: Actions = {
    createPath: async ({ request, locals }) => {
        if (!locals.user) error(401, 'Not signed in');
        const userId = locals.user.id;

        const formData = await request.formData();
        const values = {
            title: text(formData.get('title')),
            description: text(formData.get('description'))
        };

        const result = pathSchema.safeParse({
            ...values,
            location: text(formData.get('location')),
            locLat: text(formData.get('locLat')),
            locLong: text(formData.get('locLong')),
            pubs: parseJson(text(formData.get('pubs')))
        });

        if (!result.success) {
            return fail(400, { values, errors: z.flattenError(result.error).fieldErrors });
        }

        const { pubs, description, ...pathData } = result.data;

        await db.transaction(async (tx) => {
            // Find each pub by its Mapbox id, creating any that aren't stored yet
            const pubIds: string[] = [];
            for (const pubData of pubs) {
                const [existing] = await tx
                    .select({ id: pub.id })
                    .from(pub)
                    .where(eq(pub.mapboxId, pubData.mapboxId));

                if (existing) {
                    pubIds.push(existing.id);
                    continue;
                }

                const [created] = await tx.insert(pub).values(pubData).returning({ id: pub.id });
                pubIds.push(created.id);
            }

            const [newPath] = await tx
                .insert(pintPath)
                .values({
                    ...pathData,
                    description: description || null,
                    startingPub: pubIds[0],
                    userId
                })
                .returning({ id: pintPath.id });

            await tx.insert(pathStop).values(
                pubIds.map((pubId, index) => ({
                    pathId: newPath.id,
                    pubId,
                    position: index + 1
                }))
            );
        });

        redirect(303, resolve('/home'));
    }
};
