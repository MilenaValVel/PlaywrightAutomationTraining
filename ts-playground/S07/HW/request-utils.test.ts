
import { describe, test, expect } from 'vitest';

import {
  formatRequestId,
  slaHours,
  isOverdue,
  isValidTitle,
  isAllowedCategory,
  writeSummary
} from '../HW/request-utils';

import type { Request } from '../HW/request-utils';

describe('formatRequestId', () => {

  // Data-driven test 1
  test.each([
    { id: 1, expected: 'REQ-0001' },
    { id: 42, expected: 'REQ-0042' },
    { id: 123, expected: 'REQ-0123' },
    { id: 1234, expected: 'REQ-1234' },
    { id: 12345, expected: 'REQ-12345' }
  ])('should format ID $id as $expected', ({ id, expected }) => {
    // Arrange
    const requestId: number = id;

    // Act
    const result = formatRequestId(requestId);

    // Assert
    expect(result).toBe(expected);
  });

  test('should format an ID with a custom prefix', () => {
    // Arrange
    const id: number = 42;
    const prefix: string = 'INC';

    // Act
    const result = formatRequestId(id, prefix);

    // Assert
    expect(result).toBe('INC-0042');
  });

  test('should throw an error when the ID is zero', () => {
    // Arrange
    const id: number = 0;

    // Act
    const action = () => formatRequestId(id);

    // Assert
    expect(action).toThrow(
      'Request ID must be a positive integer.'
    );
  });

  test('should throw an error when the ID is negative', () => {
    // Arrange
    const id: number = -5;

    // Act
    const action = () => formatRequestId(id);

    // Assert
    expect(action).toThrow(
      'Request ID must be a positive integer.'
    );
  });

  test('should throw an error when the prefix is empty', () => {
    // Arrange
    const id: number = 42;
    const prefix: string = '';

    // Act
    const action = () => formatRequestId(id, prefix);

    // Assert
    expect(action).toThrow('Prefix cannot be empty.');
  });

  test('should throw an error when the prefix contains only spaces', () => {
    // Arrange
    const id: number = 42;
    const prefix: string = '   ';

    // Act
    const action = () => formatRequestId(id, prefix);

    // Assert
    expect(action).toThrow('Prefix cannot be empty.');
  });
});


describe('slaHours', () => {

  // Data-driven test 2
  test.each([
    { priority: 1, expected: 4 },
    { priority: 2, expected: 24 },
    { priority: 3, expected: 24 },
    { priority: 4, expected: 72 }
  ])('should return $expected SLA hours for priority $priority',
    ({ priority, expected }) => {
      // Arrange
      const requestPriority: number = priority;

      // Act
      const result = slaHours(requestPriority);

      // Assert
      expect(result).toBe(expected);
    }
  );

  test('should throw an error when the priority is below one', () => {
    // Arrange
    const priority: number = 0;

    // Act
    const action = () => slaHours(priority);

    // Assert
    expect(action).toThrow(
      'Priority must be in the range 1-4.'
    );
  });

  test('should throw an error when the priority is above four', () => {
    // Arrange
    const priority: number = 5;

    // Act
    const action = () => slaHours(priority);

    // Assert
    expect(action).toThrow(
      'Priority must be in the range 1-4.'
    );
  });
});


describe('isOverdue', () => {

  test('should return true when a request exceeds its SLA', () => {
    // Arrange
    const createdHour: number = 90;
    const nowHour: number = 100;
    const priority: number = 1;

    // Act
    const result = isOverdue(createdHour, nowHour, priority);

    // Assert
    expect(result).toBe(true);
  });

  test('should return false when a request is within its SLA', () => {
    // Arrange
    const createdHour: number = 98;
    const nowHour: number = 100;
    const priority: number = 1;

    // Act
    const result = isOverdue(createdHour, nowHour, priority);

    // Assert
    expect(result).toBe(false);
  });

  test('should return false when elapsed hours equal the SLA', () => {
    // Arrange
    const createdHour: number = 96;
    const nowHour: number = 100;
    const priority: number = 1;

    // Act
    const result = isOverdue(createdHour, nowHour, priority);

    // Assert
    expect(result).toBe(false);
  });

  test('should return false when a request was just created', () => {
    // Arrange
    const createdHour: number = 100;
    const nowHour: number = 100;
    const priority: number = 2;

    // Act
    const result = isOverdue(createdHour, nowHour, priority);

    // Assert
    expect(result).toBe(false);
  });

  test('should throw an error when the priority is invalid', () => {
    // Arrange
    const createdHour: number = 90;
    const nowHour: number = 100;
    const priority: number = 0;

    // Act
    const action = () =>
      isOverdue(createdHour, nowHour, priority);

    // Assert
    expect(action).toThrow(
      'Priority must be in the range 1-4.'
    );
  });
});


describe('isValidTitle', () => {

  // Data-driven test 3
  test.each([
    { length: 0, expected: false },
    { length: 4, expected: false },
    { length: 5, expected: true },
    { length: 50, expected: true },
    { length: 100, expected: true },
    { length: 101, expected: false }
  ])('should return $expected for a title with $length characters',
    ({ length, expected }) => {
      // Arrange
      const title: string = 'A'.repeat(length);

      // Act
      const result = isValidTitle(title);

      // Assert
      expect(result).toBe(expected);
    }
  );

  test('should accept a normal request title', () => {
    // Arrange
    const title: string = 'Broken streetlight';

    // Act
    const result = isValidTitle(title);

    // Assert
    expect(result).toBe(true);
  });
});


describe('isAllowedCategory', () => {

  test('should return true when the category is allowed', () => {
    // Arrange
    const category: string = 'Roads';
    const allowed: string[] = ['Roads', 'Lighting', 'Parks'];

    // Act
    const result = isAllowedCategory(category, allowed);

    // Assert
    expect(result).toBe(true);
  });

  test('should return false when the category is not allowed', () => {
    // Arrange
    const category: string = 'InvalidCategory';
    const allowed: string[] = ['Roads', 'Lighting', 'Parks'];

    // Act
    const result = isAllowedCategory(category, allowed);

    // Assert
    expect(result).toBe(false);
  });

  test('should return false when the allowed categories array is empty', () => {
    // Arrange
    const category: string = 'Roads';
    const allowed: string[] = [];

    // Act
    const result = isAllowedCategory(category, allowed);

    // Assert
    expect(result).toBe(false);
  });

  test('should treat category names as case-sensitive', () => {
    // Arrange
    const category: string = 'roads';
    const allowed: string[] = ['Roads', 'Lighting'];

    // Act
    const result = isAllowedCategory(category, allowed);

    // Assert
    expect(result).toBe(false);
  });
});


describe('writeSummary', () => {

  test('should generate a correctly formatted request summary', () => {
    // Arrange
    const request: Request = {
      id: 1,
      title: 'Broken streetlight',
      priority: 1,
      createdHour: 90,
      category: 'Lighting',
      status: 'Submitted'
    };

    // Act
    const result = writeSummary(request);

    // Assert
    expect(result).toBe(
      'REQ-0001: Broken streetlight [Lighting] - Submitted'
    );
  });

  test('should include the resolved status in the summary', () => {
    // Arrange
    const request: Request = {
      id: 42,
      title: 'Large pothole',
      priority: 2,
      createdHour: 60,
      category: 'Roads',
      status: 'Resolved'
    };

    // Act
    const result = writeSummary(request);

    // Assert
    expect(result).toBe(
      'REQ-0042: Large pothole [Roads] - Resolved'
    );
  });

  test('should throw an error when the request ID is invalid', () => {
    // Arrange
    const request: Request = {
      id: -1,
      title: 'Large pothole',
      priority: 2,
      createdHour: 60,
      category: 'Roads',
      status: 'Submitted'
    };

    // Act
    const action = () => writeSummary(request);

    // Assert
    expect(action).toThrow(
      'Request ID must be a positive integer.'
    );
  });
});
