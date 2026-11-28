import { describe, expect, it } from 'vitest';
import { checkDestructiveAllowed, isProductionUrl } from './db-guard.ts';

const PROD = 'ep-plain-scene-bda08m2j';
const prodPooled = `postgresql://u:p@${PROD}-pooler.c-8.us-east-2.aws.neon.tech/neondb?sslmode=require`;
const prodDirect = `postgresql://u:p@${PROD}.c-8.us-east-2.aws.neon.tech/neondb?sslmode=require`;
const devPooled =
	'postgresql://u:p@ep-patient-flower-bdmr5bbo-pooler.c-8.us-east-2.aws.neon.tech/neondb';

describe('isProductionUrl', () => {
	it('matches pooled and direct production hosts', () => {
		expect(isProductionUrl(prodPooled, PROD)).toBe(true);
		expect(isProductionUrl(prodDirect, PROD)).toBe(true);
	});

	it('does not match the dev project or a lookalike', () => {
		expect(isProductionUrl(devPooled, PROD)).toBe(false);
		expect(isProductionUrl(`postgresql://u:p@${PROD}x.neon.tech/db`, PROD)).toBe(false);
	});

	it('handles missing values', () => {
		expect(isProductionUrl(undefined, PROD)).toBe(false);
		expect(isProductionUrl(devPooled, undefined)).toBe(false);
	});
});

describe('checkDestructiveAllowed', () => {
	it('allows the dev project', () => {
		expect(checkDestructiveAllowed({ PROD_DATABASE_HOST: PROD, DATABASE_URL: devPooled }).ok).toBe(
			true
		);
	});

	it('refuses production', () => {
		const result = checkDestructiveAllowed({
			PROD_DATABASE_HOST: PROD,
			DATABASE_URL: devPooled,
			DATABASE_URL_UNPOOLED: prodDirect
		});
		expect(result.ok).toBe(false);
	});

	it('allows production only with explicit consent', () => {
		expect(
			checkDestructiveAllowed({
				PROD_DATABASE_HOST: PROD,
				DATABASE_URL: prodPooled,
				ALLOW_PROD_WRITE: 'yes'
			}).ok
		).toBe(true);
	});

	it('refuses when production cannot be ruled out', () => {
		expect(checkDestructiveAllowed({ DATABASE_URL: devPooled }).ok).toBe(false);
	});
});
