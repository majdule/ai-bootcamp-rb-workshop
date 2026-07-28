// @vitest-environment jsdom
import React from 'react';
import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import SearchBar from '../src/components/SearchBar.jsx';

describe('SearchBar', () => {
  it('renders an input with a visible label', () => {
    render(<SearchBar value="" onChange={() => {}} />);
    expect(screen.getByLabelText('Search')).toBeDefined();
    expect(screen.getByRole('textbox')).toBeDefined();
  });

  it('calls onChange with the typed value when the user types', () => {
    const handleChange = vi.fn();
    render(<SearchBar value="" onChange={handleChange} />);
    const input = screen.getByRole('textbox');
    fireEvent.change(input, { target: { value: 'checkout' } });
    expect(handleChange).toHaveBeenCalledWith('checkout');
  });

  it('calls onChange with an empty string when the clear button is clicked', () => {
    const handleChange = vi.fn();
    render(<SearchBar value="checkout" onChange={handleChange} />);
    const clearButton = screen.getByRole('button', { name: /clear search/i });
    fireEvent.click(clearButton);
    expect(handleChange).toHaveBeenCalledWith('');
  });

  it('does not render the clear button when the input is empty', () => {
    render(<SearchBar value="" onChange={() => {}} />);
    expect(screen.queryByRole('button', { name: /clear search/i })).toBeNull();
  });
});
