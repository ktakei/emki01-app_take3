import actionTypes from '../actions/actionTypes';

const initialState = {
  hasError: false,
  isLoading: false,
  dataReset: "",
};

const resetPassword = (state = initialState, action) => {
  const { type, payload } = action;
  switch (type) {
    case actionTypes.RESET_PASSWORD_SUCCESS:
      return {
        ...state,
        dataReset: payload,
        isLoading: false,
        hasError: false
      };
    case actionTypes.RESET_PASSWORD_ERROR:
      return {
        ...state,
        hasError: action.hasError,
        isLoading: false
      };
    case actionTypes.RESET_PASSWORD_IS_LOADING:
      return {
        ...state,
        isLoading: action.isLoading,
        hasError: false
      };
    default:
      return state;
  }
};

export default resetPassword;
