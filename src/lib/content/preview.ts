// Obviously fictional sample data for the vault preview on the home page.
// Domains use the reserved example.* names (RFC 2606) and the 192.0.2.0/24 documentation range.

export type PreviewItemType = 'login' | 'note' | 'card' | 'identity' | 'ssh';

export type PreviewCategory = 'all' | 'favorites' | PreviewItemType;

export interface PreviewField {
	label: string;
	value: string;
	/** Masked until revealed. */
	secret?: boolean;
	/** Render in monospace. */
	mono?: boolean;
}

export interface PreviewItem {
	id: string;
	type: PreviewItemType;
	name: string;
	subtitle: string;
	folder: string;
	favorite: boolean;
	fields: readonly PreviewField[];
	/** Login items with a TOTP secret show a live sample code. */
	totp?: boolean;
	updated: string;
}

export const previewCategories: readonly { id: PreviewCategory; label: string }[] = [
	{ id: 'all', label: 'All items' },
	{ id: 'favorites', label: 'Favorites' },
	{ id: 'login', label: 'Logins' },
	{ id: 'note', label: 'Notes' },
	{ id: 'card', label: 'Cards' },
	{ id: 'identity', label: 'Identities' },
	{ id: 'ssh', label: 'SSH keys' }
];

export const previewFolders: readonly string[] = ['Personal', 'Work'];

export const previewItems: readonly PreviewItem[] = [
	{
		id: 'personal-email',
		type: 'login',
		name: 'Personal email',
		subtitle: 'alex@example.com',
		folder: 'Personal',
		favorite: true,
		totp: true,
		updated: '2 days ago',
		fields: [
			{ label: 'Username', value: 'alex@example.com' },
			{ label: 'Password', value: 'tide-lantern-orbit-71', secret: true, mono: true },
			{ label: 'Website', value: 'https://mail.example.com' }
		]
	},
	{
		id: 'code-forge',
		type: 'login',
		name: 'Code forge',
		subtitle: 'alex-dev',
		folder: 'Work',
		favorite: true,
		totp: true,
		updated: 'last week',
		fields: [
			{ label: 'Username', value: 'alex-dev' },
			{ label: 'Password', value: 'quartz-meadow-signal-08', secret: true, mono: true },
			{ label: 'Website', value: 'https://git.example.org' }
		]
	},
	{
		id: 'router-admin',
		type: 'login',
		name: 'Router admin',
		subtitle: 'admin',
		folder: 'Personal',
		favorite: false,
		updated: '3 months ago',
		fields: [
			{ label: 'Username', value: 'admin' },
			{ label: 'Password', value: 'copper-hollow-river-55', secret: true, mono: true },
			{ label: 'Website', value: 'http://192.0.2.1' }
		]
	},
	{
		id: 'home-wifi',
		type: 'note',
		name: 'Home Wi-Fi',
		subtitle: 'Secure note',
		folder: 'Personal',
		favorite: false,
		updated: '1 month ago',
		fields: [
			{ label: 'Network', value: 'example-home-5g' },
			{ label: 'Passphrase', value: 'maple-orbit-canvas-19', secret: true, mono: true }
		]
	},
	{
		id: 'travel-card',
		type: 'card',
		name: 'Travel card',
		subtitle: 'Ending 1234',
		folder: 'Personal',
		favorite: false,
		updated: '5 months ago',
		fields: [
			{ label: 'Cardholder', value: 'A. Example' },
			{ label: 'Number', value: '0000 0000 0000 1234', secret: true, mono: true },
			{ label: 'Expires', value: '09 / 29', mono: true }
		]
	},
	{
		id: 'identity',
		type: 'identity',
		name: 'Alex Example',
		subtitle: 'Identity',
		folder: 'Personal',
		favorite: false,
		updated: '6 months ago',
		fields: [
			{ label: 'Full name', value: 'Alex Example' },
			{ label: 'Email', value: 'alex@example.com' },
			{ label: 'Address', value: '1 Example Street, Example City' }
		]
	},
	{
		id: 'staging-ssh',
		type: 'ssh',
		name: 'Staging server',
		subtitle: 'ed25519',
		folder: 'Work',
		favorite: false,
		updated: 'yesterday',
		fields: [
			{ label: 'Host', value: 'staging.example.net', mono: true },
			{ label: 'Fingerprint', value: 'SHA256:EXAMPLEexampleEXAMPLEexample0000', mono: true },
			{ label: 'Private key', value: '-----BEGIN SAMPLE KEY-----', secret: true, mono: true }
		]
	}
];

export function filterPreviewItems(
	items: readonly PreviewItem[],
	category: PreviewCategory
): PreviewItem[] {
	if (category === 'all') return [...items];
	if (category === 'favorites') return items.filter((item) => item.favorite);
	return items.filter((item) => item.type === category);
}

/** Seconds left in the current 30-second TOTP step. */
export function totpSecondsRemaining(nowMs: number, period = 30): number {
	return period - (Math.floor(nowMs / 1000) % period);
}

/**
 * A deterministic, obviously fake six-digit code for the preview. This is NOT a TOTP
 * implementation; it only changes once per 30-second step so the countdown looks real.
 */
export function sampleCode(seed: string, step: number): string {
	let hash = 2166136261;
	for (const char of `${seed}:${step}`) {
		hash ^= char.charCodeAt(0);
		hash = Math.imul(hash, 16777619);
	}
	const code = ((hash >>> 0) % 1_000_000).toString().padStart(6, '0');
	return `${code.slice(0, 3)} ${code.slice(3)}`;
}
