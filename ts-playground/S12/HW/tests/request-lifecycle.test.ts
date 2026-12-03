import { describe, test, expect } from 'vitest';

import { transition } from '../src/request-lifecycle';

import type {
  RequestState,
  RequestAction
} from '../src/request-lifecycle';
describe('Valid transitions', () => {

  test('Changes Submitted to InReview when assigned', () => {
    // Arrange
    const state: RequestState = {
      status: 'Submitted'
    };

    const action: RequestAction = {
      type: 'Assign',
      assignee: 'Clerk1'
    };

    // Act
    const result = transition(state, action);

    // Assert
    expect(result).toEqual({
      status: 'InReview',
      assignee: 'Clerk1'
    });
  });


  test('Changes InReview to WaitingForInfo when information is requested', () => {
    // Arrange
    const state: RequestState = {
      status: 'InReview',
      assignee: 'Clerk1'
    };

    const action: RequestAction = {
      type: 'RequestInfo',
      question: 'What is the exact location?'
    };

    // Act
    const result = transition(state, action);

    // Assert
    expect(result).toEqual({
      status: 'WaitingForInfo',
      question: 'What is the exact location?'
    });
  });


  test('Changes WaitingForInfo to InReview when information is provided', () => {
    // Arrange
    const state: RequestState = {
      status: 'WaitingForInfo',
      question: 'What is the exact location?'
    };

    const action: RequestAction = {
      type: 'ProvideInfo',
      assignee: 'Clerk1'
    };

    // Act
    const result = transition(state, action);

    // Assert
    expect(result).toEqual({
      status: 'InReview',
      assignee: 'Clerk1'
    });
  });


  test('Changes InReview to Resolved when resolved', () => {
    // Arrange
    const state: RequestState = {
      status: 'InReview',
      assignee: 'Clerk1'
    };

    const action: RequestAction = {
      type: 'Resolve',
      resolution: 'Streetlight repaired'
    };

    // Act
    const result = transition(state, action);

    // Assert
    expect(result).toEqual({
      status: 'Resolved',
      resolution: 'Streetlight repaired'
    });
  });


  test('Changes InReview to Rejected when rejected', () => {
    // Arrange
    const state: RequestState = {
      status: 'InReview',
      assignee: 'Clerk1'
    };

    const action: RequestAction = {
      type: 'Reject',
      reason: 'Duplicate request'
    };

    // Act
    const result = transition(state, action);

    // Assert
    expect(result).toEqual({
      status: 'Rejected',
      reason: 'Duplicate request'
    });
  });

});


describe('Invalid transitions', () => {

  test('Throws an error when resolving a Submitted request', () => {
    // Arrange
    const state: RequestState = {
      status: 'Submitted'
    };

    const action: RequestAction = {
      type: 'Resolve',
      resolution: 'Problem fixed'
    };

    // Act
    const execute = () => transition(state, action);

    // Assert
    expect(execute).toThrow(
      'Invalid transition: Submitted -> Resolve'
    );
  });


  test('Throws an error when rejecting a Submitted request', () => {
    // Arrange
    const state: RequestState = {
      status: 'Submitted'
    };

    const action: RequestAction = {
      type: 'Reject',
      reason: 'Duplicate request'
    };

    // Act
    const execute = () => transition(state, action);

    // Assert
    expect(execute).toThrow(
      'Invalid transition: Submitted -> Reject'
    );
  });


  test('Throws an error when assigning an InReview request again', () => {
    // Arrange
    const state: RequestState = {
      status: 'InReview',
      assignee: 'Clerk1'
    };

    const action: RequestAction = {
      type: 'Assign',
      assignee: 'Clerk2'
    };

    // Act
    const execute = () => transition(state, action);

    // Assert
    expect(execute).toThrow(
      'Invalid transition: InReview -> Assign'
    );
  });


  test('Throws an error when resolving a WaitingForInfo request', () => {
    // Arrange
    const state: RequestState = {
      status: 'WaitingForInfo',
      question: 'What is the exact location?'
    };

    const action: RequestAction = {
      type: 'Resolve',
      resolution: 'Problem fixed'
    };

    // Act
    const execute = () => transition(state, action);

    // Assert
    expect(execute).toThrow(
      'Invalid transition: WaitingForInfo -> Resolve'
    );
  });


  test('Throws an error when assigning a Resolved request', () => {
    // Arrange
    const state: RequestState = {
      status: 'Resolved',
      resolution: 'Streetlight repaired'
    };

    const action: RequestAction = {
      type: 'Assign',
      assignee: 'Clerk1'
    };

    // Act
    const execute = () => transition(state, action);

    // Assert
    expect(execute).toThrow(
      'Invalid transition: Resolved -> Assign'
    );
  });


  test('Throws an error when resolving a Rejected request', () => {
    // Arrange
    const state: RequestState = {
      status: 'Rejected',
      reason: 'Duplicate request'
    };

    const action: RequestAction = {
      type: 'Resolve',
      resolution: 'Problem fixed'
    };

    // Act
    const execute = () => transition(state, action);

    // Assert
    expect(execute).toThrow(
      'Invalid transition: Rejected -> Resolve'
    );
  });

});


//npx vitest run request-lifecycle.test.ts

