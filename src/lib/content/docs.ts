export interface DocEntry {
	/** File or directory path inside its repository. */
	path: string;
	title: string;
	summary: string;
}

export interface DocGroup {
	id: string;
	title: string;
	/** Repository that holds these files. */
	repository: string;
	intro: string;
	entries: readonly DocEntry[];
}

export const docGroups: readonly DocGroup[] = [
	{
		id: 'design',
		title: 'Design documents',
		repository: 'cachepass-docs',
		intro:
			'Cross-cutting documents covering the backend, web app and website. They are normative: the code is expected to match them.',
		entries: [
			{
				path: 'docs/ARCHITECTURE.md',
				title: 'Architecture',
				summary:
					'The three repositories, runtime topology, request flows, backend and web app structure, and the data model.'
			},
			{
				path: 'docs/CRYPTOGRAPHY.md',
				title: 'Cryptography specification',
				summary:
					'Primitives, key hierarchy, KDF bounds, envelope format, associated data, padding, key lifecycle and test vectors.'
			},
			{
				path: 'docs/THREAT_MODEL.md',
				title: 'Threat model',
				summary:
					'Assets, threat actors, trust boundaries, STRIDE mitigations and the residual risks CachePass accepts.'
			},
			{
				path: 'docs/SECURITY.md',
				title: 'Security policy',
				summary:
					'Project status, how to report a vulnerability privately, security assumptions and rules for contributors.'
			}
		]
	},
	{
		id: 'backend',
		title: 'Server and deployment',
		repository: 'cachepass-backend',
		intro: 'Everything an operator needs to run, configure, back up and upgrade an instance.',
		entries: [
			{
				path: 'README.md',
				title: 'Deployment guide',
				summary:
					'Docker Compose deployment, configuration, backup and restore with pg_dump, and upgrade steps.'
			},
			{
				path: '.env.example',
				title: 'Configuration reference',
				summary:
					'Every environment variable the stack reads, including CACHEPASS_DOMAIN, POSTGRES_PASSWORD, CACHEPASS_SECRET_KEY and CACHEPASS_SMTP_*.'
			},
			{
				path: 'openapi.json',
				title: 'API reference',
				summary:
					'The OpenAPI document generated from the Rust code; a test fails when it is out of date.'
			},
			{
				path: 'migrations/',
				title: 'Database schema',
				summary: 'The authoritative PostgreSQL schema, as SQL migrations.'
			}
		]
	},
	{
		id: 'webapp',
		title: 'Web app and crypto engine',
		repository: 'cachepass-webapp',
		intro: 'Where the vault cryptography is implemented and tested.',
		entries: [
			{
				path: 'README.md',
				title: 'Web app README',
				summary: 'Development setup, building the static app and its container image, and testing.'
			},
			{
				path: 'crypto/',
				title: 'Crypto engine',
				summary:
					'The Rust crate compiled to WebAssembly that implements the cryptography specification, with pinned test vectors.'
			}
		]
	},
	{
		id: 'website',
		title: 'This website',
		repository: 'cachepass-website',
		intro: 'The source of the site you are reading.',
		entries: [
			{
				path: 'README.md',
				title: 'Website README',
				summary:
					'Stack, development commands, build-time environment variables and static deployment.'
			}
		]
	}
];

/**
 * Link to a file or directory on the source host, built from the configured
 * organisation URL (PUBLIC_REPOSITORY_URL). Returns undefined when it is unset,
 * so no address is ever guessed. Paths ending in "/" are directories.
 */
export function docUrl(
	repositoryUrl: string | undefined,
	repository: string,
	path: string
): string | undefined {
	if (!repositoryUrl) return undefined;
	const kind = path.endsWith('/') ? 'tree' : 'blob';
	return `${repositoryUrl}/${repository}/${kind}/main/${path.replace(/\/$/, '')}`;
}
