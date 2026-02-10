import * as ActionTypes from '../actions/ActionTypes';

/**
 *  Generic reducer to maintain state
 */
const INITIAL_STATE = {
  networkHospitalData: {},
  isLoading: false,
  isEmailComparisonLoading: false,
};

export default (state = INITIAL_STATE, action) => {
  switch (action.type) {
    case ActionTypes.SUCCESS_NETWORK_HOSPITAL:
      return {...state, networkHospitalData: action.payload, isLoading: false};
    case ActionTypes.FAILURE_NETWORK_HOSPITAL:
      return {...state, isLoading: false};
    case ActionTypes.LOADING_NETWORK_HOSPITAL:
      return {...state, isLoading: true};
    case ActionTypes.SUCCESS_EMAIL_COMPARISON:
      return {
        ...state,
        isEmailComparisonLoading: false,
      };
    case ActionTypes.FAILURE_EMAIL_COMPARISON:
      return {...state, isEmailComparisonLoading: false};
    case ActionTypes.LOADING_EMAIL_COMPARISON:
      return {...state, isEmailComparisonLoading: true};
    default:
      return state;
  }
};
