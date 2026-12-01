
import { describe, test, expect, it } from 'vitest';

import {
  ValidationError,
  toRequest,
  validateAll
} from '../src/validation';

import type { ServiceRequest } from '../src/types';

const validRequest: ServiceRequest = {
  id: 101,
  title: 'Broken streetlight',
  category: 'Lighting',
  priority: 2,
  status: 'Submitted',
  hoursOpen: 30
};


describe('ValidationError', () => {

  test('should create an instance of the Error class', () => {
    // Arrange
    const field: string = 'title';
    const message: string = 'Invalid title.';

    // Act
    const error = new ValidationError(field, message);

    // Assert
    expect(error).toBeInstanceOf(Error);
    expect(error).toBeInstanceOf(ValidationError);
  });

  test('should store the field and error message', () => {
    // Arrange
    const field: string = 'priority';
    const message: string = 'Invalid priority.';

    // Act
    const error = new ValidationError(field, message);

    // Assert
    expect(error.field).toBe('priority');
    expect(error.message).toBe('Invalid priority.');
    expect(error.name).toBe('ValidationError');
  });
});


describe('toRequest', () => {

  test('should return a valid service request', () => {
    // Arrange
    const input = { ...validRequest };

    // Act
    const result = toRequest(input);

    // Assert
    expect(result).toEqual(validRequest);
  });

  test('should return a new object instead of the original object', () => {
    // Arrange
    const input = { ...validRequest };

    // Act
    const result = toRequest(input);

    // Assert
    expect(result).toEqual(input);
    expect(result).not.toBe(input);
  });

  // Data-driven test 4
  test.each([
    'Submitted',
    'In Review',
    'Resolved'
  ])('should accept the status %s', (status) => {
    // Arrange
    const input = {
      ...validRequest,
      status: status
    };

    // Act
    const result = toRequest(input);

    // Assert
    expect(result.status).toBe(status);
  });

  // Data-driven test 5
  test.each([1, 2, 3, 4, 5])(
    'should accept priority %i',
    (priority) => {
      // Arrange
      const input = {
        ...validRequest,
        priority: priority
      };

      // Act
      const result = toRequest(input);

      // Assert
      expect(result.priority).toBe(priority);
    }
  );

  test('should accept a title containing exactly five characters', () => {
    // Arrange
    const input = {
      ...validRequest,
      title: 'Roads'
    };

    // Act
    const result = toRequest(input);

    // Assert
    expect(result.title).toBe('Roads');
  });

  test('should accept a request with zero hours open', () => {
    // Arrange
    const input = {
      ...validRequest,
      hoursOpen: 0
    };

    // Act
    const result = toRequest(input);

    // Assert
    expect(result.hoursOpen).toBe(0);
  });

  test('should accept a non-empty category', () => {
    // Arrange
    const input = {
      ...validRequest,
      category: 'Water'
    };

    // Act
    const result = toRequest(input);

    // Assert
    expect(result.category).toBe('Water');
  });

  // Data-driven test 6
  test.each([
    { input: null, description: 'null' },
    { input: 'request', description: 'a string' },
    { input: 42, description: 'a number' },
    { input: [], description: 'an array' }
  ])('should reject $description instead of a request object',
    ({ input }) => {
      // Arrange
      const value: unknown = input;

      // Act
      const action = () => toRequest(value);

      // Assert
      expect(action).toThrow(ValidationError);
      expect(action).toThrow('Must be an object.');
    }
  );

  test('should throw an error when the ID is a string', () => {
    // Arrange
    const input = {
      ...validRequest,
      id: '101'
    };

    // Act
    const action = () => toRequest(input);

    // Assert
    expect(action).toThrow(ValidationError);
    expect(action).toThrow('Must be an integer.');
  });

  test('should throw an error when the title is too short', () => {
    // Arrange
    const input = {
      ...validRequest,
      title: 'Bin'
    };

    // Act
    const action = () => toRequest(input);

    // Assert
    expect(action).toThrow(ValidationError);
    expect(action).toThrow(
      'Must contain at least 5 characters.'
    );
  });

  test('should throw an error when the title is not a string', () => {
    // Arrange
    const input = {
      ...validRequest,
      title: 12345
    };

    // Act
    const action = () => toRequest(input);

    // Assert
    expect(action).toThrow(ValidationError);
    expect(action).toThrow(
      'Must contain at least 5 characters.'
    );
  });

  test('should throw an error when the title contains only spaces', () => {
    // Arrange
    const input = {
      ...validRequest,
      title: '     '
    };

    // Act
    const action = () => toRequest(input);

    // Assert
    expect(action).toThrow(ValidationError);
    expect(action).toThrow(
      'Must contain at least 5 characters.'
    );
  });

  test('should throw an error when the category is empty', () => {
    // Arrange
    const input = {
      ...validRequest,
      category: ''
    };

    // Act
    const action = () => toRequest(input);

    // Assert
    expect(action).toThrow(ValidationError);
    expect(action).toThrow(
      'Must be a non-empty string.'
    );
  });

  test('should throw an error when the category is not a string', () => {
    // Arrange
    const input = {
      ...validRequest,
      category: 123
    };

    // Act
    const action = () => toRequest(input);

    // Assert
    expect(action).toThrow(ValidationError);
    expect(action).toThrow(
      'Must be a non-empty string.'
    );
  });

  test('should throw an error when the priority is below one', () => {
    // Arrange
    const input = {
      ...validRequest,
      priority: 0
    };

    // Act
    const action = () => toRequest(input);

    // Assert
    expect(action).toThrow(ValidationError);
    expect(action).toThrow(
      'Must be an integer from 1 to 5.'
    );
  });

  test('should throw an error when the priority is above five', () => {
    // Arrange
    const input = {
      ...validRequest,
      priority: 6
    };

    // Act
    const action = () => toRequest(input);

    // Assert
    expect(action).toThrow(ValidationError);
    expect(action).toThrow(
      'Must be an integer from 1 to 5.'
    );
  });

  test('should throw an error when the priority is a string', () => {
    // Arrange
    const input = {
      ...validRequest,
      priority: '2'
    };

    // Act
    const action = () => toRequest(input);

    // Assert
    expect(action).toThrow(ValidationError);
    expect(action).toThrow(
      'Must be an integer from 1 to 5.'
    );
  });

  test('should throw an error when the status is invalid', () => {
    // Arrange
    const input = {
      ...validRequest,
      status: 'Closed'
    };

    // Act
    const action = () => toRequest(input);

    // Assert
    expect(action).toThrow(ValidationError);
    expect(action).toThrow('Invalid status.');
  });

  test('should throw an error when hours open is negative', () => {
    // Arrange
    const input = {
      ...validRequest,
      hoursOpen: -5
    };

    // Act
    const action = () => toRequest(input);

    // Assert
    expect(action).toThrow(ValidationError);
    expect(action).toThrow(
      'Must be a non-negative number.'
    );
  });

  test('should throw an error when hours open is missing', () => {
    // Arrange
    const input = {
      id: 101,
      title: 'Broken streetlight',
      category: 'Lighting',
      priority: 2,
      status: 'Submitted'
    };

    // Act
    const action = () => toRequest(input);

    // Assert
    expect(action).toThrow(ValidationError);
    expect(action).toThrow(
      'Must be a non-negative number.'
    );
  });
});


describe('validateAll', () => {

  test('should return empty arrays when the input is empty', () => {
    // Arrange
    const input: unknown[] = [];

    // Act
    const result = validateAll(input);

    // Assert
    expect(result.valid).toEqual([]);
    expect(result.invalid).toEqual([]);
  });

  test('should return all requests when every request is valid', () => {
    // Arrange
    const input = [
      { ...validRequest, id: 101 },
      { ...validRequest, id: 102 }
    ];

    // Act
    const result = validateAll(input);

    // Assert
    expect(result.valid).toEqual(input);
    expect(result.invalid).toHaveLength(0);
  });

  test('should separate valid requests from invalid requests', () => {
    // Arrange
    const input = [
      { ...validRequest, id: 101 },
      { ...validRequest, id: 102, title: 'Bin' },
      { ...validRequest, id: 103 }
    ];

    // Act
    const result = validateAll(input);

    // Assert
    expect(result.valid).toHaveLength(2);
    expect(result.invalid).toHaveLength(1);
    expect(result.invalid).toEqual([
      {
        index: 1,
        field: 'title',
        message: 'Must contain at least 5 characters.'
      }
    ]);
  });

  test('should report the correct index for every invalid request', () => {
    // Arrange
    const input = [
      { ...validRequest, id: '101' },
      { ...validRequest, id: 102 },
      { ...validRequest, priority: 9 }
    ];

    // Act
    const result = validateAll(input);

    // Assert
    expect(result.valid).toHaveLength(1);
    expect(result.invalid).toEqual([
      {
        index: 0,
        field: 'id',
        message: 'Must be an integer.'
      },
      {
        index: 2,
        field: 'priority',
        message: 'Must be an integer from 1 to 5.'
      }
    ]);
  });

  test('should return no valid requests when every request is invalid', () => {
    // Arrange
    const input = [
      { ...validRequest, title: 'Bin' },
      { ...validRequest, status: 'Closed' },
      null
    ];

    // Act
    const result = validateAll(input);

    // Assert
    expect(result.valid).toHaveLength(0);
    expect(result.invalid).toHaveLength(3);
  });

  test('should continue validating after an invalid request', () => {
    // Arrange
    const input = [
      null,
      { ...validRequest, id: 102 }
    ];

    // Act
    const result = validateAll(input);

    // Assert
    expect(result.valid).toEqual([
      { ...validRequest, id: 102 }
    ]);

    expect(result.invalid).toEqual([
      {
        index: 0,
        field: 'request',
        message: 'Must be an object.'
      }
    ]);
  });

  test('should not modify the original input array', () => {
    // Arrange
    const input = [
      { ...validRequest },
      { ...validRequest, title: 'Bin' }
    ];

    const original = [
      { ...validRequest },
      { ...validRequest, title: 'Bin' }
    ];

    // Act
    validateAll(input);

    // Assert
    expect(input).toEqual(original);
  });

  test  ('should rethrow errors that are not validation errors', () => {
    // Arrange
    const input = [{
      ...validRequest,

      get id(): number {
        throw new Error('Unexpected error.');
      }
    }];

    // Act
    const action = () => validateAll(input);

    // Assert
    expect(action).toThrow('Unexpected error.');
  });
});
