/**
 * Turn a host or URL from a hosting provider's build environment into a clean origin.
 * Returns undefined for anything that is not a valid http(s) URL, so callers can fall
 * back instead of baking in a bogus canonical URL.
 */
export function originFrom(value: string | undefined): string | undefined {
	const trimmed = value?.trim();
	if (!trimmed) return undefined;
	const candidate = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
	try {
		return new URL(candidate).origin;
	} catch {
		return undefined;
	}
}

/**
 * Resolve the site origin from environment variables. An explicit override always wins;
 * otherwise we read the URL the deployment platform exposes during the build.
 */
export function resolveSiteOrigin(
	env: Record<string, string | undefined>
): string | undefined {
	return (
		originFrom(env.PUBLIC_SITE_URL) ??
		originFrom(env.SITE_URL) ??
		originFrom(env.CANONICAL_ORIGIN) ??
		originFrom(env.VERCEL_PROJECT_PRODUCTION_URL) ??
		originFrom(env.VERCEL_URL) ??
		originFrom(env.URL) ??
		originFrom(env.DEPLOY_PRIME_URL) ??
		originFrom(env.CF_PAGES_URL) ??
		originFrom(env.RENDER_EXTERNAL_URL) ??
		originFrom(env.RAILWAY_PUBLIC_DOMAIN) ??
		originFrom(env.FLY_APP_NAME ? `${env.FLY_APP_NAME}.fly.dev` : undefined) ??
		originFrom(env.HEROKU_APP_NAME ? `${env.HEROKU_APP_NAME}.herokuapp.com` : undefined)
	);
}
