import actionTypes from '../actions/actionTypes';

const initialState = {
  userData: [],
  imageData: [],
  isLoading: false,
};

const createUser = (state = initialState, action) => {
  const { type, payload } = action;
  switch (type) {
    case actionTypes.UPDATE_IMAGE_DATA:
      return {
        ...state,
        imageData: payload,
      };
    case actionTypes.UPDATE_USER_DATA:
      return {
        ...state,
        userData: payload,
      };
    case actionTypes.REGISTER_USER_IS_LOADING:
      return {
        ...state,
        isLoading: action.isLoading,
      };
    default:
      return state;
  }
};

export default createUser;
