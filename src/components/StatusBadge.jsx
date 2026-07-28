import React from 'react';

const STATUS_CLASS_MAP = {
  'on-track': 'status-on-track',
  'at-risk': 'status-at-risk',
  'blocked': 'status-blocked',
  'done': 'status-done',
};

export default function StatusBadge({ status }) {
  const statusClass = STATUS_CLASS_MAP[status] || 'status-unknown';
  return <span className={`status-badge ${statusClass}`}>{status}</span>;
}
