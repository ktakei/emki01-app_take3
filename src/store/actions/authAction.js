import actionTypes from './actionTypes';
import { save, clearAccessToken } from '../../repositories/sessionRepo';
import {
  login,
} from '../../repositories/authRepo';
import LoginRequest from '../../repositories/remote/request/auth/LoginRequest';

const authService = require('../../repositories/remote/service/authService');
// Login
export const loginSuccessAction = (payload) => ({
  type: actionTypes.LOGIN_SUCCESS,
  payload,
});

export const isLoggedSuccess = (bool) => ({
  type: actionTypes.IS_LOGGED,
  isLogged: bool,
});

export const loginErrorAction = (bool, messageError) => ({
  type: actionTypes.LOGIN_ERROR,
  hasError: bool,
  messageError,
});

export const loginLoadingAction = (bool) => ({
  type: actionTypes.LOGIN_IS_LOADING,
  isLoading: bool,
});

export const asyncLoginAction = (payload) => (dispatch) => {
  dispatch(loginLoadingAction(true));
  const loginRequest = new LoginRequest();
  loginRequest.addParam(LoginRequest.Keys.EMAIL, payload.email);
  loginRequest.addParam(LoginRequest.Keys.PASSWORD, payload.password);
  loginRequest.addParam(LoginRequest.Keys.LOGIN_TYPE, 'user');
  return login(loginRequest).then((res) => {
    if (res && res.user) {
      dispatch(loginLoadingAction(false));
      dispatch(loginErrorAction(false));
      const { user } = res;
      if (res.token) {
        dispatch(isLoggedSuccess(true));
        save(res.token);
        dispatch(loginSuccessAction(user));
      }
    } else {
      dispatch(loginErrorAction(true, res));
      dispatch(loginLoadingAction(false));
    }
  });
};
// Logout
export const logoutAction = (bool) => ({
  type: actionTypes.LOGOUT,
  isLogged: bool,
});

export const asyncLogoutAction = (payload) => (dispatch) => authService.logout().then((res) => {
  clearAccessToken();
  dispatch(logoutAction());
});
