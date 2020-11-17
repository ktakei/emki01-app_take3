import Request from '../Request';
import paramKeys from '../paramKeys';

export default class ResetPassword extends Request {
  static Keys = {
    EMAIL: paramKeys.EMAIL,
    LOGIN_TYPE: paramKeys.LOGIN_TYPE,
  };
}
