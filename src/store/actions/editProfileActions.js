import { Alert } from 'react-native';
import actionTypes from './actionTypes';

const authService = require('../../repositories/remote/service/authService');

export const getAuthUserLoadingAction = (bool) => ({
  type: actionTypes.AUTH_USER_IS_LOADING,
  isLoading: bool,
});

export const getAuthUserSuccess = (payload) => ({
  type: actionTypes.AUTH_USER_IS_LOADING_SUCCESS,
  payload,
});

export const getAuthUser = (payload) => (dispatch) => {
  dispatch(getAuthUserLoadingAction(true));
  return authService.getProfileOfMe(payload).then( async res => {
    if (res.status === 200) {
      dispatch(getAuthUserSuccess(res.data));
    }
  }).catch(error => {
    Alert.alert('', error.message)
  }).finally(() => {
    dispatch(getAuthUserLoadingAction(false));
  });
};

export function editDataSteptwoAction(payload, typeData) {
  return {
    type: actionTypes.EDIT_DATA_STEP_TWO_PROFILE,
    payload,
    typeData,
  };
}

export function editDataStepThreeAction(payload) {
  return {
    type: actionTypes.EDIT_DATA_STEP_THREE_PROFILE,
    payload,
  };
}

export function editDataStepFourAction(payload, typeData) {
  return {
    type: actionTypes.EDIT_DATA_STEP_FOUR_PROFILE,
    payload,
    typeData,
  };
}

export function editDataStepOneAction(payload, typeData) {
  return {
    type: actionTypes.EDIT_DATA_PROFILE_STEP_ONE,
    payload,
    typeData,
  };
}

export function registerAccountErrorAction(payload) {
  return {
    type: actionTypes.REGISTER_ACCOUNT_ERROR,
    payload,
  };
}

export function resetStateEditProfile() {
  return {
    type: actionTypes.RESET_STATE_EDIT_PROFILE,
  };
}

export function disableButtonEditAction(bool) {
  console.log(bool, 'bool')
  return {
    type: actionTypes.DISABLE_BUTTON_EDIT_PROFILE,
    isEnable: bool,
  };
}
