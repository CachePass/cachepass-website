export interface TechEntry {
	layer: string;
	stack: string;
	role: string;
}

export const technology: readonly TechEntry[] = [
	{
		layer: 'Crypto engine',
		stack: 'Rust → WebAssembly',
		role: 'Argon2id, HKDF and XChaCha20-Poly1305 from the RustCrypto crates. Keys stay in WASM memory behind opaque handles.'
	},
	{
		layer: 'Web app',
		stack: 'SvelteKit · Svelte 5 · TypeScript',
		role: 'A static single-page app with no server-side rendering, so no Node process ever holds secrets.'
	},
	{
		layer: 'API',
		stack: 'Rust · Axum',
		role: 'A modular monolith: auth, sessions, devices, vault sync with optimistic revisions, audit log.'
	},
	{
		layer: 'Database',
		stack: 'PostgreSQL',
		role: 'Stores ciphertext, hashes and metadata. Reachable only on an internal Docker network.'
	},
	{
		layer: 'Edge',
		stack: 'Caddy',
		role: 'Reverse proxy with automatic TLS and HSTS. Serves the web app and the API on one origin.'
	},
	{
		layer: 'Contracts',
		stack: 'OpenAPI · Zod',
		role: 'The API document is generated from the Rust code; the web app validates responses against mirrored schemas.'
	}
];

export interface Repository {
	name: string;
	summary: string;
	stack: string;
}

export const repositories: readonly Repository[] = [
	{
		name: 'cachepass-webapp',
		summary: 'Vault UI, authentication screens and all vault cryptography (the Rust → WASM crate).',
		stack: 'SvelteKit · Rust/WASM · Bun'
	},
	{
		name: 'cachepass-backend',
		summary:
			'HTTP API, PostgreSQL schema and migrations, OpenAPI document and the Docker Compose deployment.',
		stack: 'Rust · Axum · PostgreSQL · Docker'
	},
	{
		name: 'cachepass-website',
		summary: 'This site: product overview, security model summary and self-hosting guide.',
		stack: 'SvelteKit · Tailwind CSS · Bun'
	}
];
