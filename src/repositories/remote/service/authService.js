import LoginRequest from '../request/auth/LoginRequest';
import urls from '../urls';
import { post, patch, get } from "../network/index";
import headersConst from "../network/headers";

function login(loginRequest: LoginRequest) {
  const requestHeaders = {
    [headersConst.CONTENT_TYPE]: headersConst.APPLICATION_JSON,
    [headersConst.API_SECURE_KEY]: headersConst.API_KEY
  };
  const params = loginRequest.getParams();
  return post(urls.LOGIN, params, requestHeaders);
}

function resetPassword(resetPassword: ResetPassword) {
  const requestHeaders = {
    [headersConst.CONTENT_TYPE]: headersConst.APPLICATION_JSON,
    [headersConst.API_SECURE_KEY]: headersConst.API_KEY
  };
  const params = resetPassword.getParams();
  return post(urls.RESET_PASSWORD, params, requestHeaders);
}

function checkEmail(params) {
  const requestHeaders = {
    [headersConst.CONTENT_TYPE]: headersConst.APPLICATION_JSON,
    [headersConst.API_SECURE_KEY]: headersConst.API_KEY
  };
  return post(urls.CHECK_EMAIL, params, requestHeaders);
}

function logout(params = {}) {
  const requestHeaders = {
    [headersConst.CONTENT_TYPE]: headersConst.APPLICATION_JSON,
    [headersConst.API_SECURE_KEY]: headersConst.API_KEY
  };
  return post(urls.LOGOUT, params, requestHeaders);
}

function uploadImage(data) {
  const requestHeaders = {
    [headersConst.CONTENT_TYPE]: headersConst.APPLICATION_JSON,
    [headersConst.API_SECURE_KEY]: headersConst.API_KEY,
    [headersConst.CONTENT_TYPE]: headersConst.MULTIPART_FORM_DATA
  };
  return post(urls.UPLOAD_IMAGE, data, requestHeaders);
}

function registerUser(data) {
  const requestHeaders = {
    [headersConst.API_SECURE_KEY]: headersConst.API_KEY,
    [headersConst.ACCEPT]: headersConst.APPLICATION_JSON,
    [headersConst.CONTENT_TYPE]: headersConst.APPLICATION_JSON,
  };
  return post(urls.REGISTER_USER, data, requestHeaders);
}

const uploadImg = (params) => {
  const requestHeaders = {
    [headersConst.CONTENT_TYPE]: headersConst.MULTIPART_FORM_DATA,
    [headersConst.API_SECURE_KEY]: headersConst.API_KEY,
    [headersConst.ACCEPT]: headersConst.APPLICATION_JSON
  };
  return post(urls.UPLOAD_IMAGE, params, requestHeaders);
}

function getProfileOfMe(params) {
  const requestHeaders = {
    [headersConst.API_SECURE_KEY]: headersConst.API_KEY,
    [headersConst.ACCEPT]: headersConst.APPLICATION_JSON,
    [headersConst.CONTENT_TYPE]: headersConst.APPLICATION_JSON,
  };
  return get(urls.ME, params, requestHeaders);
}

module.exports = {
  login,
  resetPassword,
  logout,
  uploadImage,
  registerUser,
  uploadImg,
  getProfileOfMe,
  checkEmail,
};
