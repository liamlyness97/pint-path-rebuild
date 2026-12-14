<script lang="ts">
	import Field from '#lib/components/forms/Field.svelte';
	import { enhance } from '$app/forms';
	import { resolve } from '$app/paths';
	import type { PageProps } from './$types';

	let { form }: PageProps = $props();
</script>

<div class="flex h-dvh w-full">
	<div class="h-full w-full">
		<img class="h-full w-full object-cover" src="/hero2.jpg" alt="PintPath" />
	</div>
	<div class="flex h-full w-1/2 shrink-0 flex-col items-center justify-center gap-2">
		<div class="flex w-1/2 flex-col gap-5 rounded-xl bg-ppBlue p-12">
			<h1 class="text-4xl font-bold text-white">Sign Up</h1>
			{#if form?.message}
				<p role="alert">{form.message}</p>
			{/if}
			<form method="POST" class="flex flex-col gap-2" use:enhance>
				<Field
					label="Name"
					name="name"
					autocomplete="name"
					value={form?.values?.name ?? ''}
					errors={form?.errors?.name}
					placeholder="Enter your name"
					type="text"
				/>
				<Field
					label="Username"
					name="username"
					autocomplete="username"
					value={form?.values?.username ?? ''}
					errors={form?.errors?.username}
					placeholder="Enter a username"
					type="text"
				/>
				<Field
					label="Email Address"
					name="email"
					autocomplete="email"
					value={form?.values?.email ?? ''}
					errors={form?.errors?.email}
					placeholder="Enter your email address"
					type="email"
				/>
				<Field
					label="Password"
					name="password"
					errors={form?.errors?.password}
					placeholder="Enter a password"
					type="password"
				/>
				<Field
					label="Confirm Paassword"
					name="confirm-password"
					errors={form?.errors?.confirmPassword}
					placeholder="Confirm your password"
					type="password"
				/>
				<button
					class="mt-3 cursor-pointer rounded-xl bg-white py-2 font-semibold text-ppBlue duration-200 hover:opacity-80"
				>
					Sign Up
				</button>
			</form>
			<a
				class="text-sm font-medium text-white duration-200 hover:opacity-50"
				href={resolve('/login')}
				title="Sign Up"
			>
				Already have an account? Login here
			</a>
		</div>
	</div>
</div>
