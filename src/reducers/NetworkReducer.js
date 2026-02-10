import * as ActionTypes from '../actions/ActionTypes';

/**
 *  Network reducer to maintain state
 */
const INITIAL_STATE = {
  isConnected: true,
};

export default (state = INITIAL_STATE, action) => {
  switch (action.type) {
    case ActionTypes.SET_NETWORK_STATUS:
      return {...state, isConnected: action.payload};
    default:
      return state;
  }
};
