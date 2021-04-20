import { get, post } from '../network';
import urls from '../urls';

const getList = (params) => get(urls.EVENTS, params);

const getListFavourite = (params) => get(urls.LIST_FAVOURITE_EVENT, params);

const addFavourite = data => post(urls.ADD_FAVOURITE_EVENT, data, {"Content-Type": 'application/json'});

const removeFavourite = data => post(urls.REMOVE_FAVOURITE_EVENT, data, {"Content-Type": 'application/json'});

const nearest = params => get(urls.NEAREST_EVENTS, params, {"Content-Type": 'application/json'});

const getEventDetail = id => get(`${urls.EVENTS}/${id}`);

const checkin = data => post(`${urls.EVENTS}/checkin`, data, {"Content-Type": 'application/json'});

const booking = data => post(`${urls.EVENTS}/booking/add`, data, {"Content-Type": 'application/json'});

const bookingList = params => get(`${urls.EVENTS}/booking/list`, params, {"Content-Type": 'application/json'});

const seenEvents = params => get(`${urls.EVENTS}/seen/list`, params, {"Content-Type": 'application/json'});

const listCommentEvent = (id, params) => get(`${urls.COMMENTS_EVENT}/list-comment/${id}`, params,{"Content-Type": 'application/json'});

const addCommentEvent = params => post(`${urls.COMMENTS_EVENT}/add-comment`, params, {"Content-Type": 'application/json'});

const unBooking = data => post(`${urls.EVENTS}/booking/remove`, data, {"Content-Type": 'application/json'});

const checkout = data => post(`${urls.EVENTS}/checkout`, data, {"Content-Type": 'application/json'});

const registerSales = params => post(`${urls.EVENTS}/register-sales`, params, {"Content-Type": 'application/json'});

const listRankingEvent = params => get(`${urls.EVENTS}-rankings`, params, {"Content-Type": 'application/json'});

export {
  getList,
  addFavourite,
  removeFavourite,
  getListFavourite,
  getEventDetail,
  nearest,
  checkin,
  booking,
  bookingList,
  listCommentEvent,
  addCommentEvent,
  unBooking,
  checkout,
  registerSales,
  seenEvents,
  listRankingEvent,
};
