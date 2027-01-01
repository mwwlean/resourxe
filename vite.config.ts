import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vite';
import { resolveSiteOrigin } from './src/lib/site-origin.ts';

declare const process: { env: Record<string, string | undefined> };

export default defineConfig({
	plugins: [
		tailwindcss(),
		sveltekit({
			adapter: adapter(),
			// Deployment platforms expose their URL at build time; setting `paths.origin`
			// makes prerendered canonical/OG tags, the sitemap, and robots.txt absolute.
			paths: { origin: resolveSiteOrigin(process.env) }
		})
	]
});
