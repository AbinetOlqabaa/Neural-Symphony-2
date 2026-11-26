export interface HealthPayload {
  status: 'ok';
  service: string;
  environment: string;
  uptimeSeconds: number;
  timestamp: string;
}

export function createHealthPayload(params: {
  uptimeSeconds: number;
  environment?: string;
  now?: Date;
}): HealthPayload {
  const safeUptime =
    Number.isFinite(params.uptimeSeconds) && params.uptimeSeconds >= 0
      ? Math.round(params.uptimeSeconds * 100) / 100
      : 0;

  return {
    status: 'ok',
    service: 'neural-symphony-kernel',
    environment: params.environment || 'development',
    uptimeSeconds: safeUptime,
    timestamp: (params.now ?? new Date()).toISOString(),
  };
}
