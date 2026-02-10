import DispatchResponseToReducers from './ActionDispatcher';
import * as ActionTypes from './ActionTypes';
import {
  fetchDeviceData,
  sendVisitData,
  sendDeviceAndToken,
  getHeaderCall,
} from '../api/DeviceService';
import store from '../../store';

/**
 * Call send token API
 * @param
 */
export const callSendTokenApi = (token, successCallback, failureCallback) => {
  return DispatchResponseToReducers(
    sendDeviceAndToken.bind(this, token),
    ActionTypes.SEND_TOKEN_SUCCESS,
    ActionTypes.SEND_TOKEN_FAILURE,
    ActionTypes.SEND_TOKEN_INPROGRESS,
    null,
    successCallback,
    failureCallback,
  );
};
/**
 * Clear device data.
 */
export const clearDeviceData = () => {
  return {
    type: ActionTypes.CLEAR_DEVICE_DATA,
  };
};

/**
 * Hide loader
 */
export const hideLoader = () => {
  return {
    type: ActionTypes.HIDE_LOADER,
  };
};

/**
 * Save device and visit data.
 */
export const saveDeviceVisit = data => {
  return {
    type: ActionTypes.SUCCESS_DEVICE_API,
    payload: data,
  };
};

/**
 * saveInstallReferrer
 */
export const saveInstallReferrer = data => {
  return {
    type: ActionTypes.SAVE_INSTALL_REFERER,
    payload: data,
  };
};

/**
 * Call Device API
 * @param utmParams
 */
export const callDeviceApi = (
  url,
  utmParams,
  successCallback,
  failureCallback,
) => {
  return DispatchResponseToReducers(
    fetchDeviceData.bind(this, url, utmParams),
    ActionTypes.SUCCESS_DEVICE_API,
    ActionTypes.FAILURE_DEVICE_API,
    ActionTypes.LOADING_DEVICE_API,
    null,
    response => {
      if (successCallback) {
        successCallback(response);
      }
      callVisitApi(utmParams, {...response, url: url});
    },
    failureCallback,
  );
};

/**
 * Call Visit API
 * @param utmParams
 */
export const callVisitApi = (
  utmParams,
  deviceData,
  successCallback,
  failureCallback,
) => {
  store.dispatch(
    DispatchResponseToReducers(
      sendVisitData.bind(this, utmParams, deviceData),
      ActionTypes.SUCCESS_VISIT_API,
      ActionTypes.FAILURE_VISIT_API,
      ActionTypes.LOADING_VISIT_API,
      null,
      successCallback,
      failureCallback,
    ),
  );
};

/**
 * Get header logo API
 * @param utmParams
 */
export const getHeaderLogo = (
  countryProductId,
  deviceUuid,
  successCallback,
  failureCallback,
) => {
  store.dispatch(
    DispatchResponseToReducers(
      getHeaderCall.bind(this, countryProductId, deviceUuid),
      'SUCCESS_HEADER_LOGO',
      'FAILURE_HEADER_LOGO',
      'LOADING_HEADER_LOGO',
      null,
      successCallback,
      failureCallback,
    ),
  );
};
