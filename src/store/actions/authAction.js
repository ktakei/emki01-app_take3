import messaging from '@react-native-firebase/messaging';
import actionTypes from './actionTypes';
import { save, clearAccessToken } from '../../repositories/sessionRepo';
import {
  login,
} from '../../repositories/authRepo';
import LoginRequest from '../../repositories/remote/request/auth/LoginRequest';
import notify from '../../utils/notify';
import { saveUser } from '../../repositories/local/sessionLocal';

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

export const asyncLoginAction = (payload) => async (dispatch) => {
  dispatch(loginLoadingAction(true));
  try {
    const loginRequest = new LoginRequest();
    loginRequest.addParam(LoginRequest.Keys.EMAIL, payload.email);
    loginRequest.addParam(LoginRequest.Keys.PASSWORD, payload.password);
    loginRequest.addParam(LoginRequest.Keys.LOGIN_TYPE, 'user');
    if (!messaging().isDeviceRegisteredForRemoteMessages) {
      await messaging().registerDeviceForRemoteMessages();
    }
    const fcmToken = await messaging().getToken();
    loginRequest.addParam(LoginRequest.Keys.FCM_TOKEN, fcmToken);

    return login(loginRequest).then(async (res) => {
      if (res && res.user) {
        await notify.registerDeviceForRemoteMessages();
        dispatch(loginErrorAction(false));
        const { user } = res;
        if (res.token) {
          save(res.token);
          saveUser(user);
          dispatch(isLoggedSuccess(true));
          dispatch(loginSuccessAction(user));
        }
      } else {
        dispatch(loginErrorAction(true, res.message));
      }
      dispatch(loginLoadingAction(false));
    }).catch(e => {
      console.log(e);
    });
  } catch (e) {
    console.log(e);
  }
};

// Logout
export const logoutAction = (bool) => ({
  type: actionTypes.LOGOUT,
  isLogged: bool,
});

export const asyncLogoutAction = (payload) => async (dispatch) => {
  authService.logout({fcm_token: await messaging().getToken()})
    .then(async (res) => {
      await notify.unregisterDeviceForRemoteMessages();
      clearAccessToken();
      dispatch(logoutAction());
  });
}

export const clearSession = () => async (dispatch) => {
  await clearAccessToken();
  await dispatch(logoutAction(false));
};
