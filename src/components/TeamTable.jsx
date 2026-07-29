import React, { useState } from 'react';
import StatusBadge from './StatusBadge.jsx';
import { formatDate } from '../utils/dates.js';
import { sortByUpdatedAt } from '../utils/filters.js';

export default function TeamTable({ items }) {
  const [sortDirection, setSortDirection] = useState('desc');

  if (items.length === 0) {
    return (
      <div className="empty-state" role="status" aria-live="polite">
        <p className="empty-state-message">No items match this filter.</p>
        <p className="empty-state-hint">Try resetting the filter to "all".</p>
      </div>
    );
  }

  const sortedItems = sortByUpdatedAt(items, sortDirection);

  const handleSortToggle = () => {
    setSortDirection((prev) => (prev === 'desc' ? 'asc' : 'desc'));
  };

  return (
    <table>
      <thead>
        <tr>
          <th>Team</th>
          <th>Item</th>
          <th>Status</th>
          <th>Story points</th>
          <th aria-sort={sortDirection === 'desc' ? 'descending' : 'ascending'}>
            <button
              type="button"
              className="sort-button"
              onClick={handleSortToggle}
              aria-label={`Sort by last updated, ${sortDirection === 'desc' ? 'newest first' : 'oldest first'}`}
            >
              Last updated
              <span aria-hidden="true" className="sort-indicator">
                {sortDirection === 'desc' ? ' ▼' : ' ▲'}
              </span>
            </button>
          </th>
        </tr>
      </thead>
      <tbody>
        {sortedItems.map((item) => (
          <tr key={item.id}>
            <td>{item.team}</td>
            <td>{item.title}</td>
            <td><StatusBadge status={item.status} /></td>
            <td>{item.storyPoints}</td>
            <td>{formatDate(item.updatedAt)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
