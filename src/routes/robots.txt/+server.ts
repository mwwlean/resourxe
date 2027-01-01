import type { RequestHandler } from './$types';
import { resolveSiteOrigin } from '#lib/site-origin.ts';

declare const process: { env: Record<string, string | undefined> };

export const prerender = true;

export const GET: RequestHandler = ({ url }) => {
	const origin =
		url.origin === 'http://sveltekit-prerender'
			? (resolveSiteOrigin(process.env) ?? '')
			: url.origin;

	const lines = [
		'User-agent: *',
		'Allow: /',
		'',
		...(origin ? [`Sitemap: ${origin}/sitemap.xml`, ''] : [])
	];

	return new Response(lines.join('\n'), {
		headers: { 'Content-Type': 'text/plain; charset=utf-8' }
	});
};
