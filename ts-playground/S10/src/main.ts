import { readRequests, writeSummary } from './io';
import { buildReport, printReport } from './report';
import { validateAll } from './validation';

// Run with: npx tsx src/main.ts [path]   (default: data/requests.json)
const INPUT_PATH = process.argv[2] ?? 'data/requests.json';

function main(): void {
  const raw = readRequests(INPUT_PATH); // unknown[]
  const { valid, invalid } = validateAll(raw);
  const report = buildReport(valid);
  printReport(report, invalid);
  writeSummary('out/summary.json', report);
  process.exitCode = invalid.length > 0 ? 1 : 0;
}

main();
