import actionTypes from '../actions/actionTypes';

const initialState = {
  isLogged: false,
  isLoading: false,
  messageError: "",
  isSuccess: false,
  user: null,
};

const editProfileReducer = (state = initialState, action) => {
  const { type, payload, isLoading } = action;
  switch (type) {
    case actionTypes.AUTH_USER_IS_LOADING:
      return {
        ...state,
        isLoading,
      };
    case actionTypes.AUTH_USER_IS_LOADING_SUCCESS:
      return {
        ...state,
        user: payload,
        isLoading: false,
        isSuccess: true,
      };
    default:
      return state;
  }
};

export default editProfileReducer;
