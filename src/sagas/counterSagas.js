import { takeEvery } from 'redux-saga/effects';
import { INCREMENT, DECREMENT} from '../actions/actionTypes';

// takeEvery khi thực hiện một hành động nào đó nó sẻ gọi một hàm trước khi dispatch vào reducers

// eslint-disable-next-line require-yield
function* increment() {
  // eslint-disable-next-line no-console
  console.log(`This is increment saga`);
}

export function* watchIncrement() {
  yield takeEvery(INCREMENT, increment);
}

// eslint-disable-next-line require-yield
function* decrement() {
  // eslint-disable-next-line no-console
  console.log(`This is decrement saga`);
}

export function* watchDecrement() {
  yield takeEvery(DECREMENT, decrement);
}