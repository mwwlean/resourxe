import type { RequestHandler } from './$types';
import { resolveSiteOrigin } from '#lib/site-origin.ts';

declare const process: { env: Record<string, string | undefined> };

export const prerender = true;

const pages = [
	{ path: '/', changefreq: 'weekly', priority: '1.0' },
	{ path: '/tools', changefreq: 'weekly', priority: '0.9' },
	{ path: '/tools/credits', changefreq: 'monthly', priority: '0.4' }
];

export const GET: RequestHandler = ({ url }) => {
	const origin =
		url.origin === 'http://sveltekit-prerender'
			? (resolveSiteOrigin(process.env) ?? '')
			: url.origin;
	const lastmod = new Date().toISOString().slice(0, 10);

	const urls = pages
		.map(
			(page) => `	<url>
		<loc>${origin}${page.path}</loc>
		<lastmod>${lastmod}</lastmod>
		<changefreq>${page.changefreq}</changefreq>
		<priority>${page.priority}</priority>
	</url>`
		)
		.join('\n');

	const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>`;

	return new Response(body, {
		headers: { 'Content-Type': 'application/xml; charset=utf-8' }
	});
};
