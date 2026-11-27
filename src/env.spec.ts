import { describe, expect, it } from 'vitest';
import { variables } from './env.js';

type Validate = (value: string | undefined) => { value?: unknown; issues?: readonly unknown[] };

const validate = (name: keyof typeof variables, value: string | undefined) =>
	(variables[name].schema['~standard'].validate as Validate)(value);

describe('build-time environment variables', () => {
	it('declares the three public, static variables', () => {
		expect(Object.keys(variables).sort()).toEqual([
			'PUBLIC_REPOSITORY_URL',
			'PUBLIC_SITE_URL',
			'PUBLIC_WEBAPP_URL'
		]);
		for (const config of Object.values(variables)) {
			expect(config.public).toBe(true);
			expect(config.static).toBe(true);
		}
	});

	it('accepts unset values as undefined instead of failing the build', () => {
		for (const name of Object.keys(variables) as (keyof typeof variables)[]) {
			expect(validate(name, undefined)).toEqual({ value: undefined });
			expect(validate(name, '')).toEqual({ value: undefined });
		}
	});

	it('normalises valid URLs and reports invalid ones', () => {
		expect(validate('PUBLIC_SITE_URL', 'https://cachepass.example.org/')).toEqual({
			value: 'https://cachepass.example.org'
		});
		expect(validate('PUBLIC_REPOSITORY_URL', 'not a url').issues).toBeDefined();
	});
});
