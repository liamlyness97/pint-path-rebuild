import { auth } from "#lib/auth/auth.ts";
import { loginSchema } from "#lib/schemas/auth.ts";
import { resolve } from "$app/paths";
import { fail, redirect, type Actions } from "@sveltejs/kit";
import { APIError } from "better-auth";
import { z } from 'zod';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = ({ locals }) => {
    if (locals.session) {
        redirect(303, resolve('/home'))
    }
}

const text = (value: FormDataEntryValue | null) => (typeof value === 'string' ? value : '');

export const actions: Actions = {
    default: async ({ request }) => {
        const formData = await request.formData();
        const values = {
            email: text(formData.get('email'))
        }
        const result = loginSchema.safeParse({
            ...values,
            password: text(formData.get('password'))
        })

        if (!result.success) {
            return fail(400, { values, errors: z.flattenError(result.error).fieldErrors });
        }

        const { email, password } = result.data;

        try {
            await auth.api.signInEmail({ body: { email, password } })
        } catch (error) {
            if (error instanceof APIError) {
                return fail(400, { values, message: error.message })
            }
            throw error;
        }

        redirect(303, resolve('/home'))
    }
}