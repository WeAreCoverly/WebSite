// @ts-check
import { defineConfig } from 'astro/config';

/**
 * Coverly public website.
 *
 * Static output only: the site is published to GitHub Pages, which serves plain files and
 * offers no server-side redirects, rewrites or headers. Every decision below follows from that.
 *
 * See docs/11-deployment.md for the deployment contract and docs/10-tech-stack.md for the
 * reasoning behind the stack.
 */
export default defineConfig({
	// Absolute base for canonical URLs, hreflang alternates, the sitemap and JSON-LD.
	site: 'https://www.wearecoverly.com',

	// GitHub Pages resolves /path/ to /path/index.html. Directory format plus an always-on
	// trailing slash keeps every internal link, canonical and alternate byte-identical to the
	// URL the server actually answers on, so no redirect is ever needed (there is none available).
	trailingSlash: 'always',
	build: { format: 'directory' },

	compressHTML: true,

	// No client-side router and no prefetching: the site ships zero JavaScript (docs/06-accessibility.md).
	prefetch: false,

	devToolbar: { enabled: false },
});
