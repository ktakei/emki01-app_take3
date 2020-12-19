import { get } from '../network';
import urls from '../urls';

const getList = (params) => get(urls.NOTIFICATIONS, params);

const detail = (id) => get(`${urls.NOTIFICATIONS}/${id}`);

const unreadCount = () => get(`${urls.NOTIFICATIONS}/amount-unread`);

export {getList, detail, unreadCount};
