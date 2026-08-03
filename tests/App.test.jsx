// @vitest-environment jsdom
import React from 'react';
import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import App from '../src/App.jsx';

// The summary card renders exactly two .summary-card-value spans, in order:
// total story points first, then the item count.
const getSummaryValues = () => {
  const region = screen.getByRole('region', { name: 'Visible totals' });
  return Array.from(region.querySelectorAll('.summary-card-value')).map((el) => el.textContent);
};

describe('App', () => {
  it('renders the dashboard heading and table', () => {
    render(<App />);
    expect(screen.getByText('Team Dashboard')).toBeDefined();
    expect(screen.getByRole('table')).toBeDefined();
  });

  it('filters the table when a search query is entered', () => {
    render(<App />);
    const rowsBefore = screen.getAllByRole('row').length;
    fireEvent.change(screen.getByPlaceholderText('Search items...'), { target: { value: 'Phoenix' } });
    expect(screen.getByText('Checkout redesign')).toBeDefined();
    expect(screen.getByText('Payment retries')).toBeDefined();
    expect(screen.queryByText('Data export API')).toBeNull();
    expect(screen.getAllByRole('row').length).toBeLessThan(rowsBefore);
  });

  it('resets all filters when Reset filters is clicked', () => {
    render(<App />);
    const rowsBefore = screen.getAllByRole('row').length;

    fireEvent.click(screen.getByRole('button', { name: 'blocked' }));
    fireEvent.change(screen.getByPlaceholderText('Search items...'), { target: { value: 'Phoenix' } });
    fireEvent.click(screen.getByLabelText('Updated in last 30 days'));

    expect(screen.getByText('No items match this filter.')).toBeDefined();

    fireEvent.click(screen.getByRole('button', { name: 'Reset filters' }));

    expect(screen.getByRole('button', { name: 'all' }).classList.contains('active')).toBe(true);
    expect(screen.getByPlaceholderText('Search items...').value).toBe('');
    expect(screen.getByLabelText('Updated in last 30 days').checked).toBe(false);
    expect(screen.getAllByRole('row').length).toBe(rowsBefore);
  });

  describe('summary card totals (FE-04)', () => {
    it('shows the totals for all items by default', () => {
      render(<App />);
      expect(screen.getByRole('region', { name: 'Visible totals' })).toBeDefined();
      expect(getSummaryValues()).toEqual(['60', '10']);
    });

    it.each([
      ['31', '5', 'on-track'],
      ['13', '2', 'at-risk'],
      ['8', '2', 'blocked'],
      ['8', '1', 'done'],
    ])('updates the card to %s points over %s items when the %s filter is clicked', (points, count, status) => {
      render(<App />);
      fireEvent.click(screen.getByRole('button', { name: status }));
      expect(getSummaryValues()).toEqual([points, count]);
    });

    it('returns to the full totals when the filter is switched back to all', () => {
      render(<App />);
      fireEvent.click(screen.getByRole('button', { name: 'done' }));
      expect(getSummaryValues()).toEqual(['8', '1']);

      fireEvent.click(screen.getByRole('button', { name: 'all' }));
      expect(getSummaryValues()).toEqual(['60', '10']);
    });
  });
});
