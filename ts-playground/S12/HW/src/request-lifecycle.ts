// Homework tasks:
// Model the request lifecycle as types: a discriminated union of states (Submitted, InReview with assignee, WaitingForInfo with question, Resolved with resolution, Rejected with reason)
// Write transition(state, action) that returns the next state or throws for an invalid transition
// Cover it with unit tests: every valid transition and at least 4 invalid ones


// Request states

export type Submitted = {
  status: 'Submitted';
};

export type InReview = {
  status: 'InReview';
  assignee: string;
};

export type WaitingForInfo = {
  status: 'WaitingForInfo';
  question: string;
};

export type Resolved = {
  status: 'Resolved';
  resolution: string;
};

export type Rejected = {
  status: 'Rejected';
  reason: string;
};


// Discriminated union of states

export type RequestState =
  | Submitted
  | InReview
  | WaitingForInfo
  | Resolved
  | Rejected;


// Discriminated union of actions

export type RequestAction =
  | { type: 'Assign'; assignee: string }
  | { type: 'RequestInfo'; question: string }
  | { type: 'ProvideInfo'; assignee: string }
  | { type: 'Resolve'; resolution: string }
  | { type: 'Reject'; reason: string };


/*
 * Supported transitions:
 *
 * Current state   | Action      | Next state
 * ------------------------------------------------
 * Submitted       | Assign      | InReview
 * InReview        | RequestInfo | WaitingForInfo
 * WaitingForInfo  | ProvideInfo | InReview
 * InReview        | Resolve     | Resolved
 * InReview        | Reject      | Rejected
 *
 * Resolved and Rejected are final states.
 * All other transitions are invalid and throw an error.
 */


// Transition function

export function transition(
  state: RequestState,
  action: RequestAction
): RequestState {

  // Submitted -> InReview
  if (state.status === 'Submitted' && action.type === 'Assign') {
    return {
      status: 'InReview',
      assignee: action.assignee
    };
  }

  // InReview -> WaitingForInfo
  if (state.status === 'InReview' && action.type === 'RequestInfo') {
    return {
      status: 'WaitingForInfo',
      question: action.question
    };
  }

  // WaitingForInfo -> InReview
  if (state.status === 'WaitingForInfo' && action.type === 'ProvideInfo') {
    return {
      status: 'InReview',
      assignee: action.assignee
    };
  }

  // InReview -> Resolved
  if (state.status === 'InReview' && action.type === 'Resolve') {
    return {
      status: 'Resolved',
      resolution: action.resolution
    };
  }

  // InReview -> Rejected
  if (state.status === 'InReview' && action.type === 'Reject') {
    return {
      status: 'Rejected',
      reason: action.reason
    };
  }

  // Invalid transition
  throw new Error(
    `Invalid transition: ${state.status} -> ${action.type}`
  );
}
