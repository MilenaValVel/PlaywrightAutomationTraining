import type { InvalidEntry, ServiceRequest } from './types';

export class ValidationError extends Error {
  constructor(public readonly field: string, message: string) {
    super(message);
    this.name = 'ValidationError';
  }
}

// Turn one unknown value from the file into a ServiceRequest, or throw a ValidationError.
// Rules: id is an integer, title has at least 5 characters, category is a non-empty string,
// priority is an integer 1-5, status is one of the Status values, hoursOpen is a number >= 0.
export function toRequest(value: unknown): ServiceRequest {
   if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    throw new ValidationError(
      'request',
      'Must be an object.'
    );
  }

  const r = value as Record<string, unknown>;

  // Validate ID
  if (typeof r.id !== 'number') {
    throw new ValidationError(
      'id',
      'Must be an integer.'
    );
  }

  // Validate title
  if (typeof r.title !== 'string' || r.title.trim().length < 5) {
    throw new ValidationError(
      'title',
      'Must contain at least 5 characters.'
    );
  }

  // Validate category
  if (typeof r.category !== 'string' || r.category.trim().length === 0) {
    throw new ValidationError(
      'category',
      'Must be a non-empty string.'
    );
  }

  // Validate priority
  if (typeof r.priority !== 'number' || r.priority < 1 || r.priority > 5) {
    throw new ValidationError(
      'priority',
      'Must be an integer from 1 to 5.'
    );
  }

  // Validate status
  if (r.status !== 'Submitted' && r.status !== 'In Review' && r.status !== 'Resolved') {
    throw new ValidationError(
      'status',
      'Invalid status.'
    );
  }

  // Validate hoursOpen
  if (typeof r.hoursOpen !== 'number' || r.hoursOpen < 0 ) {
    throw new ValidationError(
      'hoursOpen',
      'Must be a non-negative number.'
    );
  }

  return {
    id: r.id,
    title: r.title,
    category: r.category,
    priority: r.priority,
    status: r.status,
    hoursOpen: r.hoursOpen
  };
}

// Validate every item. Valid ones go to `valid`, the rest to `invalid` with their index.
// Only catch ValidationError: anything else is a bug and must not be swallowed.

export function validateAll(raw: readonly unknown[]): { valid: ServiceRequest[]; invalid: InvalidEntry[];} {
  const valid: ServiceRequest[] = [];
  const invalid: InvalidEntry[] = [];

  let index: number = 0;

  for (const value of raw) {
    try {
      valid.push(toRequest(value));
    } catch (error) {
      if (error instanceof ValidationError) {
        invalid.push({
          index: index,
          field: error.field,
          message: error.message
        });
      } else {
        throw error;
      }
    }

    index++;
  }

  return { valid, invalid };
}
