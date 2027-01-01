<script lang="ts">
	import { page } from '$app/state';

	type StructuredData = Record<string, unknown> | Record<string, unknown>[];
	type StructuredDataInput = StructuredData | ((origin: string) => StructuredData);

	let {
		title,
		description,
		path = page.url.pathname,
		type = 'website',
		image = '/og.png',
		imageAlt = 'ResourXe — a curated directory of developer tools, AI agents, and design resources',
		noindex = false,
		author = 'Jan Leander Matutes',
		structuredData
	}: {
		title: string;
		description: string;
		path?: string;
		type?: 'website' | 'article' | 'profile';
		image?: string;
		imageAlt?: string;
		noindex?: boolean;
		author?: string;
		structuredData?: StructuredDataInput;
	} = $props();

	// Static builds prerender with a placeholder origin unless `paths.origin` is set.
	const origin = $derived(
		page.url.origin === 'http://sveltekit-prerender' ? '' : page.url.origin
	);
	const canonical = $derived(`${origin}${path}`);
	const imageUrl = $derived(/^https?:\/\//.test(image) ? image : `${origin}${image}`);
	const resolvedData = $derived(
		typeof structuredData === 'function' ? structuredData(origin) : structuredData
	);
	const jsonLd = $derived(
		resolvedData ? JSON.stringify(resolvedData).replace(/</g, '\\u003c') : null
	);
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="description" content={description} />
	<meta name="author" content={author} />
	<link rel="canonical" href={canonical} />
	<meta name="robots" content={noindex ? 'noindex, nofollow' : 'index, follow'} />

	<meta property="og:type" content={type} />
	<meta property="og:site_name" content="ResourXe" />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={description} />
	<meta property="og:url" content={canonical} />
	<meta property="og:image" content={imageUrl} />
	<meta property="og:image:type" content="image/png" />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta property="og:image:alt" content={imageAlt} />
	<meta property="og:locale" content="en_US" />

	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={title} />
	<meta name="twitter:description" content={description} />
	<meta name="twitter:image" content={imageUrl} />
	<meta name="twitter:image:alt" content={imageAlt} />

	{#if jsonLd}
		{@html `<script type="application/ld+json">${jsonLd}</script>`}
	{/if}
</svelte:head>
