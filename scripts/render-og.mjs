/**
 * Renders the Open Graph preview images, one per language, into public/.
 *
 * Why a render step and not an SVG: LinkedIn, WhatsApp, Slack and Facebook do not display SVG
 * previews. The image has to be a raster file, 1200x630, and it has to exist as a static asset.
 *
 * Same approach the application already uses for its Entra sign-in branding
 * (WebApp/infra/branding/README.md): headless Chrome screenshots a bare HTML page sized exactly to
 * the target pixels. Inter is loaded from the woff2 this site already self hosts, so the render
 * needs no network access.
 *
 * Usage:  npm run og
 * Chrome: taken from CHROME_PATH, or the usual install locations.
 */
import { execFileSync } from 'node:child_process';
import { mkdtempSync, writeFileSync, rmSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const ROOT = resolve(import.meta.dirname, '..');
const PUBLIC = join(ROOT, 'public');

const CHROME_CANDIDATES = [
	process.env.CHROME_PATH,
	'C:/Program Files/Google/Chrome/Application/chrome.exe',
	'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
	'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
	'/usr/bin/google-chrome',
	'/usr/bin/chromium',
	'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
].filter(Boolean);

const chrome = CHROME_CANDIDATES.find((p) => existsSync(p));
if (!chrome) {
	console.error('No Chrome or Edge found. Set CHROME_PATH and run again.');
	process.exit(1);
}

/** One headline per language, matching the h1 of each home page. */
const CARDS = [
	{ file: 'og-image.png', lang: 'it', headline: 'Le tue assicurazioni, finalmente comprensibili' },
	{ file: 'og-image-de.png', lang: 'de', headline: 'Ihre Versicherungen, endlich verständlich' },
	{ file: 'og-image-fr.png', lang: 'fr', headline: 'Vos assurances, enfin compréhensibles' },
	{ file: 'og-image-en.png', lang: 'en', headline: 'Your insurance, finally understandable' },
];

const fontUrl = pathToFileURL(join(PUBLIC, 'fonts', 'inter-latin.woff2')).href;
const fontExtUrl = pathToFileURL(join(PUBLIC, 'fonts', 'inter-latin-ext.woff2')).href;

const page = (headline) => `<!doctype html>
<html><head><meta charset="utf-8"><style>
  @font-face { font-family: Inter; src: url('${fontUrl}') format('woff2'); font-weight: 400 800; }
  @font-face { font-family: Inter; src: url('${fontExtUrl}') format('woff2'); font-weight: 400 800; }
  * { margin: 0; box-sizing: border-box; }
  html, body { width: 1200px; height: 630px; }
  body {
    display: flex; flex-direction: column; justify-content: space-between;
    padding: 72px 80px;
    background:
      radial-gradient(900px 520px at 88% -10%, rgba(0,180,216,.30), transparent 62%),
      linear-gradient(160deg, #1E3A5F 0%, #16283F 60%, #0F2440 100%);
    color: #fff;
    font-family: Inter, 'Segoe UI', Arial, sans-serif;
    -webkit-font-smoothing: antialiased;
  }
  .brand { display: flex; align-items: center; gap: 20px; }
  .brand svg { height: 64px; }
  .brand span { font-size: 52px; font-weight: 600; letter-spacing: -1.5px; }
  h1 { font-size: 68px; line-height: 1.1; font-weight: 700; letter-spacing: -2px; max-width: 20ch; }
  .foot { display: flex; align-items: center; justify-content: space-between; }
  .rule { width: 120px; height: 6px; border-radius: 3px; background: #00B4D8; margin-bottom: 28px; }
  .url { font-size: 26px; font-weight: 600; color: #C6D4E6; letter-spacing: .5px; }
  .claim { font-size: 24px; color: #C6D4E6; }
</style></head>
<body>
  <div class="brand">
    <svg viewBox="15 0 105 100" xmlns="http://www.w3.org/2000/svg">
      <g transform="translate(10,5)">
        <path d="M50 5 L85 18 L85 48 C85 70 68 85 50 90 C32 85 15 70 15 48 L15 18 Z" fill="#fff"/>
        <path d="M38 47 L46 55 L62 38" fill="none" stroke="#1E3A5F" stroke-width="6"
              stroke-linecap="round" stroke-linejoin="round"/>
      </g>
    </svg>
    <span>Coverly</span>
  </div>
  <div>
    <div class="rule"></div>
    <h1>${headline}</h1>
  </div>
  <div class="foot">
    <span class="url">wearecoverly.com</span>
    <span class="claim">Swiss InsurTech</span>
  </div>
</body></html>`;

const work = mkdtempSync(join(tmpdir(), 'coverly-og-'));

try {
	for (const card of CARDS) {
		const html = join(work, `${card.lang}.html`);
		writeFileSync(html, page(card.headline), 'utf8');

		execFileSync(
			chrome,
			[
				'--headless=new',
				'--disable-gpu',
				'--hide-scrollbars',
				'--force-device-scale-factor=1',
				'--virtual-time-budget=4000',
				'--window-size=1200,630',
				`--screenshot=${join(PUBLIC, card.file)}`,
				pathToFileURL(html).href,
			],
			{ stdio: 'ignore' },
		);

		console.log(`rendered public/${card.file}`);
	}
} finally {
	rmSync(work, { recursive: true, force: true });
}
