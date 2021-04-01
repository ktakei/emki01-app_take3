/* eslint-disable import/prefer-default-export */
import urls from '../urls';
import { patch, post } from "../network/index";
import headersConst from "../network/headers";

export const editProfile = (id, params) => {
    const requestHeaders = {
      [headersConst.CONTENT_TYPE]: headersConst.APPLICATION_JSON,
      [headersConst.API_SECURE_KEY]: headersConst.API_KEY,
      [headersConst.ACCEPT]: headersConst.APPLICATION_JSON
    };
    return patch(`${urls.EDIT_USER}/${id}`, params, requestHeaders);
}

export const changePassword = (params) => {
  const requestHeaders = {
    [headersConst.CONTENT_TYPE]: headersConst.APPLICATION_JSON,
    [headersConst.API_SECURE_KEY]: headersConst.API_KEY,
    [headersConst.ACCEPT]: headersConst.APPLICATION_JSON
  };
  return post(urls.CHANGE_PASSWORD, params, requestHeaders);
}