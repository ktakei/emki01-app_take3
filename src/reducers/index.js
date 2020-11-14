import { combineReducers } from 'redux';
import counterReducers from './CounterReducers';
import authReducer from './AuthReducer';
import resetPassword from './ResetPasswordReducer';

const allReducers = combineReducers({
  counterReducers,
  authReducer,
  resetPassword,
});
export default allReducers;
