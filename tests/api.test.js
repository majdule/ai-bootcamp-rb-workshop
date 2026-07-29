import { describe, it, expect } from 'vitest';
import request from 'supertest';
import { createApp } from '../api/app.js';

describe('GET /api/health', () => {
  it('responds ok', async () => {
    const res = await request(createApp()).get('/api/health');
    expect(res.status).toBe(200);
    expect(res.body.status).toBe('ok');
  });
});
describe('GET /api/metrics', () => {
  const app = createApp();

  it('returns all items with correct count when no query is given', async () => {
    const res = await request(app).get('/api/metrics');
    expect(res.status).toBe(200);
    expect(res.body.count).toBe(10);
    expect(res.body.items).toHaveLength(10);
  });

  it('returns only blocked items when ?status=blocked', async () => {
    const res = await request(app).get('/api/metrics?status=blocked');
    expect(res.status).toBe(200);
    expect(res.body.items.every((i) => i.status === 'blocked')).toBe(true);
    expect(res.body.count).toBe(2);
  });

  it('treats ?status=all the same as no filter', async () => {
    const res = await request(app).get('/api/metrics?status=all');
    expect(res.status).toBe(200);
    expect(res.body.count).toBe(10);
    expect(res.body.items).toHaveLength(10);
  });

  // NOTE: unknown status silently returns an empty list — no 400, no error.
  // This is arguably a bug (see QA-01 ticket), but we document current behavior here.
  it('returns empty list for unknown status (no validation)', async () => {
    const res = await request(app).get('/api/metrics?status=nonexistent');
    expect(res.status).toBe(200);
    expect(res.body.count).toBe(0);
    expect(res.body.items).toEqual([]);
  });

  it('returns 404 for unknown routes', async () => {
    const res = await request(app).get('/api/nope');
    expect(res.status).toBe(404);
  });
});
