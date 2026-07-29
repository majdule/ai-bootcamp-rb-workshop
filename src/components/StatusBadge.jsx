import React from 'react';

const STATUS_CLASSES = {
  'on-track': 'status-badge--on-track',
  'at-risk': 'status-badge--at-risk',
  'blocked': 'status-badge--blocked',
  'done': 'status-badge--done',
};

export default function StatusBadge({ status }) {
  const normalized = String(status || '').toLowerCase();
  const variant = STATUS_CLASSES[normalized] || 'status-badge--unknown';
  return <span className={`status-badge ${variant}`}>{status}</span>;
}
