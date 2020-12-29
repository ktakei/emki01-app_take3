import { post } from '../network';
import urls from '../urls';

const pushNotify = data => post(urls.FCM_PUSH, data, {"Content-Type": 'application/json'});

export {
  pushNotify,
}
