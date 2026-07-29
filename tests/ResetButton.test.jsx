// @vitest-environment jsdom
import React from 'react';
import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import ResetButton from '../src/components/ResetButton.jsx';

describe('ResetButton', () => {
  it('renders a reset filters button', () => {
    render(<ResetButton onReset={() => {}} />);
    expect(screen.getByRole('button', { name: 'Reset filters' })).toBeDefined();
  });

  it('calls onReset when clicked', () => {
    const onReset = vi.fn();
    render(<ResetButton onReset={onReset} />);
    fireEvent.click(screen.getByRole('button', { name: 'Reset filters' }));
    expect(onReset).toHaveBeenCalledTimes(1);
  });
});
