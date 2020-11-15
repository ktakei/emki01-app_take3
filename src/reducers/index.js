import { combineReducers } from 'redux';
import counterReducers from './CounterReducers';
import authReducer from './AuthReducer';
import resetPassword from './ResetPasswordReducer';
import createUser from './CreateUserReducer';

const allReducers = combineReducers({
  counterReducers,
  authReducer,
  resetPassword,
  createUser,
});
export default allReducers;
