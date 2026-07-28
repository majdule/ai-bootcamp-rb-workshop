// @vitest-environment jsdom
import React from 'react';
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import StatusBadge from '../src/components/StatusBadge.jsx';

describe('StatusBadge', () => {
  it('renders an on-track badge', () => {
    render(<StatusBadge status="on-track" />);
    const badge = screen.getByText('on-track');
    expect(badge.className).toContain('status-badge');
    expect(badge.className).toContain('status-on-track');
  });

  it('renders an at-risk badge', () => {
    render(<StatusBadge status="at-risk" />);
    const badge = screen.getByText('at-risk');
    expect(badge.className).toContain('status-badge');
    expect(badge.className).toContain('status-at-risk');
  });

  it('renders a blocked badge', () => {
    render(<StatusBadge status="blocked" />);
    const badge = screen.getByText('blocked');
    expect(badge.className).toContain('status-badge');
    expect(badge.className).toContain('status-blocked');
  });

  it('renders a done badge', () => {
    render(<StatusBadge status="done" />);
    const badge = screen.getByText('done');
    expect(badge.className).toContain('status-badge');
    expect(badge.className).toContain('status-done');
  });

  it('falls back to unknown for an unrecognized status', () => {
    render(<StatusBadge status="whatever" />);
    const badge = screen.getByText('whatever');
    expect(badge.className).toContain('status-badge');
    expect(badge.className).toContain('status-unknown');
  });
});
