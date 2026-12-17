import { auth } from "#lib/auth/auth.ts";
import { redirect, type Actions } from "@sveltejs/kit";
import type { PageServerLoad } from "./$types";
import { db } from "#lib/server/db/index.ts";
import { pintPath } from "#lib/server/db/schema/index.ts";

export const load: PageServerLoad = async ({ locals }) => {
    const explorePaths = await db.select().from(pintPath).limit(5);

    return {
        explorePaths
    }
}

export const actions: Actions = {
    logout: async ({ request }) => {
        await auth.api.signOut({
            headers: request.headers
        })

        redirect(303, '/login')
    }
}