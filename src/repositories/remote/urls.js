import configs from '../../constants/configs';

// const http = configs.development ? 'https://' : 'http://';

const AUTHENTICATION = `${configs.HOST}/api`;

const urls = {
  LOGIN: `${AUTHENTICATION}/auth`,
  RESET_PASSWORD: `${AUTHENTICATION}/reset-password`,
  LOGOUT: `${AUTHENTICATION}/auth/logout`,
  REGISTER_USER: `${AUTHENTICATION}/users`,
};

export default urls;
