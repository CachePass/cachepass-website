/**
 * Renders the Open Graph image (static/og-image.png, 1200×630) from an HTML/SVG template
 * with headless Chromium. Fonts are loaded from node_modules, so no network access is needed.
 *
 * Usage: bun run og:generate
 */
import { chromium } from 'playwright';
import { readFile } from 'node:fs/promises';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const output = path.join(root, 'static', 'og-image.png');

async function fontDataUrl(pkg: string, file: string) {
	const data = await readFile(
		path.join(root, 'node_modules', '@fontsource-variable', pkg, 'files', file)
	);
	return `data:font/woff2;base64,${data.toString('base64')}`;
}

const sans = await fontDataUrl('geist', 'geist-latin-wght-normal.woff2');
const mono = await fontDataUrl('geist-mono', 'geist-mono-latin-wght-normal.woff2');

const mark = `
<svg viewBox="0 0 32 32" width="72" height="72" fill="none" xmlns="http://www.w3.org/2000/svg">
	<rect width="32" height="32" rx="8" fill="#121a18"/>
	<rect x="5" y="5" width="10" height="10" rx="2.5" fill="#3b4c47"/>
	<rect x="17" y="5" width="10" height="10" rx="2.5" fill="#3b4c47"/>
	<rect x="5" y="17" width="10" height="10" rx="2.5" fill="#3b4c47"/>
	<rect x="17" y="17" width="10" height="10" rx="2.5" fill="#6ad5b2"/>
	<circle cx="22" cy="21" r="1.9" fill="#121a18"/>
	<path d="M21 21.5h2l.45 3.2h-2.9z" fill="#121a18"/>
</svg>`;

const html = `<!doctype html>
<html>
<head>
<style>
	@font-face { font-family: 'Geist'; src: url(${sans}) format('woff2'); font-weight: 100 900; }
	@font-face { font-family: 'Geist Mono'; src: url(${mono}) format('woff2'); font-weight: 100 900; }
	* { box-sizing: border-box; margin: 0; }
	body {
		width: 1200px; height: 630px; overflow: hidden;
		background: #0f1514; color: #eef3f1; font-family: 'Geist', sans-serif;
		position: relative;
	}
	.grid {
		position: absolute; inset: 0;
		background-image:
			linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px),
			linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px);
		background-size: 44px 44px;
		mask-image: radial-gradient(ellipse 80% 70% at 85% 0%, black 15%, transparent 70%);
	}
	.glow {
		position: absolute; width: 700px; height: 420px; right: -160px; top: -200px;
		background: rgba(106, 213, 178, 0.13); filter: blur(90px); border-radius: 50%;
	}
	.content { position: absolute; inset: 72px 80px; display: flex; flex-direction: column; }
	.brand { display: flex; align-items: center; gap: 20px; font-size: 34px; font-weight: 600; letter-spacing: -0.02em; }
	h1 { margin-top: 64px; font-size: 68px; line-height: 1.05; font-weight: 600; letter-spacing: -0.035em; max-width: 900px; }
	p { margin-top: 26px; font-size: 26px; color: #a9b6b2; max-width: 860px; line-height: 1.4; }
	.pipeline { margin-top: auto; display: flex; gap: 12px; align-items: center; font-family: 'Geist Mono', monospace; font-size: 19px; color: #a9b6b2; }
	.pill { border: 1px solid rgba(255,255,255,0.12); border-radius: 8px; padding: 7px 12px; background: rgba(255,255,255,0.03); }
	.arrow { color: #6ad5b2; }
</style>
</head>
<body>
	<div class="grid"></div>
	<div class="glow"></div>
	<div class="content">
		<div class="brand">${mark}<span>CachePass</span></div>
		<h1>Your passwords, encrypted before they leave your browser.</h1>
		<p>Open-source, self-hosted, zero-knowledge password manager.</p>
		<div class="pipeline">
			<span class="pill">master password</span><span class="arrow">→</span>
			<span class="pill">Argon2id</span><span class="arrow">→</span>
			<span class="pill">HKDF-SHA-256</span><span class="arrow">→</span>
			<span class="pill">XChaCha20-Poly1305</span>
		</div>
	</div>
</body>
</html>`;

const browser = await chromium.launch();
try {
	const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
	await page.setContent(html, { waitUntil: 'load' });
	await page.evaluate(() => document.fonts.ready);
	await page.screenshot({ path: output, type: 'png' });
	console.log(`Wrote ${path.relative(root, output)}`);
} finally {
	await browser.close();
}
