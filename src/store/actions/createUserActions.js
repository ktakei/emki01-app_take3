import { Alert } from 'react-native';
import {
  uploadImage,
} from '../../repositories/authRepo';
import UploadImage from '../../repositories/remote/request/auth/UploadImage';
import actionTypes from './actionTypes';
import { navigateAction } from './navigationActions';
import i18n from '../../translations';
import { loginLoadingAction } from './authAction';

const authService = require('../../repositories/remote/service/authService');

export const updateImageData = (payload) => ({
  type: actionTypes.UPDATE_IMAGE_DATA,
  payload,
});

export const updateUserData = (payload) => ({
  type: actionTypes.UPDATE_USER_DATA,
  payload,
});

export const registerUserLoadingAction = (bool) => ({
  type: actionTypes.REGISTER_USER_IS_LOADING,
  isLoading: bool,
});

export const uploadImageAction = (payload) => (dispatch) => {
  const uploadImageRequest = new UploadImage();
  uploadImageRequest.addParam(UploadImage.Keys.URI, payload.uri);
  return uploadImage(payload);
};

export const asyncCheckEmailAction = (payload) => (dispatch) => {
  registerUserLoadingAction(true);
  return authService.registerUser(payload).then((res) => {
    if(res.errors.email) {
      Alert.alert('', "このメールアドレスは既に登録済みです");
      registerUserLoadingAction(false);
    } else {
      dispatch(updateUserData(payload));
      dispatch(
        navigateAction({
          name: 'RegisterUserInformation',
          params: {},
        }),
      )}
    dispatch(loginLoadingAction(false));
  });
};

export const asyncRegisterUserAction = (payload) => (dispatch) => {
  registerUserLoadingAction(true);
  return authService.registerUser(payload).then(res => {
    if (res.status === 201) {
      dispatch(
        navigateAction({
          name: 'RegisterInformationFinished',
          params: {},
        }),
      )
    } else {
      Alert.alert(i18n.t('registerUser.anErrorHasOccurred'))
    }
    dispatch(loginLoadingAction(false));
  }).catch(error => {
    console.log(error, 'Error');
    Alert.alert('', error.message)
  }).finally(() => {
    registerUserLoadingAction(false);
  });
};
