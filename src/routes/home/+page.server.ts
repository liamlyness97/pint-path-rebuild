import { auth } from "#lib/auth/auth.ts";
import { redirect, type Actions } from "@sveltejs/kit";

export const actions: Actions = {
    logout: async ({ request }) => {
        await auth.api.signOut({
            headers: request.headers
        })

        redirect(303, '/login')
    }
}