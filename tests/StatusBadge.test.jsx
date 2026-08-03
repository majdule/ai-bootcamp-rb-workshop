// @vitest-environment jsdom
import React from 'react';
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import StatusBadge from '../src/components/StatusBadge.jsx';

describe('StatusBadge', () => {
  it.each([
    ['on-track', 'status-badge--on-track'],
    ['at-risk', 'status-badge--at-risk'],
    ['blocked', 'status-badge--blocked'],
    ['done', 'status-badge--done'],
  ])('renders the %s status with its variant class', (status, expectedClass) => {
    render(<StatusBadge status={status} />);
    const badge = screen.getByText(status);
    expect(badge.className).toContain('status-badge');
    expect(badge.className).toContain(expectedClass);
  });

  it('falls back to the unknown variant for unrecognized statuses', () => {
    render(<StatusBadge status="unknown" />);
    const badge = screen.getByText('unknown');
    expect(badge.className).toContain('status-badge');
    expect(badge.className).toContain('status-badge--unknown');
  });

  it('falls back to the unknown variant when status is missing', () => {
    const { container } = render(<StatusBadge />);
    const badge = container.querySelector('.status-badge');
    expect(badge.className).toContain('status-badge');
    expect(badge.className).toContain('status-badge--unknown');
    expect(badge.textContent).toBe('');
  });
});
