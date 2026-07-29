// @vitest-environment jsdom
import React from 'react';
import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import TeamTable from '../src/components/TeamTable.jsx';

const mockItems = [
  {
    id: '1',
    team: 'Alpha',
    title: 'Build login',
    status: 'on-track',
    storyPoints: 5,
    updatedAt: '2026-07-20',
  },
  {
    id: '2',
    team: 'Beta',
    title: 'Fix checkout',
    status: 'blocked',
    storyPoints: 8,
    updatedAt: '2026-07-22',
  },
];

describe('TeamTable', () => {
  it('renders the empty state when no items match the filter', () => {
    render(<TeamTable items={[]} />);

    expect(screen.getByText('No items match this filter.')).toBeDefined();
    expect(screen.getByText('Try resetting the filter to "all".')).toBeDefined();
    expect(screen.getByRole('status').className).toContain('empty-state');

    expect(screen.queryByRole('table')).toBeNull();
    expect(screen.queryAllByRole('columnheader')).toHaveLength(0);
    expect(screen.queryByText('Team')).toBeNull();
  });

  it('renders the table with headers and rows when items are provided', () => {
    render(<TeamTable items={mockItems} />);

    expect(screen.getByRole('table')).toBeDefined();

    const headers = screen.getAllByRole('columnheader');
    expect(headers.map((h) => h.textContent)).toEqual([
      'Team',
      'Item',
      'Status',
      'Story points',
      'Last updated ▼',
    ]);

    const rows = screen.getAllByRole('row');
    // 1 header row + 2 data rows
    expect(rows).toHaveLength(3);

    expect(screen.getByText('Alpha')).toBeDefined();
    expect(screen.getByText('Build login')).toBeDefined();
    expect(screen.getByText('on-track')).toBeDefined();
    expect(screen.getByText('Beta')).toBeDefined();
    expect(screen.getByText('Fix checkout')).toBeDefined();
    expect(screen.getByText('blocked')).toBeDefined();
  });

  it('toggles row order when the Last updated header is clicked', () => {
    render(<TeamTable items={mockItems} />);

    const rowsBefore = screen.getAllByRole('row');
    // Default sort is newest-first: Beta (2026-07-22) before Alpha (2026-07-20)
    expect(rowsBefore[1].textContent).toContain('Fix checkout');
    expect(rowsBefore[2].textContent).toContain('Build login');

    const sortButton = screen.getByRole('button', { name: /sort by last updated/i });
    fireEvent.click(sortButton);

    const rowsAfter = screen.getAllByRole('row');
    // After toggle: oldest-first: Alpha (2026-07-20) before Beta (2026-07-22)
    expect(rowsAfter[1].textContent).toContain('Build login');
    expect(rowsAfter[2].textContent).toContain('Fix checkout');
  });

  it('toggles back and forth across multiple clicks', () => {
    render(<TeamTable items={mockItems} />);

    const sortButton = screen.getByRole('button', { name: /sort by last updated/i });

    fireEvent.click(sortButton);
    const rowsAsc = screen.getAllByRole('row');
    expect(rowsAsc[1].textContent).toContain('Build login');
    expect(rowsAsc[2].textContent).toContain('Fix checkout');

    fireEvent.click(sortButton);
    const rowsDesc = screen.getAllByRole('row');
    expect(rowsDesc[1].textContent).toContain('Fix checkout');
    expect(rowsDesc[2].textContent).toContain('Build login');

    fireEvent.click(sortButton);
    const rowsAscAgain = screen.getAllByRole('row');
    expect(rowsAscAgain[1].textContent).toContain('Build login');
    expect(rowsAscAgain[2].textContent).toContain('Fix checkout');
  });

  it('updates the visual indicator and aria-label when toggled', () => {
    render(<TeamTable items={mockItems} />);

    const sortButton = screen.getByRole('button', { name: /sort by last updated/i });
    expect(sortButton.textContent).toContain('▼');
    expect(sortButton.getAttribute('aria-label')).toBe('Sort by last updated, newest first');

    fireEvent.click(sortButton);
    expect(sortButton.textContent).toContain('▲');
    expect(sortButton.getAttribute('aria-label')).toBe('Sort by last updated, oldest first');

    fireEvent.click(sortButton);
    expect(sortButton.textContent).toContain('▼');
    expect(sortButton.getAttribute('aria-label')).toBe('Sort by last updated, newest first');
  });
});
