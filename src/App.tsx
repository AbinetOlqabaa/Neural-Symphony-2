/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import type { HealthPayload } from './lib/health';

type HealthState =
  | { kind: 'loading' }
  | { kind: 'ready'; data: HealthPayload }
  | { kind: 'error'; message: string };

export default function App() {
  const [health, setHealth] = useState<HealthState>({ kind: 'loading' });

  const checkHealth = useCallback(async () => {
    setHealth({ kind: 'loading' });
    try {
      const response = await fetch('/api/health', { cache: 'no-store' });
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      const data = (await response.json()) as HealthPayload;
      setHealth({ kind: 'ready', data });
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Unable to reach server';
      setHealth({ kind: 'error', message });
    }
  }, []);

  useEffect(() => {
    void checkHealth();
  }, [checkHealth]);

  return (
    <main className="min-h-screen bg-stone-50 text-stone-900 flex items-center justify-center p-6">
      <section className="w-full max-w-lg rounded-xl border border-stone-200 bg-white p-8 shadow-sm">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-stone-500">
              Runtime Kernel
            </p>
            <h1 className="mt-1 text-2xl font-semibold tracking-tight text-stone-900">
              Neural Symphony
            </h1>
          </div>
          <span
            aria-live="polite"
            className={
              health.kind === 'ready'
                ? 'inline-flex items-center rounded-md bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700 ring-1 ring-inset ring-emerald-600/20'
                : health.kind === 'error'
                  ? 'inline-flex items-center rounded-md bg-rose-50 px-2.5 py-1 text-xs font-medium text-rose-700 ring-1 ring-inset ring-rose-600/20'
                  : 'inline-flex items-center rounded-md bg-stone-100 px-2.5 py-1 text-xs font-medium text-stone-600 ring-1 ring-inset ring-stone-500/20'
            }
          >
            {health.kind === 'ready'
              ? 'Healthy'
              : health.kind === 'error'
                ? 'Unreachable'
                : 'Checking'}
          </span>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-stone-600">
          Minimal full-stack landing environment ready for importing the Neural Symphony
          book translation application source.
        </p>

        <dl className="mt-6 divide-y divide-stone-100 border-y border-stone-100 text-sm">
          <div className="flex items-center justify-between py-3">
            <dt className="text-stone-500">Service</dt>
            <dd className="font-mono text-stone-900">
              {health.kind === 'ready' ? health.data.service : 'neural-symphony-kernel'}
            </dd>
          </div>
          <div className="flex items-center justify-between py-3">
            <dt className="text-stone-500">API Endpoint</dt>
            <dd className="font-mono text-stone-900">/api/health</dd>
          </div>
          <div className="flex items-center justify-between py-3">
            <dt className="text-stone-500">Environment</dt>
            <dd className="font-mono text-stone-900">
              {health.kind === 'ready' ? health.data.environment : '—'}
            </dd>
          </div>
          <div className="flex items-center justify-between py-3">
            <dt className="text-stone-500">Uptime</dt>
            <dd className="font-mono text-stone-900">
              {health.kind === 'ready' ? `${health.data.uptimeSeconds}s` : '—'}
            </dd>
          </div>
          <div className="flex items-center justify-between py-3">
            <dt className="text-stone-500">Last Check</dt>
            <dd className="font-mono text-xs text-stone-700">
              {health.kind === 'ready'
                ? health.data.timestamp
                : health.kind === 'error'
                  ? health.message
                  : 'Checking...'}
            </dd>
          </div>
        </dl>

        <div className="mt-6 flex items-center justify-end">
          <button
            type="button"
            onClick={() => void checkHealth()}
            disabled={health.kind === 'loading'}
            className="rounded-lg bg-stone-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-stone-800 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Check Health
          </button>
        </div>
      </section>
    </main>
  );
}
