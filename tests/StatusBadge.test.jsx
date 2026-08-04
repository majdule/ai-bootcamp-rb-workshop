// @vitest-environment jsdom
import React from 'react';
import { describe, it, expect } from 'vitest';
import { render, screen, cleanup } from '@testing-library/react';
import StatusBadge from '../src/components/StatusBadge.jsx';

describe('StatusBadge', () => {
  it('renders known statuses with the expected labels and badge classes', () => {
    const cases = [
      { status: 'on-track', label: 'On track', className: 'status-badge--on-track' },
      { status: 'at-risk', label: 'At risk', className: 'status-badge--at-risk' },
      { status: 'blocked', label: 'Blocked', className: 'status-badge--blocked' },
      { status: 'done', label: 'Done', className: 'status-badge--done' },
    ];

    for (const testCase of cases) {
      const { container, unmount } = render(<StatusBadge status={testCase.status} />);
      const badge = screen.getByText(testCase.label);

      expect(badge.className).toContain('status-badge');
      expect(badge.className).toContain(testCase.className);

      unmount();
      expect(container.innerHTML).toBe('');
    }
  });

  it('renders an unexpected status as a neutral badge without crashing', () => {
    render(<StatusBadge status="needs-review" />);

    const badge = screen.getByText('needs-review');
    expect(badge.className).toContain('status-badge');
    expect(badge.className).toContain('status-badge--unknown');
  });

  it('renders Unknown when no status is provided', () => {
    render(<StatusBadge />);

    const badge = screen.getByText('Unknown');
    expect(badge.className).toContain('status-badge');
    expect(badge.className).toContain('status-badge--unknown');
    cleanup();
  });
});