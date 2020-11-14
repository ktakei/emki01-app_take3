const sessionLocal = require('./local/sessionLocal');

export function save(session) {
  return sessionLocal.save(session);
}

export function getAccessToken() {
  return sessionLocal.getAccessToken();
}

export function getRefreshToken() {
  return sessionLocal.getRefreshToken();
}

export function clearAccessToken() {
  return sessionLocal.clearAccessToken();
}

export function saveRefreshToken(token) {
  return sessionLocal.saveRefreshToken(token);
}