import type { APIRoute } from 'astro';
import { SITE_URL } from '../data/site';

/**
 * robots.txt.
 *
 * Everything is allowed, including the crawlers of the generative engines. That is a decision,
 * not an oversight: this site exists to be quoted. A person who asks an assistant "what is
 * Coverly" or "who can see my documents in Coverly" should get our answer, taken from our own
 * pages, rather than a guess (docs/08-seo.md).
 *
 * The named agents are listed explicitly so the intent survives a future default-deny fashion,
 * and so anyone reading this file can see the choice was made on purpose.
 */
const AI_AGENTS = [
	'GPTBot', // OpenAI, training and browsing
	'OAI-SearchBot', // OpenAI, search
	'ChatGPT-User', // OpenAI, user initiated fetch
	'ClaudeBot', // Anthropic
	'Claude-User',
	'anthropic-ai',
	'PerplexityBot',
	'Perplexity-User',
	'Google-Extended', // Google, Gemini grounding
	'Applebot-Extended',
	'Bingbot',
	'meta-externalagent',
	'CCBot', // Common Crawl
	'Amazonbot',
	'cohere-ai',
	'YouBot',
	'Diffbot',
];

export const GET: APIRoute = () => {
	const body = [
		'# Coverly, www.wearecoverly.com',
		'# Everything on this site is public and may be indexed and quoted.',
		'',
		'User-agent: *',
		'Allow: /',
		'',
		'# Generative engines, allowed explicitly.',
		...AI_AGENTS.flatMap((agent) => [`User-agent: ${agent}`, 'Allow: /', '']),
		`Sitemap: ${new URL('/sitemap.xml', SITE_URL).href}`,
		'',
		'# Plain text summary of the site for language models: /llms.txt',
		'',
	].join('\n');

	return new Response(body, {
		headers: { 'Content-Type': 'text/plain; charset=utf-8' },
	});
};
