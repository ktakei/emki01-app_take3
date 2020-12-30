import { get } from '../network';
import urls from '../urls';

const getList = (params) => get(urls.NOTIFICATIONS, params);

const detail = (id) => get(`${urls.NOTIFICATIONS}/${id}`);

const unreadCount = () => get(`${urls.NOTIFICATIONS}/amount-unread`);

const getListNoticeAdmin = (params) => get(`${urls.NOTIFICATIONS}/admin/list`, params);

const countNoticeAdmin = () => get(`${urls.NOTIFICATIONS}/admin/amount-unread`);

export {getList, detail, unreadCount, getListNoticeAdmin, countNoticeAdmin};
