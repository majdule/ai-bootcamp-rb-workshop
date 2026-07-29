import React from 'react';
import StatusBadge from './StatusBadge.jsx';
import { formatDate } from '../utils/dates.js';

export default function TeamTable({ items }) {
  if (items.length === 0) {
    return (
      <div className="empty-state" role="status" aria-live="polite">
        <p className="empty-state-message">No items match this filter.</p>
        <p className="empty-state-hint">Try resetting the filter to "all".</p>
      </div>
    );
  }

  return (
    <table>
      <thead>
        <tr>
          <th>Team</th>
          <th>Item</th>
          <th>Status</th>
          <th>Story points</th>
          <th>Last updated</th>
        </tr>
      </thead>
      <tbody>
        {items.map((item) => (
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
