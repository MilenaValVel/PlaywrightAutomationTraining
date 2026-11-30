import type { ServiceRequest } from './types';

// SLA rules: priority 1 → 4 hours, priority 2-3 → 24 hours, priority 4-5 → 72 hours.
// Resolved requests are never overdue.
// Tip: no magic numbers. Give every number a name.

const HIGHEST_PRIORITY = 1;
const MEDIUM_PRIORITY_LIMIT = 3;
const LOWEST_PRIORITY = 5;

const URGENT_SLA = 4;
const MEDIUM_SLA = 24;
const LOW_SLA = 72;

export function slaHours(priority: number): number {
  if (priority < HIGHEST_PRIORITY || priority > LOWEST_PRIORITY) {
    throw new Error(
      'Priority must be an integer from 1 to 5.'
    );
  }

  if (priority === HIGHEST_PRIORITY) {
    return URGENT_SLA;
  }

  if (priority <= MEDIUM_PRIORITY_LIMIT) {
    return MEDIUM_SLA;
  }

  return LOW_SLA;
}

// How many hours past its SLA the request is (0 when on time or resolved)
export function overdueHours(r: ServiceRequest): number {
  if (r.status === 'Resolved') {
    return 0;
  }

  const overdue: number = r.hoursOpen - slaHours(r.priority);

  if (overdue > 0) {
    return overdue;
  }

  return 0;
}

export const isOverdue = (r: ServiceRequest): boolean =>
  r.status !== 'Resolved' && r.hoursOpen > slaHours(r.priority);