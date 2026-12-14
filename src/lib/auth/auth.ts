import { betterAuth } from "better-auth"
import { BETTER_AUTH_SECRET } from "$app/env/private";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { db } from "../server/db";
import { sveltekitCookies } from "better-auth/svelte-kit";
import { getRequestEvent } from "$app/server";

export const auth = betterAuth({
    secret: BETTER_AUTH_SECRET,
    database: drizzleAdapter(db, {
        provider: 'pg'
    }),
    emailAndPassword: {
        enabled: true
    },
    user: {
        additionalFields: {
            username: {
                type: "string",
                required: true
            }
        }
    },
    plugins: [sveltekitCookies(getRequestEvent)]
})