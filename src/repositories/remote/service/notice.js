import { get } from '../network';
import urls from '../urls';

const getList = (params) => get(urls.NOTIFICATIONS, params);

export {getList};
