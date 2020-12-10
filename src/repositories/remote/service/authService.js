import LoginRequest from '../request/auth/LoginRequest';
import urls from '../urls';
import { post } from "../network/index";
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

function logout(params = {}) {
  const requestHeaders = {
    [headersConst.CONTENT_TYPE]: headersConst.APPLICATION_JSON,
    [headersConst.API_SECURE_KEY]: headersConst.API_KEY
  };
  return post(urls.LOGOUT, params, requestHeaders);
}

function uploadImage(uploadImage: UploadImage) {
  const requestHeaders = {
    [headersConst.CONTENT_TYPE]: headersConst.APPLICATION_JSON,
    [headersConst.API_SECURE_KEY]: headersConst.API_KEY,
    [headersConst.CONTENT_TYPE]: headersConst.MULTIPART_FORM_DATA
  };
  const params = uploadImage.getParams();
  return post(urls.UPLOAD_IMAGE, {file: {
      uri: params.uri,
      // type: data.type,
      name: 'image.jpg',
    }}, requestHeaders);

}

function registerUser(data) {
  const requestHeaders = {
    [headersConst.API_SECURE_KEY]: headersConst.API_KEY,
    [headersConst.ACCEPT]: headersConst.APPLICATION_JSON,
    [headersConst.CONTENT_TYPE]: headersConst.APPLICATION_JSON,
  };
  return post(urls.REGISTER_USER, data, requestHeaders);
}

module.exports = {
  login,
  resetPassword,
  logout,
  uploadImage,
  registerUser,
};
