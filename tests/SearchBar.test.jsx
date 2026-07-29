// @vitest-environment jsdom
import React from 'react';
import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import SearchBar from '../src/components/SearchBar.jsx';

describe('SearchBar', () => {
  it('renders an accessible search input', () => {
    render(<SearchBar value="" onChange={() => {}} />);
    expect(screen.getByPlaceholderText('Search items...')).toBeDefined();
    expect(screen.getByLabelText('Search items')).toBeDefined();
  });

  it('calls onChange when the user types', () => {
    const onChange = vi.fn();
    render(<SearchBar value="" onChange={onChange} />);
    fireEvent.change(screen.getByRole('textbox'), { target: { value: 'checkout' } });
    expect(onChange).toHaveBeenCalledWith('checkout');
  });

  it('hides the clear button when value is empty', () => {
    render(<SearchBar value="" onChange={() => {}} />);
    expect(screen.queryByLabelText('Clear search')).toBeNull();
  });

  it('shows the clear button when value is present', () => {
    render(<SearchBar value="checkout" onChange={() => {}} />);
    expect(screen.getByLabelText('Clear search')).toBeDefined();
  });

  it('calls onChange with an empty string when clear is clicked', () => {
    const onChange = vi.fn();
    render(<SearchBar value="checkout" onChange={onChange} />);
    fireEvent.click(screen.getByLabelText('Clear search'));
    expect(onChange).toHaveBeenCalledWith('');
  });
});
