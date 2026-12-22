import { db } from "#lib/server/db/index.ts";
import { error } from "@sveltejs/kit";

import type { PageServerLoad } from "./$types";

export const load: PageServerLoad = async ({ params }) => {
    const path = await db.query.pintPath.findFirst({
        where: (p, { eq }) => eq(p.id, params.pathId),
        with: {
            startingPub: true,
            stops: {
                orderBy: (s, { asc }) => [asc(s.position)],
                with: { pub: true },
            },
        },
    });

    if (!path) error(404, 'Pint path not found');

    console.log(path)

    return { path };
};