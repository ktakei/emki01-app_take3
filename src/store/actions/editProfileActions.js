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

export function editDataStepOneAction(payload, typeData) {
  return {
    type: actionTypes.EDIT_DATA_PROFILE_STEP_ONE,
    payload,
    typeData,
  };
}
