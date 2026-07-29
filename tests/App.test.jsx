// @vitest-environment jsdom
import React from 'react';
import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import App from '../src/App.jsx';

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
});
