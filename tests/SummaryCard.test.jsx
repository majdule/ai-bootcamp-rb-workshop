// @vitest-environment jsdom
import React from 'react';
import { describe, it, expect } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import SummaryCard from '../src/components/SummaryCard.jsx';

const sampleItems = [
  { id: 1, team: 'Phoenix', title: 'Checkout redesign', status: 'on-track', storyPoints: 8, updatedAt: '2026-07-20' },
  { id: 2, team: 'Falcon', title: 'Search relevance v2', status: 'on-track', storyPoints: 13, updatedAt: '2026-07-15' },
  { id: 3, team: 'Orca', title: 'Data export API', status: 'done', storyPoints: 8, updatedAt: '2026-07-01' },
];

// The card renders exactly two .summary-card-value spans, in order:
// total story points first, then the item count.
const getStatValues = () => {
  const region = screen.getByRole('region', { name: 'Visible totals' });
  return Array.from(region.querySelectorAll('.summary-card-value')).map((el) => el.textContent);
};

describe('SummaryCard', () => {
  it('renders the section with its accessible label', () => {
    render(<SummaryCard items={sampleItems} />);
    expect(screen.getByRole('region', { name: 'Visible totals' })).toBeDefined();
  });

  it('shows the summed story points and item count for a multi-item list', () => {
    render(<SummaryCard items={sampleItems} />);
    expect(getStatValues()).toEqual(['29', '3']);
    const region = screen.getByRole('region', { name: 'Visible totals' });
    expect(within(region).getByText('Story points')).toBeDefined();
    expect(within(region).getByText('Items')).toBeDefined();
  });

  it('shows the summed story points and item count for a two-item list', () => {
    render(<SummaryCard items={sampleItems.slice(0, 2)} />);
    expect(getStatValues()).toEqual(['21', '2']);
  });

  it('shows the single item as both the total points and a count of one', () => {
    render(<SummaryCard items={[sampleItems[0]]} />);
    expect(getStatValues()).toEqual(['8', '1']);
  });

  it('shows zero points and zero items for an empty list', () => {
    render(<SummaryCard items={[]} />);
    expect(getStatValues()).toEqual(['0', '0']);
  });

  it('counts an item with zero story points toward the item count only', () => {
    const zeroPointItem = { id: 9, team: 'Lynx', title: 'Spike', status: 'on-track', storyPoints: 0, updatedAt: '2026-07-22' };
    render(<SummaryCard items={[zeroPointItem]} />);
    expect(getStatValues()).toEqual(['0', '1']);
  });

  it('renders zero totals when the items prop is omitted', () => {
    render(<SummaryCard />);
    expect(getStatValues()).toEqual(['0', '0']);
  });
});
