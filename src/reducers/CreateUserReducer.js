import actionTypes from '../actions/actionTypes';

const initialState = {
  imageData: [],
};

const createUser = (state = initialState, action) => {
  const { type, payload } = action;
  switch (type) {
    case actionTypes.UPDATE_IMAGE_DATA:
      return {
        ...state,
        imageData: payload,
      };
    default:
      return state;
  }
};

export default createUser;
