import { describe, expect, it } from 'vitest';
import { installCommands } from './self-hosting';

describe('installCommands', () => {
	it('builds clone URLs from the configured organisation URL', () => {
		const commands = installCommands('https://git.example.org/CachePass').map((c) => c.command);
		expect(commands[0]).toBe('git clone https://git.example.org/CachePass/cachepass-backend.git');
		expect(commands[1]).toBe('git clone https://git.example.org/CachePass/cachepass-webapp.git');
	});

	it('uses placeholders instead of inventing URLs when unset', () => {
		const commands = installCommands(undefined).map((c) => c.command);
		expect(commands[0]).toBe('git clone <cachepass-backend-repository-url> cachepass-backend');
		expect(commands.join('\n')).not.toMatch(/https?:\/\//);
	});
});
