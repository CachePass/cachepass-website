export interface CommandLine {
	command: string;
	comment?: string;
}

/**
 * Deployment commands (keep in sync with the backend README). Clone URLs are
 * derived from PUBLIC_REPOSITORY_URL — the organisation page that hosts the
 * `cachepass-backend` and `cachepass-webapp` repositories — and fall back to
 * placeholders when it is unset, so no hosting URL is ever invented.
 */
export function installCommands(repositoryUrl: string | undefined): readonly CommandLine[] {
	const clone = (repo: string) =>
		repositoryUrl
			? `git clone ${repositoryUrl}/${repo}.git`
			: `git clone <${repo}-repository-url> ${repo}`;
	return [
		{ command: clone('cachepass-backend') },
		{ command: clone('cachepass-webapp') },
		{ command: 'cd cachepass-backend' },
		{
			command: 'cp .env.example .env',
			comment:
				'set CACHEPASS_DOMAIN, CACHEPASS_TLS, POSTGRES_PASSWORD, CACHEPASS_SECRET_KEY, CACHEPASS_SMTP_*'
		},
		{ command: 'docker build -t cachepass-webapp:local ../cachepass-webapp' },
		{ command: 'docker compose up -d --build' }
	];
}

export const requirements: readonly { title: string; body: string }[] = [
	{
		title: 'A Linux VPS with Docker',
		body: 'Docker Engine with the Compose plugin. The stack runs as a handful of containers.'
	},
	{
		title: 'A domain name',
		body: 'A DNS record pointing at the server, so Caddy can obtain a TLS certificate automatically.'
	},
	{
		title: 'An SMTP provider',
		body: 'Used for account verification and password-reset emails.'
	}
];

export const envSettings: readonly { name: string; purpose: string }[] = [
	{
		name: 'CACHEPASS_DOMAIN',
		purpose: 'The public hostname of your instance, e.g. vault.example.com.'
	},
	{
		name: 'CACHEPASS_TLS',
		purpose:
			'Your ACME contact email (Caddy obtains certificates automatically), or "internal" for a local test certificate.'
	},
	{ name: 'POSTGRES_PASSWORD', purpose: 'Password for the internal PostgreSQL database.' },
	{
		name: 'CACHEPASS_SECRET_KEY',
		purpose:
			'Server key that encrypts account TOTP secrets at rest. Generate it with: openssl rand -base64 32'
	},
	{
		name: 'CACHEPASS_SMTP_*',
		purpose:
			'Host, port, credentials and TLS mode of your SMTP provider (sender: CACHEPASS_MAIL_FROM).'
	}
];
