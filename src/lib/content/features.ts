import type { LucideIcon } from '@lucide/svelte';
import KeyRound from '@lucide/svelte/icons/key-round';
import StickyNote from '@lucide/svelte/icons/sticky-note';
import CreditCard from '@lucide/svelte/icons/credit-card';
import IdCard from '@lucide/svelte/icons/id-card';
import SquareTerminal from '@lucide/svelte/icons/square-terminal';
import FolderOpen from '@lucide/svelte/icons/folder-open';
import Star from '@lucide/svelte/icons/star';
import Trash2 from '@lucide/svelte/icons/trash-2';
import Search from '@lucide/svelte/icons/search';
import Dices from '@lucide/svelte/icons/dices';
import Timer from '@lucide/svelte/icons/timer';
import Lock from '@lucide/svelte/icons/lock';
import ClipboardX from '@lucide/svelte/icons/clipboard-x';
import MonitorSmartphone from '@lucide/svelte/icons/monitor-smartphone';
import ShieldCheck from '@lucide/svelte/icons/shield-check';
import KeySquare from '@lucide/svelte/icons/key-square';

export interface Feature {
	icon: LucideIcon;
	title: string;
	description: string;
	/** Optional technical detail, rendered in monospace. */
	detail?: string;
}

export interface FeatureGroup {
	id: string;
	title: string;
	intro: string;
	features: readonly Feature[];
}

export const itemTypes: readonly Feature[] = [
	{
		icon: KeyRound,
		title: 'Logins',
		description: 'Username, password, website and an optional two-factor (TOTP) secret.'
	},
	{
		icon: StickyNote,
		title: 'Secure notes',
		description: 'Free-form text such as recovery codes or Wi-Fi details, encrypted like any item.'
	},
	{
		icon: CreditCard,
		title: 'Cards',
		description: 'Payment card details, masked in the interface until you reveal them.'
	},
	{
		icon: IdCard,
		title: 'Identities',
		description: 'Names, addresses and other personal details you would otherwise retype.'
	},
	{
		icon: SquareTerminal,
		title: 'SSH keys',
		description: 'SSH key material kept alongside the rest of your secrets.'
	}
];

export const featureGroups: readonly FeatureGroup[] = [
	{
		id: 'items',
		title: 'Five item types',
		intro:
			'Every item, whatever its type, is a single encrypted document. Its name, type, folder and favorite flag are inside the ciphertext, so the server cannot tell a card from a note.',
		features: itemTypes
	},
	{
		id: 'organise',
		title: 'Organise and find',
		intro:
			'Organisation happens on your device, after decryption. The server cannot filter or search your vault, by design.',
		features: [
			{
				icon: FolderOpen,
				title: 'Folders',
				description: 'Group items however you like. Folder names are encrypted too.'
			},
			{
				icon: Star,
				title: 'Favorites',
				description: 'Pin the items you use every day to the top of your vault.'
			},
			{
				icon: Trash2,
				title: 'Trash and restore',
				description: 'Deleted items go to the trash first, so a slip of the finger is recoverable.'
			},
			{
				icon: Search,
				title: 'Local search',
				description:
					'Search runs in the browser over decrypted items held in memory. Queries never leave the page.'
			}
		]
	},
	{
		id: 'generate',
		title: 'Generate',
		intro: 'Tools that create secrets locally, using the browser’s cryptographic random source.',
		features: [
			{
				icon: Dices,
				title: 'Password generator',
				description: 'Generate long, random passwords locally, without a round-trip to any server.'
			},
			{
				icon: Timer,
				title: 'TOTP codes',
				description:
					'Store a two-factor secret with a login and CachePass shows the current six-digit code with a countdown.',
				detail: 'HMAC-SHA-1 via WebCrypto'
			}
		]
	},
	{
		id: 'protect',
		title: 'Protect the session',
		intro:
			'An unlocked vault is the most valuable thing in the browser. These controls limit how long it stays exposed.',
		features: [
			{
				icon: Lock,
				title: 'Auto-lock',
				description:
					'The vault locks after a period of inactivity, on logout and when the session expires; the vault key is wiped from memory.',
				detail: 'default 15 min · configurable 1–240 min'
			},
			{
				icon: ClipboardX,
				title: 'Clipboard auto-clear',
				description:
					'Copied secrets are cleared from the clipboard after 30 seconds, if the clipboard is unchanged and the page still has focus (best effort).',
				detail: '30 s · copy on explicit action only'
			},
			{
				icon: MonitorSmartphone,
				title: 'Sessions and devices',
				description:
					'See where you are signed in. Revoke a single session, a whole device, or log out everywhere.',
				detail: 'idle 30 min · absolute 7 days'
			}
		]
	},
	{
		id: 'account',
		title: 'Account security',
		intro: 'Signing in and unlocking your vault are deliberately separate steps.',
		features: [
			{
				icon: KeySquare,
				title: 'Two passwords, two jobs',
				description:
					'An account password signs you in. A different master password, which never leaves the browser, unlocks the vault.'
			},
			{
				icon: ShieldCheck,
				title: 'TOTP two-factor sign-in',
				description:
					'Protect the account with an authenticator app. Single-use recovery codes are stored only as hashes.'
			}
		]
	}
];

/** Compact list for the home page feature grid. */
export const highlightFeatures: readonly Feature[] = [
	{
		icon: KeyRound,
		title: 'Five item types',
		description: 'Logins, secure notes, cards, identities and SSH keys.'
	},
	{
		icon: FolderOpen,
		title: 'Folders and favorites',
		description: 'Organise your vault; folder names are encrypted too.'
	},
	{
		icon: Search,
		title: 'Local search',
		description: 'Runs over decrypted items in the browser. Nothing is indexed server-side.'
	},
	{
		icon: Trash2,
		title: 'Trash and restore',
		description: 'Deleted items wait in the trash until you delete them for good.'
	},
	{
		icon: Dices,
		title: 'Password generator',
		description: 'Random passwords from the browser’s cryptographic random source.'
	},
	{
		icon: Timer,
		title: 'TOTP code generator',
		description: 'Six-digit two-factor codes next to the login they belong to.'
	},
	{
		icon: Lock,
		title: 'Auto-lock',
		description: 'Idle timeout (default 15 minutes) wipes the vault key from memory.'
	},
	{
		icon: ClipboardX,
		title: 'Clipboard auto-clear',
		description: 'Copied secrets are cleared after 30 seconds, best effort.'
	},
	{
		icon: MonitorSmartphone,
		title: 'Session and device revocation',
		description: 'Sign out one browser, one device or everywhere.'
	}
];

/** Things CachePass does not do yet; stated so nobody has to find out the hard way. */
export const notYet: readonly string[] = [
	'No browser extension, desktop or mobile app yet: CachePass is a web app.',
	'No sharing between users: each account has exactly one personal vault.',
	'No vault key rotation yet: changing the master password re-wraps the existing key.',
	'No independent security audit yet.'
];
