import { get } from '../network';
import urls from '../urls';

const getList = (params) => get(urls.SELLERS, params);

export default getList;
