import type { APIRoute } from 'astro';
import { SITE_URL, LEGAL_UPDATED } from '../data/site';
import {
	LANGUAGES,
	SLUGS,
	SITEMAP_PRIORITY,
	localizedPath,
	HTML_LANG,
	DEFAULT_LANG,
} from '../i18n/config';
import type { PageKey } from '../i18n/config';

/**
 * Sitemap, generated from the same slug map the routes come from.
 *
 * Hand written rather than pulled from @astrojs/sitemap for one reason: every URL has to carry
 * the full `xhtml:link` alternate set, including x-default. That is how a search engine learns
 * that /prezzi/ and /de/preise/ are the same page in two languages instead of two competing
 * pages, and it is the single most useful signal on a four language site (docs/08-seo.md).
 */
export const GET: APIRoute = () => {
	const abs = (path: string) => new URL(path, SITE_URL).href;
	const keys = Object.keys(SLUGS) as PageKey[];

	const urls = LANGUAGES.flatMap((lang) =>
		keys.map((key) => {
			const alternates = LANGUAGES.map(
				(l) =>
					`\t\t<xhtml:link rel="alternate" hreflang="${HTML_LANG[l]}" href="${abs(localizedPath(l, key))}" />`,
			).join('\n');

			const xDefault = `\t\t<xhtml:link rel="alternate" hreflang="x-default" href="${abs(localizedPath(DEFAULT_LANG, key))}" />`;

			return [
				'\t<url>',
				`\t\t<loc>${abs(localizedPath(lang, key))}</loc>`,
				alternates,
				xDefault,
				`\t\t<lastmod>${LEGAL_UPDATED}</lastmod>`,
				`\t\t<priority>${SITEMAP_PRIORITY[key].toFixed(1)}</priority>`,
				'\t</url>',
			].join('\n');
		}),
	);

	const xml = [
		'<?xml version="1.0" encoding="UTF-8"?>',
		'<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
		...urls,
		'</urlset>',
		'',
	].join('\n');

	return new Response(xml, {
		headers: { 'Content-Type': 'application/xml; charset=utf-8' },
	});
};
