import * as ActionTypes from '../actions/ActionTypes';

/**
 *  Upload reducer to maintain state
 */
const INITIAL_STATE = {
  isLoading: false,
};

export default (state = INITIAL_STATE, action) => {
  switch (action.type) {
    case ActionTypes.SUCCESS_GET_SIGNED_URL:
      return {...state, isLoading: false};
    case ActionTypes.FAILURE_GET_SIGNED_URL:
      return {...state, isLoading: false};
    case ActionTypes.LOADING_GET_SIGNED_URL:
      return {...state, isLoading: false};
    case ActionTypes.SUCCESS_OCR:
      return {...state, isLoading: false};
    case ActionTypes.FAILURE_OCR:
      return {...state, isLoading: false};
    case ActionTypes.LOADING_OCR:
      return {...state, isLoading: true};
    default:
      return state;
  }
};
