import axios from 'axios';
import {Alert} from 'react-native';
import headerConst from './headers';
import {getToken} from "../../local/sessionLocal";
import store from '../../../store';
import { clearSession } from  '../../../store/actions/authAction';
import i18n from '../../../translations';

const TIMEOUT = 60000;
export const networkState = {
  unAuthorize: true,
};

const timeOutResponse = {
  ERROR_CODE: 'time_out',
  MESSAGE: 'The Connection has time out!',
};

export const handleUnAuthorize = async () => {
  setTimeout(() => {
    Alert.alert('', i18n.t('accountIsDelete'), [
      {
        text: 'Ok',
        onPress: () => {store.dispatch(clearSession())},
      },
    ])
  }, 100);
}

async function getDefaultHeader() {
  const accessToken = await getToken();
  return {
    Accept: 'application/json',
    Authorization: `Bearer ${accessToken}`,
    'Content-Type': 'multipart/form-data',
    'Api-secure-key': headerConst.API_KEY,
  };
}

async function handleResponse(response) {
  // console.log(response, 'response')
  if (!response) {
    return timeOutResponse;
  }

  const result = await response.data;
  if (!!result && result.error === 'Unauthorized') {
    throw new Error('Unauthorized');
  }
  return result;
}

export async function get(url, params, headers) {
  const body = [];
  const defaultHeader = await getDefaultHeader();
  const requestHeaders = { ...defaultHeader, ...headers };

  if (params) {
    const keys = Object.keys(params);
    keys.forEach((key) => {
      body.push(
        `${key}=${params[key] === false ? 'false' : params[key] ?? ''}`,
      );
    });
  }
  const strQuery = body.join('&');
  const finalUrl = params ? `${url}?${strQuery}` : `${url}`;
  let response = null;
  try {
    response = await axios.get(finalUrl, {
      headers: requestHeaders,
      timeout: TIMEOUT,
      responseType: 'json',
    });
    if (response.status === 401) {
      await handleUnAuthorize();
    }
  } catch (error) {
    if (error.response?.status === 401) {
      await handleUnAuthorize();
    }
    response = await error.response;
  }
  return handleResponse(response);
}

export async function post(url, params, headers) {
  let response = null;
  const defaultHeader = await getDefaultHeader();
  const requestHeaders = { ...defaultHeader, ...headers };
  const formData = new FormData();
  if (params) {
    const keys = Object.keys(params);
    keys.forEach((key) => {
      formData.append(key, params[key]);
    });
  }
  const isJson =
    requestHeaders[headerConst.CONTENT_TYPE] &&
    requestHeaders[headerConst.CONTENT_TYPE] === headerConst.APPLICATION_JSON;
  try {
    response = await axios.post(
      url,
      isJson ? JSON.stringify(params) : formData,
      {
        headers: requestHeaders,
        timeout: TIMEOUT,
        responseType: 'json',
      },
    );
    console.log(response);
    if (response.status === 401) {
      await handleUnAuthorize();
    }
  } catch (error) {
    console.log(error);
    if (error.response?.status === 401) {
      await handleUnAuthorize();
    }
    response = await error.response;
  }

  return handleResponse(response);
}

export async function patch(url, params, headers) {
  let response = null;
  const defaultHeader = await getDefaultHeader();
  const requestHeaders = { ...defaultHeader, ...headers };
  const formData = new FormData();
  if (params) {
    const keys = Object.keys(params);
    keys.forEach((key) => {
      formData.append(key, params[key]);
    });
  }

  const isJson =
    requestHeaders[headerConst.CONTENT_TYPE] &&
    requestHeaders[headerConst.CONTENT_TYPE] === headerConst.APPLICATION_JSON;
  try {
    response = await axios.patch(
      url,
      isJson ? JSON.stringify(params) : formData,
      {
        headers: requestHeaders,
        timeout: TIMEOUT,
        responseType: 'json',
      },
    );
    console.log('response', response);
  } catch (error) {
    response = await error.response;
  }

  return handleResponse(response);
}

export async function _delete(url, params, headers) {
  const body = [];
  const defaultHeader = await getDefaultHeader();
  const requestHeaders = { ...defaultHeader, ...headers };
  if (params) {
    const keys = Object.keys(params);
    keys.forEach((key) => {
      body.push(`${key}=${params[key]}`);
    });
  }
  const strQuery = body.join('&');
  const finalUrl = params ? `${url}?${strQuery}` : `${url}`;
  let response = null;
  try {
    response = await axios.delete(finalUrl, {
      headers: requestHeaders,
      timeout: TIMEOUT,
      responseType: 'json',
    });
    // if (response.status === 401 || response.status === 403) {
    //   handleUnAuthorize();
    // }
  } catch (error) {
    // if (error.response?.status === 401 || error.response?.status === 403) {
    //   handleUnAuthorize();
    // }
    response = await error.response;
  }
  return handleResponse(response);
}
