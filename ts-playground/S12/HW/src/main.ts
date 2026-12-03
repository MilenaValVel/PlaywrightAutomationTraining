import { transition } from './request-lifecycle';
import type { RequestState } from './request-lifecycle';

let state: RequestState = {
  status: 'Submitted'
};

state = transition(state, {
  type: 'Assign',
  assignee: 'Clerk1'
});

console.log(state);

state = transition(state, {
  type: 'Resolve',
  resolution: 'Streetlight repaired'
});

console.log(state);


//npx tsx main.ts 