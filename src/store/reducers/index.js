import { combineReducers } from 'redux';
import authReducer from './AuthReducer';
import resetPassword from './ResetPasswordReducer';
import createUser from './CreateUserReducer';
import messageCount from './messageCountReducer';

const allReducers = combineReducers({
  authReducer,
  resetPassword,
  createUser,
  messageCount
});
export default allReducers;
