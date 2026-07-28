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

  it('renders the search bar', () => {
    render(<App />);
    expect(screen.getByLabelText('Search')).toBeDefined();
  });

  it('filters items by search query', () => {
    render(<App />);
    expect(screen.getByText('Checkout redesign')).toBeDefined();

    const input = screen.getByRole('textbox');
    fireEvent.change(input, { target: { value: 'orca' } });

    expect(screen.queryByText('Checkout redesign')).toBeNull();
    expect(screen.getByText('Data export API')).toBeDefined();
  });

  it('shows the empty state when no items match the search query', () => {
    render(<App />);
    const input = screen.getByRole('textbox');
    fireEvent.change(input, { target: { value: 'zzz-no-match' } });

    expect(screen.queryByRole('table')).toBeNull();
    expect(screen.getByText(/No items match this filter/i)).toBeDefined();
  });
});
