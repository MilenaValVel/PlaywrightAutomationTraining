import type { ServiceRequest } from './types';

// SLA rules: priority 1 → 4 hours, priority 2-3 → 24 hours, priority 4-5 → 72 hours.
// Resolved requests are never overdue.
// Tip: no magic numbers. Give every number a name.

export function slaHours(priority: number): number {
  throw new Error('Not implemented: slaHours');
}

// How many hours past its SLA the request is (0 when on time or resolved)
export function overdueHours(r: ServiceRequest): number {
  throw new Error('Not implemented: overdueHours');
}
