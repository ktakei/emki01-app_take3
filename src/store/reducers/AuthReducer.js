import actionTypes from '../actions/actionTypes';

const initialState = {
  isLogged: false,
  hasError: false,
  isLoading: false,
  messageError: "",
  user: null,
};

const authReducer = (state = initialState, action) => {
  const { type, payload } = action;
  switch (type) {
    case actionTypes.IS_LOGGED:
      return {
        ...state,
        isLogged: action.isLogged,
        isLoading: false,
        hasError: false
      };
    case actionTypes.LOGIN_SUCCESS:
      return {
        ...state,
        user: payload,
        isLoading: false,
      };
    case actionTypes.LOGIN_ERROR:
      return {
        ...state,
        hasError: action.hasError,
        isLoading: false,
        messageError: action.messageError,
      };
    case actionTypes.LOGIN_IS_LOADING:
      return {
        ...state,
        isLoading: action.isLoading,
        hasError: false
      };
    case actionTypes.LOGOUT:
      return {
        ...state,
        isLogged: action.isLogged,
        isLoading: false,
      };
    default:
      return state;
  }
};

export default authReducer;
