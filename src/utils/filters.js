import { parseDate } from './dates.js';

/**
 * Filter dashboard items by status.
 * NOTE: has no edge-case tests yet (empty input, unknown status, casing).
 */
export function filterByStatus(items, status) {
  if (status === 'all') return items;
  return items.filter((item) => item.status === status);
}

/**
 * Sort items by their `updatedAt` date.
 * @param {'asc' | 'desc'} direction - 'desc' = newest first, 'asc' = oldest first.
 * Stable for items with equal dates.
 */
export function sortByUpdatedAt(items, direction = 'desc') {
  return items
    .map((item, index) => ({ item, index }))
    .sort((a, b) => {
      const timeA = parseDate(a.item.updatedAt).getTime();
      const timeB = parseDate(b.item.updatedAt).getTime();
      const diff = Number.isNaN(timeA) || Number.isNaN(timeB) ? 0 : timeB - timeA;
      if (diff !== 0) {
        return direction === 'asc' ? -diff : diff;
      }
      return a.index - b.index;
    })
    .map(({ item }) => item);
}

/**
 * Filter dashboard items by a free-text query.
 * Matches case-insensitively against title, team, and status.
 * An empty query returns all items unchanged.
 */
export function filterByQuery(items, query) {
  if (!query || query.trim() === '') return items;
  const normalized = query.toLowerCase();
  return items.filter(
    (item) =>
      item.title.toLowerCase().includes(normalized) ||
      item.team.toLowerCase().includes(normalized) ||
      item.status.toLowerCase().includes(normalized)
  );
}

/**
 * Return items updated within the last `days` days (inclusive).
 * An item updated exactly `days` days ago should be included.
 */
export function filterRecentItems(items, days, now = new Date()) {
  const cutoff = new Date(now);
  cutoff.setDate(cutoff.getDate() - days);
  // BUG (intentional, for Exercise 1A): strict comparison excludes items
  // updated exactly `days` days ago. Should be >= to match the contract above.
  return items.filter((item) => new Date(item.updatedAt) > cutoff);
}
