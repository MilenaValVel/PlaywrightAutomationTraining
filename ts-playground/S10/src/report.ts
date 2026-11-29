import type { InvalidEntry, Report, ServiceRequest } from './types';

// Group the valid requests by status. Inside each group, overdue requests come first.
// Do not mutate the input array.
export function buildReport(valid: readonly ServiceRequest[]): Report {
  throw new Error('Not implemented: buildReport');
}

// Print every status group with its requests, then the invalid items with index, field and message.
export function printReport(report: Report, invalid: readonly InvalidEntry[]): void {
  throw new Error('Not implemented: printReport');
}
