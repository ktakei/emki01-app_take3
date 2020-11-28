import { combineReducers } from 'redux';
import authReducer from './AuthReducer';
import resetPassword from './ResetPasswordReducer';
import createUser from './CreateUserReducer';

const allReducers = combineReducers({
  authReducer,
  resetPassword,
  createUser,
});
export default allReducers;
