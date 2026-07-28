// @vitest-environment jsdom
import React from 'react';
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import TeamTable from '../src/components/TeamTable.jsx';

const items = [
  { id: 1, team: 'Phoenix', title: 'Checkout redesign', status: 'on-track', storyPoints: 8, updatedAt: '2026-07-20' },
];

describe('TeamTable', () => {
  it('renders the table when items are present', () => {
    render(<TeamTable items={items} />);
    expect(screen.getByRole('table')).toBeDefined();
    expect(screen.getByText('Checkout redesign')).toBeDefined();
  });

  it('shows friendly message and no table when items is empty', () => {
    render(<TeamTable items={[]} />);
    expect(screen.queryByRole('table')).toBeNull();
    expect(screen.getByText(/No items match this filter/i)).toBeDefined();
    expect(screen.getByText(/all/i)).toBeDefined();
  });

  it('renders status values as StatusBadge components', () => {
    render(<TeamTable items={items} />);
    const badge = screen.getByText('on-track');
    expect(badge.className).toContain('status-badge');
    expect(badge.className).toContain('status-on-track');
  });
});
