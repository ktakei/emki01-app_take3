import { get } from '../network';
import urls from '../urls';

const getList = (params) => get(urls.EVENTS, params);

export default getList;
