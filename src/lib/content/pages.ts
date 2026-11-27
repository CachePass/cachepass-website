// Single source of truth for the site's pages: used by navigation, the sitemap and the e2e
// tests. Keep this file free of runtime imports so Playwright can load it directly.
import type { PageRouteId } from '$app/types';

export interface SitePage {
	path: PageRouteId;
	/** Label in navigation menus. */
	label: string;
	/** `<title>` (the site name is appended on sub-pages). */
	title: string;
	/** Visible page heading. */
	heading: string;
	description: string;
}

export const pages = {
	home: {
		path: '/',
		label: 'Home',
		title: 'CachePass · Open-source, self-hosted, zero-knowledge password manager',
		heading: 'Your passwords, encrypted before they leave your browser.',
		description:
			'CachePass is an open-source, self-hosted password manager. Your vault is encrypted in the browser with Argon2id and XChaCha20-Poly1305; the server only ever stores ciphertext.'
	},
	features: {
		path: '/features',
		label: 'Features',
		title: 'Features',
		heading: 'Everything a vault needs, nothing it doesn’t.',
		description:
			'Logins, secure notes, cards, identities and SSH keys; folders, favorites, trash, local search, a password generator, TOTP codes, auto-lock and session control.'
	},
	security: {
		path: '/security',
		label: 'Security',
		title: 'Security model',
		heading: 'The security model, including its limits.',
		description:
			'How CachePass protects your vault: client-side Argon2id, HKDF-SHA-256 and XChaCha20-Poly1305 in a Rust/WebAssembly engine, what the server can see, and the risks it does not cover.'
	},
	selfHosting: {
		path: '/self-hosting',
		label: 'Self-hosting',
		title: 'Self-hosting',
		heading: 'Run CachePass on infrastructure you control.',
		description:
			'Deploy CachePass with Docker Compose on a Linux VPS: Caddy with automatic TLS, the static web app and the Rust API on one origin, PostgreSQL on an internal network.'
	},
	docs: {
		path: '/docs',
		label: 'Docs',
		title: 'Documentation',
		heading: 'Documentation',
		description:
			'A map of the CachePass documentation: architecture, cryptography specification, threat model, security policy, deployment and API reference, and where each lives.'
	},
	about: {
		path: '/about',
		label: 'About',
		title: 'About',
		heading: 'A password manager you can read, run and question.',
		description:
			'Why CachePass exists, the principles behind it, its current pre-1.0 status and what is planned next.'
	},
	privacy: {
		path: '/privacy',
		label: 'Privacy',
		title: 'Privacy policy',
		heading: 'Privacy policy',
		description:
			'This website uses no cookies, analytics or trackers. Learn what a self-hosted CachePass instance stores and who controls it.'
	},
	license: {
		path: '/license',
		label: 'License',
		title: 'License',
		heading: 'License',
		description:
			'CachePass is intended to be released under the GNU Affero General Public License v3.0 only (AGPL-3.0-only).'
	}
} as const satisfies Record<string, SitePage>;

export type PageKey = keyof typeof pages;

export const allPages: readonly SitePage[] = Object.values(pages);

/** Primary navigation (header). */
export const primaryNav: readonly SitePage[] = [
	pages.features,
	pages.security,
	pages.selfHosting,
	pages.docs,
	pages.about
];

export interface FooterGroup {
	title: string;
	links: readonly SitePage[];
}

export const footerGroups: readonly FooterGroup[] = [
	{ title: 'Product', links: [pages.features, pages.security, pages.selfHosting] },
	{ title: 'Project', links: [pages.docs, pages.about] },
	{ title: 'Legal', links: [pages.privacy, pages.license] }
];
