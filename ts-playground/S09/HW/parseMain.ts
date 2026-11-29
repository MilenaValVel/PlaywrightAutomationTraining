// Main program
import {
  readRequests,
  validateRequest,  
} from './parseRequests';

import { RequestValidationError } from './RequestValidationError';
import { FileParsingError } from './FileParsingError';

// Allowed categories and statuses
const allowedCategories: string[] = [
  'Roads',
  'Lighting',
  'Parks',
  'Waste'
];

const allowedStatuses: string[] = [
  'Submitted',
  'In Review',
  'Resolved'
];

try {
  const requests: unknown[] = readRequests('./requests.json');

  let validCount: number = 0;
  let invalidCount: number = 0;
  let requestNumber: number = 0;

  console.log('=== REQUEST VALIDATION REPORT ===');

  for (const request of requests) {
    requestNumber++;

    try {
      validateRequest(request);

      console.log(`Request ${requestNumber}: VALID`);
      validCount++;

    } catch (error) {
      invalidCount++;

      if (error instanceof RequestValidationError) {
        console.log(`Request ${requestNumber}: INVALID`);
        console.log(`  - ${error.message}`);
      } else {
        console.log('Unexpected validation error.');
      }
    }
  }

  // Print summary
  console.log('\n=== SUMMARY ===');
  console.log(`Total requests: ${requests.length}`);
  console.log(`Valid requests: ${validCount}`);
  console.log(`Invalid requests: ${invalidCount}`);

} catch (error) {
  if (error instanceof FileParsingError) {
    console.log(`File parsing error: ${error.message}`);
  } else {
    console.log('Unexpected error.');
  }
}