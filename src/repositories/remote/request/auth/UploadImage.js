import Request from '../Request';
import paramKeys from '../paramKeys';

export default class UploadImage extends Request {
  static Keys = {
    URI: paramKeys.URI,
  };
}
