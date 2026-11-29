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
  console.log('=== REQUEST REPORT ===');

  for (const status of STATUSES) {
    console.log(
      `\n${status} (${report[status].length})`
    );

    for (const line of report[status]) {
      console.log(
        `#${line.request.id} ${line.request.title}` +
        ` | SLA: ${line.slaHours}h` +
        ` | Overdue: ${line.overdueHours}h`
      );
    }
  }

  console.log(`\nInvalid entries: ${invalid.length}`);

  for (const entry of invalid) {
    console.log(
      `Index ${entry.index}, ` +
      `field ${entry.field}: ${entry.message}`
    );
  }
}