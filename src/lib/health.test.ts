import test from 'node:test';
import assert from 'node:assert/strict';
import { createHealthPayload } from './health.ts';

test('createHealthPayload returns expected ok payload', () => {
  const fixedDate = new Date('2026-11-26T10:00:00.000Z');
  const payload = createHealthPayload({
    uptimeSeconds: 12.3456,
    environment: 'production',
    now: fixedDate,
  });

  assert.deepEqual(payload, {
    status: 'ok',
    service: 'neural-symphony-kernel',
    environment: 'production',
    uptimeSeconds: 12.35,
    timestamp: '2026-11-26T10:00:00.000Z',
  });
});

test('createHealthPayload normalizes invalid uptime and defaults environment', () => {
  const payload = createHealthPayload({
    uptimeSeconds: -5,
    now: new Date('2026-11-26T10:00:00.000Z'),
  });

  assert.equal(payload.uptimeSeconds, 0);
  assert.equal(payload.environment, 'development');
});
