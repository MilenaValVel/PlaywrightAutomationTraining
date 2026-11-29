
import { readFileSync } from 'node:fs';

import {
  formatRequestId,
  slaHours,
  isValidTitle,
  isAllowedCategory
} from './request-helpers';

import type { Request } from './request-helpers';

import { RequestValidationError } from './RequestValidationError';
import { FileParsingError } from './FileParsingError';


// Allowed values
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

// Read and parse the JSON file
export function readRequests(filePath: string): unknown[] {
  try {
    const fileContent: string =
      readFileSync(filePath, 'utf-8');

    const data: unknown = JSON.parse(fileContent);

    if (!Array.isArray(data)) {
      throw new Error('JSON must contain an array.');
    }

    return data;
  } catch (error) {
    if (error instanceof Error) {
      throw new FileParsingError(error.message);
    }

    throw new FileParsingError('Unknown file error.');
  }
}

// Validate a single request
export function validateRequest(data: unknown): void {
  if (typeof data !== 'object' || data === null) {
    throw new RequestValidationError(
      'Request must be an object.'
    );
  }

  const request = data as Partial<Request>;
  const errors: string[] = [];

  // Validate ID
  if (typeof request.id !== 'number') {
    errors.push('Request ID must be a number.');
  } else {
    try {
      formatRequestId(request.id);
    } catch (error) {
      if (error instanceof Error) {
        errors.push(error.message);
      }
    }
  }

  // Validate title
  if ( typeof request.title !== 'string' ||
    !isValidTitle(request.title)
  ) {
    errors.push(
      'Title must contain between 5 and 100 characters.'
    );
  }

  // Validate priority
  if (typeof request.priority !== 'number') {
    errors.push('Priority must be a number.');
  } else {
    try {
      slaHours(request.priority);
    } catch (error) {
      if (error instanceof Error) {
        errors.push(error.message);
      }
    }
  }

  // Validate createdHour
  if (typeof request.createdHour !== 'number' || request.createdHour < 0 ) {
    errors.push(
      'Created hour must be a non-negative integer.'
    );
  }

  // Validate category
  if (typeof request.category !== 'string' || !isAllowedCategory(request.category, allowedCategories) ) {
    errors.push('Invalid category.');
  }

  // Validate status
  if (typeof request.status !== 'string' || !allowedStatuses.includes(request.status)) {
    errors.push('Invalid status.');
  }

  // Throw an error if validation failed
  if (errors.length > 0) {
    throw new RequestValidationError(
      errors.join('\n  - ')
    );
  }
}