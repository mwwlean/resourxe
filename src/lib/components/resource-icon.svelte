<script lang="ts">
	import { onMount } from 'svelte';
	import { cn } from '#lib/utils.ts';

	let {
		url,
		name,
		class: className,
		imageClass = 'size-5 object-contain opacity-80 grayscale transition dark:invert group-hover:opacity-100 group-hover:grayscale-0 group-hover:invert-0 group-focus-visible:opacity-100 group-focus-visible:grayscale-0 group-focus-visible:invert-0'
	}: { url: string; name: string; class?: string; imageClass?: string } = $props();

	let attempt = $state(0);
	let loaded = $state(false);
	let image = $state<HTMLImageElement | null>(null);

	const domain = $derived.by(() => {
		try {
			return new URL(url).hostname;
		} catch {
			return '';
		}
	});

	const sources = $derived(
		domain
			? [
					`https://www.google.com/s2/favicons?domain=${domain}&sz=64`,
					`https://icons.duckduckgo.com/ip3/${domain}.ico`
				]
			: []
	);

	const initial = $derived((name.trim().charAt(0) || '?').toUpperCase());

	onMount(() => {
		if (image?.complete && image.naturalWidth > 0) loaded = true;
	});

	function retry() {
		loaded = false;
		attempt += 1;
	}
</script>

<span
	class={cn(
		'relative flex shrink-0 items-center justify-center overflow-hidden rounded-lg border border-border bg-muted',
		className
	)}
>
	{#if sources[attempt]}
		{#if !loaded}
			<span aria-hidden="true" class="absolute inset-0 animate-pulse bg-muted"></span>
		{/if}
		<img
			bind:this={image}
			src={sources[attempt]}
			alt=""
			loading="lazy"
			referrerpolicy="no-referrer"
			class={cn('relative', imageClass)}
			onload={() => (loaded = true)}
			onerror={retry}
		/>
	{:else}
		<span class="text-[10px] font-bold text-muted-foreground">{initial}</span>
	{/if}
</span>
