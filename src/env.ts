import { defineEnvVars } from '@sveltejs/kit/env';

export const variables = defineEnvVars({
	DATABASE_URL: { description: 'The database connection string.' },
	BETTER_AUTH_SECRET: { description: 'Secret used by better auth' },
	MAPBOX_TOKEN: {public: true, description: 'Mapbox search token' }
});
