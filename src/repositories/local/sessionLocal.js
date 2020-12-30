import AsyncStorage from '@react-native-community/async-storage';

const KEY_SESSION = 'access_token';
const KEY_USER = 'user';
const KEY_REFRESH = 'refresh_token';

async function getAccessToken() {
  const session = await AsyncStorage.getItem(KEY_SESSION);
  return session || '';
}

function saveUser(user) {
  return AsyncStorage.setItem(KEY_USER, JSON.stringify(user));
}

async function getUser() {
  const user = JSON.parse(await AsyncStorage.getItem(KEY_USER));
  return user || null;
}

async function getToken() {
  const token = await AsyncStorage.getItem(KEY_SESSION);
  return token || null;
}

async function getRefreshToken() {
  const session = await AsyncStorage.getItem(KEY_REFRESH);
  return session || '';
}

function save(accessToken) {
  return AsyncStorage.setItem(KEY_SESSION, accessToken);
}

function saveRefreshToken(refreshToken) {
  return AsyncStorage.setItem(KEY_REFRESH, refreshToken);
}

function clearAccessToken() {
  return AsyncStorage.removeItem(KEY_SESSION);
}

export {
  getAccessToken,
  save,
  clearAccessToken,
  getRefreshToken,
  saveRefreshToken,
  getToken,
  saveUser,
  getUser,
};
