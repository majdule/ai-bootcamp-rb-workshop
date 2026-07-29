/**
 * Filter dashboard items by status.
 * NOTE: has no edge-case tests yet (empty input, unknown status, casing).
 */
export function filterByStatus(items, status) {
  if (status === 'all') return items;
  return items.filter((item) => item.status === status);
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
