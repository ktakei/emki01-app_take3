import { INCREMENT, DECREMENT } from './actionTypes';

// Tăng với giá trị step
export const increaseAction = (step) => ({
  type: INCREMENT,
  step
});

// Giảm với giá trị step
export const decreaseAction = (step) => ({
  type: DECREMENT,
  step
});