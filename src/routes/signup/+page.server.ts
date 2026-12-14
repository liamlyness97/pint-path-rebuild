import { signUpSchema } from '#lib/schemas/auth.ts';
import { fail, redirect } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';
import { z } from 'zod';
import { auth } from '#lib/auth/auth.ts';
import { APIError } from 'better-auth';
import { resolve } from '$app/paths';

export const load: PageServerLoad = ({ locals }) => {
    if (locals.session) {
        redirect(303, resolve('/home'))
    }
}

const text = (value: FormDataEntryValue | null) => (typeof value === 'string' ? value : '');

export const actions: Actions = {
    default: async ({ request }) => {
        const formData = await request.formData()
        const values = {
            name: text(formData.get('name')),
            email: text(formData.get('email')),
            username: text(formData.get('username')),
        };
        const result = signUpSchema.safeParse({
            ...values,
            password: text(formData.get('password')),
            confirmPassword: text(formData.get('confirm-password'))
        })

        if (!result.success) {
            return fail(400, { values, errors: z.flattenError(result.error).fieldErrors });
        }

        const { name, username, email, password } = result.data;

        try {
            await auth.api.signUpEmail({ body: { name, username, email, password } });
        } catch (error) {
            if (error instanceof APIError) {
                return fail(400, { values, message: error.message })
            }
            throw error;
        }

        redirect(303, resolve('/home'))
    }
}