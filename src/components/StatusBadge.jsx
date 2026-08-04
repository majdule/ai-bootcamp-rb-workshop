import React from 'react';

const STATUS_CONFIG = {
  'on-track': {
    className: 'status-badge--on-track',
    label: 'On track',
  },
  'at-risk': {
    className: 'status-badge--at-risk',
    label: 'At risk',
  },
  blocked: {
    className: 'status-badge--blocked',
    label: 'Blocked',
  },
  done: {
    className: 'status-badge--done',
    label: 'Done',
  },
};

export default function StatusBadge({ status }) {
  const config = STATUS_CONFIG[status] || {
    className: 'status-badge--unknown',
    label: status || 'Unknown',
  };

  return <span className={`status-badge ${config.className}`}>{config.label}</span>;
}