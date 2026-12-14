<script lang="ts">
	import type { HTMLInputAttributes } from 'svelte/elements';

	type Props = HTMLInputAttributes & {
		label: string;
		name: string;
		errors?: string[];
	};

	let { label, name, errors, ...rest }: Props = $props();
</script>

<div class="grid">
	<label for={name}><span class="font-semibold text-white">{label}</span></label>
	<input
		id={name}
		{name}
		aria-invalid={errors ? 'true' : undefined}
		aria-describedby={errors ? `${name}-error` : undefined}
		{...rest}
		class="mt-2 w-full rounded-lg bg-neutral-100 px-3 py-2 placeholder:text-sm aria-invalid:border-red-600"
	/>
	{#if errors}
		<p id="{name}-error" class="text-red-600">{errors[0]}</p>
	{/if}
</div>
