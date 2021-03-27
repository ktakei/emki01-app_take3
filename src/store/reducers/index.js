import { combineReducers } from 'redux';
import authReducer from './AuthReducer';
import resetPassword from './ResetPasswordReducer';
import createUser from './CreateUserReducer';
import messageCount from './messageCountReducer';
import editProfileReducer from './EditProfileReducer';

const allReducers = combineReducers({
  authReducer,
  resetPassword,
  createUser,
  messageCount,
  editProfileReducer,
});
export default allReducers;
