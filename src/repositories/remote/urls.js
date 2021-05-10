import configs from '../../constants/configs';

// const http = configs.development ? 'https://' : 'http://';

const API_URL = `${configs.HOST}/api`;

const urls = {
  LOGIN: `${API_URL}/auth`,
  RESET_PASSWORD: `${API_URL}/reset-password`,
  LOGOUT: `${API_URL}/auth/logout`,
  UPLOAD_IMAGE: `${API_URL}/upload-file`,
  REGISTER_USER: `${API_URL}/users`,
  SELLERS: `${API_URL}/sellers`,
  EVENTS: `${API_URL}/events`,
  LIST_FAVOURITE_EVENT: `${API_URL}/events/favourite/list`,
  ADD_FAVOURITE_EVENT: `${API_URL}/events/favourite/add`,
  REMOVE_FAVOURITE_EVENT: `${API_URL}/events/favourite/remove`,
  NEAREST_EVENTS: `${API_URL}/events-nearest`,
  NOTIFICATIONS: `${API_URL}/notifications`,
  FCM_PUSH: `${API_URL}/fcm-push`,
  COMMENTS_EVENT: `${API_URL}/comments/event`,
  DOMAIN_IMG: `${configs.HOST}/storage/images`,
  ME: `${API_URL}/auth/user`,
  EDIT_USER: `${API_URL}/users`,
  CHANGE_PASSWORD: `${API_URL}/auth/change-password`,
  CHECK_EMAIL: `${API_URL}/check-email`
};

export default urls;
