import { redirect } from '@sveltejs/kit';
import type { LayoutServerLoad } from './$types'
import { resolve } from '$app/paths';

export const load: LayoutServerLoad = ({ locals }) => {
    if (!locals.session) {
        redirect(303, '/login')
    }

	if (!locals.user) redirect(303, resolve('/login'));

	return { user: locals.user };
};
