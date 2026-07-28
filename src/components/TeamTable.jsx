import React from 'react';
import { formatDate } from '../utils/dates.js';
import StatusBadge from './StatusBadge.jsx';

export default function TeamTable({ items }) {
  if (items.length === 0) {
    return (
      <p className="empty-state">
        No items match this filter. Try resetting to &ldquo;all&rdquo;.
      </p>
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
