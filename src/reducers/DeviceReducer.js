import * as ActionTypes from '../actions/ActionTypes';
/**
 *  Device reducers to maintain state
 */
const INITIAL_STATE = {
  isLoading: true,
  visitId: '',
  deviceUuid: '',
  enquiryId: null,
  enuiryIDs: {},
};

export default (state = INITIAL_STATE, action) => {
  switch (action.type) {
    case ActionTypes.SUCCESS_SUBMIT_FORM:
      const payload = action.payload;
      return {
        ...state,
        visitId: payload.visitId ? payload.visitId : state.visitId,
        isLoading: false,
      };
    case ActionTypes.LOADING_SUBMIT_FORM:
      return {...state, isLoading: true};
    case ActionTypes.FAILURE_SUMBIT_FORM:
      return {...state, isLoading: false};
    case ActionTypes.LOADING_DEVICE_API:
      return {...state};
    case ActionTypes.SUCCESS_DEVICE_API:
      const {deviceUuid, visitId} = action.payload;
      return {
        ...state,
        visitId: visitId,
        deviceUuid: deviceUuid,
        isLoading: false,
      };
    case ActionTypes.FAILURE_DEVICE_API:
      return {...state, isLoading: false};
    case ActionTypes.LOADING_VISIT_API:
      return {...state};
    case ActionTypes.SUCCESS_VISIT_API:
      return {
        ...state,
        visitId: action.payload.visitId,
        isLoading: false,
      };
    case ActionTypes.FAILURE_VISIT_API:
      return {...state, visitId: null, deviceUuid: null, isLoading: false};
    case ActionTypes.CLEAR_DEVICE_DATA:
      return {...state, isLoading: false};
    case ActionTypes.HIDE_LOADER:
      return {
        ...state,
        isLoading: false,
      };
    default:
      return state;
  }
};
