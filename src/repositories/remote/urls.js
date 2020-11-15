import configs from '../../constants/configs';

// const http = configs.development ? 'https://' : 'http://';

const AUTHENTICATION = `${configs.HOST}/api`;

const urls = {
  LOGIN: `${AUTHENTICATION}/auth`,
  RESET_PASSWORD: `${AUTHENTICATION}/reset-password`,
  LOGOUT: `${AUTHENTICATION}/auth/logout`,
  UPLOAD_IMAGE: `${AUTHENTICATION}/upload-file`,
  REGISTER_USER: `${AUTHENTICATION}/users`,
};

export default urls;
