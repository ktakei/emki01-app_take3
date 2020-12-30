import actionTypes from './actionTypes';

export const updateUnreadMessage = (payload) => ({
  type: actionTypes.UPDATE_UNREAD_MESSAGE,
  payload,
});
