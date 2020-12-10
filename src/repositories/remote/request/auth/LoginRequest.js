import Request from '../Request';
import paramKeys from '../paramKeys';

export default class LoginRequest extends Request {
  static Keys = {
    EMAIL: paramKeys.EMAIL,
    PASSWORD: paramKeys.PASSWORD,
    LOGIN_TYPE: paramKeys.LOGIN_TYPE,
    FCM_TOKEN: paramKeys.FCM_TOKEN,
  };
}
