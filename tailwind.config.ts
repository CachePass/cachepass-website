import type { Config } from 'tailwindcss';

/**
 * Theme extensions loaded by Tailwind CSS v4 through the `@config` directive in
 * `src/routes/layout.css`. Colour tokens live in that stylesheet as CSS variables
 * (they switch between light and dark themes); this file holds the static tokens:
 * font stacks, motion and layout widths.
 */
export default {
	theme: {
		extend: {
			fontFamily: {
				sans: ['"Geist Variable"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
				mono: ['"Geist Mono Variable"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace']
			},
			maxWidth: {
				site: '76rem',
				prose: '68ch'
			},
			keyframes: {
				'fade-up': {
					from: { opacity: '0', transform: 'translateY(10px)' },
					to: { opacity: '1', transform: 'translateY(0)' }
				},
				'dash-flow': {
					to: { strokeDashoffset: '-20' }
				},
				'soft-pulse': {
					'0%, 100%': { opacity: '1' },
					'50%': { opacity: '0.45' }
				}
			},
			animation: {
				'fade-up': 'fade-up 0.7s cubic-bezier(0.2, 0.7, 0.2, 1) both',
				'dash-flow': 'dash-flow 1.4s linear infinite',
				'soft-pulse': 'soft-pulse 2.4s ease-in-out infinite'
			}
		}
	}
} satisfies Config;
