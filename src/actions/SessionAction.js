import DispatchResponseToReducers from './ActionDispatcher';
import * as ActionTypes from './ActionTypes';
import {
  fetchGetAPIBasedOnUrl,
  fetchGetAPI,
  fetchPostAPIBasedOnUrl,
} from '../api/GenericService';

/**
 * Save user details.
 */
export const saveUserDetails = (
  formKey,
  countryProductID,
  enquiryID,
  userDetail,
) => {
  return {
    type: ActionTypes.SAVE_USER_DETAILS,
    payload: {
      formKey: formKey,
      countryProductID: countryProductID,
      enquiryID: enquiryID,
      userDetail: userDetail,
    },
  };
};

/**
 * Get user data api
 * @param {*} url
 * @param {*} objectID
 */
export const getUserDataAPI = (
  url,
  fieldID,
  refUrl,
  successCallback,
  failureCallback,
) => {
  console.log('Hi 1', url);
  return DispatchResponseToReducers(
    fetchGetAPIBasedOnUrl.bind(this, url, refUrl),
    ActionTypes.SUCCESS_GET_URL_API,
    ActionTypes.FAILURE_GET_URL_API,
    ActionTypes.LOADING_GET_URL_API,
    fieldID,
    successCallback,
    failureCallback,
  );
};
export const getUserDataAPIWithParams = (
  url,
  params,
  fieldID,
  refUrl,
  successCallback,
  failureCallback,
) => {
  return DispatchResponseToReducers(
    fetchPostAPIBasedOnUrl.bind(this, url, params, refUrl),
    ActionTypes.SUCCESS_POST_URL_API,
    ActionTypes.FAILURE_POST_URL_API,
    ActionTypes.LOADING_POST_URL_API,
    fieldID,
    successCallback,
    failureCallback,
  );
};

/**
 * Get user data api
 * @param {*} url
 * @param {*} objectID
 */
export const getUserDataAPIWithoutChangingReducer = (
  url,
  fieldID,
  successCallback,
  failureCallback,
) => {
  return DispatchResponseToReducers(
    fetchGetAPIBasedOnUrl.bind(this, url),
    'success',
    'failure',
    'loading',
    fieldID,
    successCallback,
    failureCallback,
  );
};

/**
 * Get user data api
 * @param {*} url
 * @param {*} objectID
 */
export const getUserDataAPIWithHeaders = (
  url,
  fieldID,
  countryProductID,
  successCallback,
  failureCallback,
) => {
  return DispatchResponseToReducers(
    fetchGetAPI.bind(this, url, countryProductID),
    ActionTypes.SUCCESS_GET_URL_API,
    ActionTypes.FAILURE_GET_URL_API,
    ActionTypes.LOADING_GET_URL_API,
    fieldID,
    successCallback,
    failureCallback,
  );
};

/**
 * clear url data
 * @param {*} url
 * @param {*} objectID
 */
export const clearUrlData = (fieldID, successCallback, failureCallback) => {
  return {
    type: ActionTypes.CLEAR_URL_DATA,
    payload: fieldID,
  };
};
