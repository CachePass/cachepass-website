import type { LucideIcon } from '@lucide/svelte';
import KeyRound from '@lucide/svelte/icons/key-round';
import StickyNote from '@lucide/svelte/icons/sticky-note';
import CreditCard from '@lucide/svelte/icons/credit-card';
import IdCard from '@lucide/svelte/icons/id-card';
import SquareTerminal from '@lucide/svelte/icons/square-terminal';
import Layers from '@lucide/svelte/icons/layers';
import Star from '@lucide/svelte/icons/star';
import type { PreviewCategory, PreviewItemType } from '#lib/content/preview.js';

export const categoryIcons: Record<PreviewCategory, LucideIcon> = {
	all: Layers,
	favorites: Star,
	login: KeyRound,
	note: StickyNote,
	card: CreditCard,
	identity: IdCard,
	ssh: SquareTerminal
};

export const typeLabels: Record<PreviewItemType, string> = {
	login: 'Login',
	note: 'Secure note',
	card: 'Card',
	identity: 'Identity',
	ssh: 'SSH key'
};
