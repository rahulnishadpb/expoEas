import * as ActionTypes from '../actions/ActionTypes';

/**
 *  Get url reducers to maintain state
 */
const INITIAL_STATE = {
  isLoading: false,
};

export default (state = INITIAL_STATE, action) => {
  switch (action.type) {
    case ActionTypes.CLEAR_URL_DATA:
      const oldState = {
        ...state,
      };
      delete oldState[action.payload];
      return {
        ...oldState,
      };
    case ActionTypes.SUCCESS_GET_URL_API:
      if (action.key) {
        return {
          ...state,
          [action.key]: action.payload,
          isLoading: false,
        };
      }
      return {...state, isLoading: false};
    case ActionTypes.FAILURE_GET_URL_API:
      return {
        ...state,
        isLoading: false,
      };
    case ActionTypes.LOADING_GET_URL_API:
      return {
        ...state,
        isLoading: true,
      };
    case ActionTypes.SUCCESS_POST_URL_API:
      if (action.key) {
        return {
          ...state,
          [action.key]: action.payload,
          isLoading: false,
        };
      }
      return {...state, isLoading: false};
    case ActionTypes.FAILURE_POST_URL_API:
      return {
        ...state,
        isLoading: false,
      };
    case ActionTypes.LOADING_POST_URL_API:
      return {
        ...state,
        isLoading: true,
      };
    default:
      return state;
  }
};
