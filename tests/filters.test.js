import { describe, it, expect } from 'vitest';
import { filterByStatus, filterByQuery, filterRecentItems, sortByUpdatedAt } from '../src/utils/filters.js';

const items = [
  { id: 1, title: 'Checkout redesign', team: 'Phoenix', status: 'on-track', updatedAt: '2026-07-20' },
  { id: 2, title: 'Payment retries', team: 'Phoenix', status: 'blocked', updatedAt: '2026-07-01' },
  { id: 3, title: 'Data export API', team: 'Orca', status: 'done', updatedAt: '2026-06-27' }
];

describe('filterByStatus', () => {
  it('returns everything for "all"', () => {
    expect(filterByStatus(items, 'all')).toHaveLength(3);
  });

  it('returns only matching items', () => {
    expect(filterByStatus(items, 'blocked').map((i) => i.id)).toEqual([2]);
  });
});

describe('filterByQuery', () => {
  it('returns all items for an empty query', () => {
    expect(filterByQuery(items, '').map((i) => i.id)).toEqual([1, 2, 3]);
    expect(filterByQuery(items, '   ').map((i) => i.id)).toEqual([1, 2, 3]);
  });

  it('matches item title case-insensitively', () => {
    expect(filterByQuery(items, 'checkout').map((i) => i.id)).toEqual([1]);
    expect(filterByQuery(items, 'CHECKOUT').map((i) => i.id)).toEqual([1]);
  });

  it('matches item team case-insensitively', () => {
    expect(filterByQuery(items, 'orca').map((i) => i.id)).toEqual([3]);
    expect(filterByQuery(items, 'ORCA').map((i) => i.id)).toEqual([3]);
  });

  it('matches item status case-insensitively', () => {
    expect(filterByQuery(items, 'blocked').map((i) => i.id)).toEqual([2]);
    expect(filterByQuery(items, 'BLOCKED').map((i) => i.id)).toEqual([2]);
  });
});

describe('sortByUpdatedAt', () => {
  const sortItems = [
    { id: 1, updatedAt: '2026-07-20' },
    { id: 2, updatedAt: '2026-07-22' },
    { id: 3, updatedAt: '2026-06-27' },
    { id: 4, updatedAt: '2026-07-22' },
  ];

  it('sorts newest-first by default', () => {
    const result = sortByUpdatedAt(sortItems);
    expect(result.map((i) => i.id)).toEqual([2, 4, 1, 3]);
  });

  it('sorts oldest-first when direction is asc', () => {
    const result = sortByUpdatedAt(sortItems, 'asc');
    expect(result.map((i) => i.id)).toEqual([3, 1, 2, 4]);
  });

  it('is stable for equal dates', () => {
    const resultDesc = sortByUpdatedAt(sortItems, 'desc');
    expect(resultDesc.map((i) => i.id)).toEqual([2, 4, 1, 3]);

    const resultAsc = sortByUpdatedAt(sortItems, 'asc');
    expect(resultAsc.map((i) => i.id)).toEqual([3, 1, 2, 4]);
  });

  it('returns an empty array for empty input', () => {
    expect(sortByUpdatedAt([])).toEqual([]);
    expect(sortByUpdatedAt([], 'asc')).toEqual([]);
  });

  it('does not throw when items have invalid or missing updatedAt values', () => {
    const mixedItems = [
      { id: 1, updatedAt: '2026-07-20' },
      { id: 2, updatedAt: 'not-a-date' },
      { id: 3 },
      { id: 4, updatedAt: null },
    ];

    expect(() => sortByUpdatedAt(mixedItems, 'desc')).not.toThrow();
    expect(() => sortByUpdatedAt(mixedItems, 'asc')).not.toThrow();

    const result = sortByUpdatedAt(mixedItems, 'desc');
    expect(result).toHaveLength(4);
    // Valid date comes first; invalid/missing dates keep their original order.
    expect(result.map((i) => i.id)).toEqual([1, 2, 3, 4]);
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
