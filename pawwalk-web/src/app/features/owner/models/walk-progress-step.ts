import { BookingStatus } from '../../../core/models/booking-status';

export type StepState = 'done' | 'current' | 'todo';

export interface WalkProgressStep {
  status: BookingStatus;
  label: string;
  emoji: string;
}

export interface WalkProgressStepView extends WalkProgressStep {
  state: StepState;
}
