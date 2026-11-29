// Use the Node.js fs module: import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

import { dirname } from 'node:path';

// Read the file and parse it. JSON.parse returns any: treat the result as unknown.
// Throw a clear error when the file is missing, is not valid JSON or does not contain an array.
export function readRequests(path: string): unknown[] {
  let text: string;

  try {
    text = readFileSync(path, 'utf-8');
  } catch {
    throw new Error(`Cannot read file: ${path}`);
  }

  let data: unknown;

  try {
    data = JSON.parse(text);
  } catch {
    throw new Error(`Invalid JSON in file: ${path}`);
  }

  if (!Array.isArray(data)) {
    throw new Error('JSON must contain an array.');
  }

  return data;
}

// Write the summary as pretty-printed JSON. Create the folder if it does not exist.
export function writeSummary(path: string, summary: object): void {
  mkdirSync(dirname(path), { recursive: true });

  writeFileSync(
    path,
    JSON.stringify(summary, null, 2) + '\n',
    'utf-8'
  );
}
