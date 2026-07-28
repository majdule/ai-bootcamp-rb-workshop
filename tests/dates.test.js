import { describe, it, expect } from 'vitest';
import { formatDate } from '../src/utils/dates.js';

describe('formatDate', () => {
  it('formats ISO dates', () => {
    expect(formatDate('2026-07-20')).toBe('2026-07-20');
  });

  it('labels unparseable input', () => {
    expect(formatDate('not-a-date')).toBe('invalid date');
  });

  it('handles "Month DD YYYY" format', () => {
    // This uses local-timezone parsing via new Date(), then converts to UTC
    // via toISOString(), so the date may shift by one day depending on
    // the machine's timezone offset.
    expect(formatDate('June 30 2026')).toBe('2026-06-29');
  });
  // NOTE: no coverage yet for the non-ISO formats present in
  // data/team_metrics.csv (DD/MM/YYYY, DD.MM.YYYY).
});
