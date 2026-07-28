import { describe, it, expect } from 'vitest';
import { filterByStatus, filterByQuery, filterRecentItems } from '../src/utils/filters.js';

const items = [
  { id: 1, team: 'Phoenix', title: 'Checkout redesign', status: 'on-track', updatedAt: '2026-07-20' },
  { id: 2, team: 'Falcon',  title: 'Payment retries',   status: 'blocked',  updatedAt: '2026-07-01' },
  { id: 3, team: 'Orca',    title: 'Search relevance',  status: 'done',     updatedAt: '2026-06-27' }
];

describe('filterByStatus', () => {
  it('returns everything for "all"', () => {
    expect(filterByStatus(items, 'all')).toHaveLength(3);
  });

  it('returns only matching items', () => {
    expect(filterByStatus(items, 'blocked').map((i) => i.id)).toEqual([2]);
  });

  it('returns empty array for empty input', () => {
    expect(filterByStatus([], 'blocked')).toEqual([]);
  });

  it('returns empty array when no items match the status', () => {
    expect(filterByStatus(items, 'unknown-status')).toEqual([]);
  });

  it('is case-sensitive ("Blocked" does not match "blocked")', () => {
    expect(filterByStatus(items, 'Blocked')).toEqual([]);
  });
});

describe('filterByQuery', () => {
  it('returns all items when query is empty', () => {
    expect(filterByQuery(items, '')).toHaveLength(3);
  });

  it('returns all items when query is whitespace only', () => {
    expect(filterByQuery(items, '   ')).toHaveLength(3);
  });

  it('matches item titles case-insensitively', () => {
    const result = filterByQuery(items, 'CHECKOUT');
    expect(result.map((i) => i.id)).toEqual([1]);
  });

  it('matches team names case-insensitively', () => {
    const result = filterByQuery(items, 'orca');
    expect(result.map((i) => i.id)).toEqual([3]);
  });

  it('matches partial substrings', () => {
    const result = filterByQuery(items, 'rele');
    expect(result.map((i) => i.id)).toEqual([3]);
  });

  it('returns empty array when nothing matches', () => {
    expect(filterByQuery(items, 'nomatch')).toEqual([]);
  });
});

describe('filterRecentItems', () => {
  const now = new Date('2026-07-27');

  it('includes items inside the window', () => {
    const result = filterRecentItems(items, 30, now);
    expect(result.map((i) => i.id)).toContain(1);
  });

  it('excludes items outside the window', () => {
    const result = filterRecentItems(items, 10, now);
    expect(result.map((i) => i.id)).not.toContain(2);
  });

  // This test FAILS on purpose — Exercise 1A. The contract says the window
  // is inclusive: an item updated exactly `days` days ago belongs in the result.
  it('includes items updated exactly `days` days ago (inclusive boundary)', () => {
    const result = filterRecentItems(items, 30, now);
    expect(result.map((i) => i.id)).toContain(3);
  });
});
