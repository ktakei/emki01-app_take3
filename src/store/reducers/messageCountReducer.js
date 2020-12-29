import actionTypes from '../actions/actionTypes';

const initialState = {
  unread: 0,
};

const messageCount = (state = initialState, action) => {
  const { type, payload } = action;
  switch (type) {
    case actionTypes.UPDATE_UNREAD_MESSAGE:
      return {
        unread: payload
      };
    default:
      return state;
  }
};

export default messageCount;
