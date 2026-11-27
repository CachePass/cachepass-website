// Security content. Every statement here must match docs/CRYPTOGRAPHY.md,
// docs/THREAT_MODEL.md and docs/SECURITY.md. Update them together.

export interface Principle {
	title: string;
	body: string;
}

export const principles: readonly Principle[] = [
	{
		title: 'The server is storage, not a confidant',
		body: 'Vault items, folder names and the vault key are encrypted in your browser before upload. The server stores ciphertext and never receives your master password or any key that could decrypt it.'
	},
	{
		title: 'Two passwords, two jobs',
		body: 'An account password signs you in and is hashed by the server. A separate master password derives the key that unlocks your vault, and never leaves the browser. Resetting the account password by email cannot decrypt anything.'
	},
	{
		title: 'No backdoor, no recovery',
		body: 'There is no escrow, recovery key or server-side override. If you lose your master password, your vault cannot be recovered, by anyone, including the operator.'
	},
	{
		title: 'Honest about the limits',
		body: 'Zero-knowledge storage does not protect against a server that delivers malicious code, or against a compromised device. CachePass documents what it does not defend against, and it has not been independently audited yet.'
	}
];

export interface Primitive {
	purpose: string;
	algorithm: string;
	notes: string;
}

export const primitives: readonly Primitive[] = [
	{
		purpose: 'Password-based key derivation',
		algorithm: 'Argon2id v1.3',
		notes:
			'64 MiB, t = 3, p = 1 by default; 16-byte random salt per vault. The client rejects parameters below 19 MiB / t = 2.'
	},
	{
		purpose: 'Key derivation / domain separation',
		algorithm: 'HKDF-SHA-256',
		notes: 'Derives the key-encryption key (KEK) from the Argon2id output.'
	},
	{
		purpose: 'Authenticated encryption',
		algorithm: 'XChaCha20-Poly1305',
		notes:
			'192-bit random nonce per encryption. Wraps the vault key and encrypts every item and folder name.'
	},
	{
		purpose: 'Randomness',
		algorithm: 'OS CSPRNG',
		notes: 'crypto.getRandomValues() in the browser, via the getrandom crate.'
	},
	{
		purpose: 'Memory hygiene',
		algorithm: 'zeroize',
		notes: 'Key material held in Rust/WASM memory is zeroized when no longer needed.'
	}
];

export interface KeyStep {
	label: string;
	detail: string;
}

/** The key hierarchy, from the master password to encrypted items. */
export const keyHierarchy: readonly KeyStep[] = [
	{
		label: 'Master password',
		detail: 'In your memory; NFC-normalised and UTF-8 encoded in the browser'
	},
	{ label: 'Argon2id', detail: '64 MiB · t = 3 · p = 1 · per-vault salt → 32 bytes' },
	{ label: 'HKDF-SHA-256', detail: 'info = "cachepass/v1/kek" → key-encryption key (KEK)' },
	{
		label: 'Unwrap vault key',
		detail: 'KEK decrypts the random 256-bit vault key, then is zeroized'
	},
	{ label: 'Encrypt items', detail: 'XChaCha20-Poly1305 · AAD binds vault id + item id' }
];

/** What reaches the server, and in what form. */
export const serverSees: readonly { item: string; form: string }[] = [
	{ item: 'Vault items and folder names', form: 'ciphertext only' },
	{ item: 'Vault key', form: 'wrapped (encrypted) by your KEK' },
	{ item: 'KDF salt and parameters', form: 'plain, not secret; bound into the key wrap' },
	{ item: 'Account password', form: 'sent at sign-in, stored as an Argon2id hash' },
	{ item: 'Session, verification and reset tokens', form: 'SHA-256 hashes' },
	{ item: 'TOTP sign-in secret', form: 'encrypted with the server key' },
	{
		item: 'Metadata',
		form: 'email address, item count, approximate sizes, timestamps, IP addresses, user agents, security events'
	}
];

export const neverSent: readonly string[] = [
	'Your master password',
	'The key-encryption key (KEK)',
	'The vault key in plaintext',
	'Decrypted items, folder names, TOTP seeds'
];

export const webControls: readonly { area: string; control: string }[] = [
	{
		area: 'Sessions',
		control:
			'Random 256-bit tokens in HttpOnly, Secure, SameSite=Strict, __Host- cookies; idle (30 min) and absolute (7 day) expiry; revocation per session or device.'
	},
	{
		area: 'CSRF',
		control: 'SameSite=Strict plus Origin / Sec-Fetch-Site checks and a double-submit token.'
	},
	{
		area: 'Sign-in',
		control:
			'Argon2id password hashing, per-IP and per-email rate limits, optional TOTP two-factor with single-use recovery codes, no user enumeration.'
	},
	{
		area: 'Browser',
		control:
			'Strict Content Security Policy with no third-party origins, HSTS, frame-ancestors none, no analytics or third-party scripts in the web app.'
	},
	{
		area: 'Data access',
		control:
			'Every query is scoped to the signed-in user from the session; foreign ids return 404. Optimistic revisions prevent lost updates.'
	},
	{
		area: 'Infrastructure',
		control:
			'PostgreSQL on an internal network only, non-root containers, parameterised SQL, no secrets in the repository.'
	}
];

export interface Risk {
	title: string;
	body: string;
}

/** Residual risks, from THREAT_MODEL.md §5. */
export const residualRisks: readonly Risk[] = [
	{
		title: 'Malicious code delivery',
		body: 'Whoever controls the server or the web app build can ship JavaScript or WebAssembly that captures your master password on the next unlock. Zero-knowledge storage does not protect against this. Self-hosting makes you that party; reproducible builds and published hashes are on the roadmap.'
	},
	{
		title: 'Compromised device or browser',
		body: 'Malware, malicious extensions or keyloggers defeat every client-side protection. No browser-based password manager can defend against them.'
	},
	{
		title: 'Weak master password',
		body: 'Someone holding a database dump can guess master passwords offline. Argon2id slows this down; it does not prevent it. Use a long, unique passphrase.'
	},
	{
		title: 'Rollback',
		body: 'The server can serve an older, authentic ciphertext, for example reverting an edit or restoring a deleted item. There is no client-side anti-rollback state yet.'
	},
	{
		title: 'Metadata',
		body: 'Your email address, item count, approximate item sizes, timestamps, IP addresses and user agents are visible to the operator.'
	},
	{
		title: 'JavaScript memory',
		body: 'Decrypted strings cannot be reliably erased from JavaScript memory. CachePass drops references on lock, but cannot guarantee erasure.'
	},
	{
		title: 'No vault key rotation',
		body: 'Changing the master password re-wraps the same vault key. An old wrapped key plus the old master password can still decrypt current items.'
	},
	{
		title: 'Single-instance rate limiting',
		body: 'Rate limits live in process memory: they reset on restart and are not shared across multiple API replicas.'
	},
	{
		title: 'Email as the reset channel',
		body: 'Whoever controls your mailbox can reset your account password (not decrypt your vault). Two-factor sign-in mitigates this.'
	}
];
