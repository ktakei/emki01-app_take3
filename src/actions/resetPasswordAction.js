import { Alert } from 'react-native';
import actionTypes from "./actionTypes";
import {
  resetPassword
} from '../repositories/authRepo';
import ResetPassword from '../repositories/remote/request/auth/ResetPassword';
import {navigateAction} from './navigationActions';

// Login
export const resetPasswordSuccessAction = (payload) => ({
  type: actionTypes.RESET_PASSWORD_SUCCESS,
  payload,
});

export const resetPasswordErrorAction = (bool) => ({
  type: actionTypes.RESET_PASSWORD_ERROR,
  hasError: bool,
});

export const resetPasswordLoadingAction = (bool) => ({
  type: actionTypes.RESET_PASSWORD_IS_LOADING,
  isLoading: bool,
});

export const asyncResetPasswordAction = (payload) => (dispatch) => {
  dispatch(resetPasswordLoadingAction(true));
  const resetPasswordRequest = new ResetPassword();
  resetPasswordRequest.addParam(ResetPassword.Keys.EMAIL, payload.email);
  return resetPassword(resetPasswordRequest).then((res) => {
    if (res.status === 200) {
      dispatch(resetPasswordLoadingAction(false));
      dispatch(resetPasswordErrorAction(false));
      dispatch(resetPasswordSuccessAction(res));
      Alert.alert('', res.message, [
        {
          text: 'OK',
          onPress: () =>  dispatch(
            navigateAction({
              name: 'ResetPasswordSuccess',
              params: {},
            }),
          )
        },
      ]);
    } else {
      dispatch(resetPasswordErrorAction(true));
      dispatch(resetPasswordLoadingAction(false));
      Alert.alert(res.message)
    }
  });
};

