import assert from 'node:assert/strict';
import test from 'node:test';
import { isArchived, publicationTime, formatEditorialDate } from '../src/lib/postDates.ts';

test('date-only posts expire at midnight in Manaus', () => {
	assert.equal(isArchived('2026-12-17', Date.parse('2027-12-17T03:59:59Z')), false);
	assert.equal(isArchived('2026-12-17', Date.parse('2027-12-17T04:00:00Z')), true);
});

test('timed posts retain the publication minute on their anniversary', () => {
	const value = '2026-12-17T23:15:00-04:00';
	assert.match(formatEditorialDate(value), /17\/12\/2026.*23:15/);
	assert.equal(isArchived(value, Date.parse('2027-12-18T03:14:59Z')), false);
	assert.equal(isArchived(value, Date.parse('2027-12-18T03:15:00Z')), true);
});

test('leap day anniversaries use the last day of February', () => {
	assert.equal(isArchived('2024-02-29', publicationTime('2025-02-28')), true);
});
