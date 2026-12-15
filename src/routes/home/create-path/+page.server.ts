import { db } from "#lib/server/db/index.ts";
import { pintPath } from "#lib/server/db/schema/pintPath.ts";
import { pub } from "#lib/server/db/schema/pub.ts";
import { error, type Actions } from "@sveltejs/kit";
import { eq } from "drizzle-orm";

function parseJson(value: string): unknown {
    try {
        return JSON.parse(value);
    } catch {
        return []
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
        }

        const pubs = parseJson(formData.get('pubs'));

        // Check if pubs are in db and create them is not
        for (const pubData of pubs) {
            const check = await db.select({
                mapboxId: pub.mapboxId
            }).from(pub).where(eq(pub.mapboxId, pubs.mapboxId));

            if (check.length == 0) {
                await db.insert(pub).values({
                    name: pub.name,
                    address: pub.address,
                    city: pub.city,
                    postcode: pub.postcode,
                    country: pub.country,
                    lat: pub.lat,
                    long: pub.long,
                    mapboxId: pub.mapboxId
                })
            }
        }

        const newPath = await db.insert(pintPath).values({
            title: values.title
        })
    }
}