import { useSelector } from 'react-redux';
import {
  uploadImage,
} from '../repositories/authRepo';
import UploadImage from '../repositories/remote/request/auth/UploadImage';
import actionTypes from './actionTypes';

export const updateImageData = (payload) => ({
  type: actionTypes.UPDATE_IMAGE_DATA,
  payload,
});

export const updateUserData = (payload) => ({
  type: actionTypes.UPDATE_USER_DATA,
  payload,
});

export const uploadImageAction = (payload) => (dispatch) => {
  const uploadImageRequest = new UploadImage();
  uploadImageRequest.addParam(UploadImage.Keys.URI, payload.uri);
  return uploadImage(uploadImageRequest);
};
