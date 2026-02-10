import DispatchResponseToReducers from './ActionDispatcher';
import {
  callApi,
  callPlanApi,
  callUserSelectionAPI,
  fetchNetworkHospitalList,
  fetchEmailComparison,
  callOneLead,
  isIndianIp,
  getDbr,
} from '../api/GenericService';
import * as ActionTypes from './ActionTypes';
import store from '../../store';

/**
 * Submit api
 * @param {*} data
 */
export const hitGenericAPI = (
  action,
  data,
  headers,
  success,
  failure,
  loading,
  successCallback,
  errorcalback,
) => {
  store.dispatch(
    DispatchResponseToReducers(
      callPlanApi.bind(this, action, data, headers),
      success,
      failure,
      loading,
      null,
      successCallback,
      errorcalback,
    ),
  );
};

/**
 * Get screen api
 * @param {*} data
 */
export const getScreenApi = (action, data, successCallback, errorcalback) => {
  return DispatchResponseToReducers(
    callApi.bind(this, action, data),
    ActionTypes.SUCCESS_GET_SCREEN,
    ActionTypes.FAILURE_GET_SCREEN,
    ActionTypes.LOADING_GET_SCREEN,
    null,
    successCallback,
    errorcalback,
  );
};

/**
 * Submit api
 * @param {*} data
 */
export const submitScreenApi = (
  action,
  data,
  successCallback,
  errorcalback,
) => {
  return DispatchResponseToReducers(
    callApi.bind(this, action, data),
    ActionTypes.SUCCESS_SUBMIT_FORM,
    ActionTypes.FAILURE_SUMBIT_FORM,
    action && action.hideLoader ? '' : ActionTypes.LOADING_SUBMIT_FORM,
    null,
    successCallback,
    errorcalback,
  );
};

/**
 * Submit user selection
 * @param {*} data
 */
export const submitUserSelection = (
  data,
  body,
  successCallback,
  errorcalback,
) => {
  return DispatchResponseToReducers(
    callUserSelectionAPI.bind(this, data, body),
    ActionTypes.SUCCESS_USER_SELECTION,
    ActionTypes.FAILURE_USER_SELECTION,
    ActionTypes.LOADING_USER_SELECTION,
    null,
    successCallback,
    errorcalback,
  );
};

/**
 * Get Network Hospital
 * @param {*} data
 */
export const getNetworkHospitalList = (data, successCallback, errorcalback) => {
  return DispatchResponseToReducers(
    fetchNetworkHospitalList.bind(this, data),
    ActionTypes.SUCCESS_NETWORK_HOSPITAL,
    ActionTypes.FAILURE_NETWORK_HOSPITAL,
    ActionTypes.LOADING_NETWORK_HOSPITAL,
    null,
    successCallback,
    errorcalback,
  );
};

/**
 * Get email comparison
 * @param {*} data
 */
export const getEmailComparison = (url, refererUrl, enquiryId, successCallback, errorcalback) => {
  return DispatchResponseToReducers(
    fetchEmailComparison.bind(this, url, refererUrl, enquiryId),
    ActionTypes.SUCCESS_EMAIL_COMPARISON,
    ActionTypes.FAILURE_EMAIL_COMPARISON,
    ActionTypes.LOADING_EMAIL_COMPARISON,
    null,
    successCallback,
    errorcalback,
  );
};

/**
 * getOneLeadAPI
 * @param {*} data
 */
export const getOneLeadAPI = (enquiryId, refUrl, successCallback, errorcalback) => {
  return DispatchResponseToReducers(
    callOneLead.bind(this, enquiryId, refUrl),
    'ONE_LEAD_SUCCESS',
    'ONE_LEAD_FAILURE',
    'ONE_LEAD_LOADING',
    null,
    successCallback,
    errorcalback,
  );
};

/**
 * isIndianIp
 * @param {*} data
 */
export const callIsIndianIp = (enquiryId, deviceUuid, refUrl, successCallback, errorcalback) => {
  return DispatchResponseToReducers(
    isIndianIp.bind(this, enquiryId, deviceUuid, refUrl),
    'IS_INDIANIP_SUCCESS',
    'IS_INDIANIP_FAILURE',
    'IS_INDIANIP_LOADING',
    null,
    successCallback,
    errorcalback,
  );
};

/**
 * call dbr
 * @param {*} data
 */
export const getDbrRatio = (data, successCallback, errorcalback) => {
  store.dispatch(
    DispatchResponseToReducers(
      getDbr.bind(this, data),
      'DBR_SUCCESS',
      'DBR_FAILURE',
      'DBR_LOADING',
      null,
      successCallback,
      errorcalback,
    ),
  );
};
