import type { InvalidEntry, Report, ServiceRequest } from './types';

import { STATUSES } from './types';
import { slaHours, overdueHours } from './sla';

// Group the valid requests by status. Inside each group, overdue requests come first.
// Do not mutate the input array.
export function buildReport(valid: readonly ServiceRequest[]): Report {
  const report: Report = {
    Submitted: [],
    'In Review': [],
    Resolved: []
  };

  for (const request of valid) {
    report[request.status].push({
      request: request,
      slaHours: slaHours(request.priority),
      overdueHours: overdueHours(request)
    });
  }

  for (const status of STATUSES) {
    report[status].sort(
      (a, b) => b.overdueHours - a.overdueHours
    );
  }

  return report;
}

// Print every status group with its requests, then the invalid items with index, field and message.
export function printReport(report: Report, invalid: readonly InvalidEntry[]): void {
  throw new Error('Not implemented: printReport');
}
