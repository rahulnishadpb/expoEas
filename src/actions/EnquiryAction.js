import DispatchResponseToReducers from './ActionDispatcher';
import * as ActionTypes from './ActionTypes';
import {
  getEnquiry,
  submitEnquiry,
  submitWhatsappResponse,
  homeCrossSelll,
  updateDapi,
  deleteMAF,
} from '../api/EnquiryService';
import {hitGenericAPI} from './GenericAction';
import {saveUserDetails} from './SessionAction';
import store from '../../store';

/**
 * Clear plan details
 */
export const clearCheckoutData = () => {
  return {
    type: ActionTypes.CLEAR_PLAN_DETAIL,
  };
};

/**
 * Clear enquiries
 */
export const clearEnquiries = () => {
  return {
    type: ActionTypes.EMPTY_ENQUIRIES,
  };
};

/**
 * Get enquiry
 * @param {*} enquiryData
 */
export const getUserEnquiry = (enquiryData, successCallback, errorCallback) => {
  return DispatchResponseToReducers(
    getEnquiry.bind(this, enquiryData),
    ActionTypes.SUCCESS_GET_ENQUIRY,
    ActionTypes.FAILURE_GET_ENQUIRY,
    ActionTypes.LOADING_GET_ENQUIRY,
    null,
    response => {
      if (successCallback) {
        successCallback(response);
      }
      const {enquiries} = response;
      if (enquiries && enquiries.length) {

        const enquiry = enquiries[0];
        if (enquiry && enquiry.cache) {
          if (store) {
            let map = new Map();
            Object.keys(enquiry.cache).forEach(key => {
              map.set(key, enquiry.cache[key]);
            });
            //update prequotes
              saveUserDetails(
                1,
                enquiryData.countryProductId,
                enquiryData.enquiryIds && enquiryData.enquiryIds.length
                  ? enquiryData.enquiryIds[0]
                  : null,
                map,
              );
          }
        }
      }
    },
    errorCallback,
  );
};

/**
 * callSubmitEnquiryAPI
 * @param {*} enquiryData
 */
export const callSubmitEnquiryAPI = (
  next,
  countryProductID,
  responseObj,
  enquiryID,
  refererUrl,
  successCallback,
  errorCallback,
) => {
  return DispatchResponseToReducers(
    submitEnquiry.bind(
      this,
      next,
      countryProductID,
      responseObj,
      enquiryID,
      refererUrl,
    ),
    ActionTypes.SUCCESS_SUBMIT_ENQUIRY,
    ActionTypes.FAILURE_SUBMIT_ENQUIRY,
    ActionTypes.LOADING_SUBMIT_ENQUIRY,
    null,
    successCallback,
    errorCallback,
  );
};

/**
 * Get enquiry
 * @param {*} enquiryData
 */
export const getUserEnquiryWithPlan = (
  enquiryData,
  successCallback,
  errorCallback,
) => {
  return DispatchResponseToReducers(
    getEnquiry.bind(this, enquiryData),
    ActionTypes.SUCCESS_GET_ENQUIRY,
    ActionTypes.FAILURE_GET_ENQUIRY,
    ActionTypes.LOADING_GET_ENQUIRY,
    null,
    response => {
      if (successCallback) {
        successCallback(response);
      }
      const {enquiries} = response;
      if (enquiries && enquiries.length) {
        const enquiry = enquiries[0];
        const {userSelections} = enquiry;
        if (userSelections) {
          for (let i = 0; i < userSelections.length; i++) {
            const {url} = userSelections[i];
            hitGenericAPI(
              {
                url: url,
                method: 'POST',
              },
              {
                enquiryId: enquiry.enquiryId,
              },
              {
                countryProductId: enquiryData.countryProductId,
                refererUrl: enquiryData.refererUrl,
              },
              ActionTypes.SUCCESS_PLAN,
              ActionTypes.FAILURE_PLAN,
              ActionTypes.LOADING_PLAN,
            );
          }
        }
      }
    },
    errorCallback,
  );
};

/**
 * submitWhatsappValue
 * @param {*} enquiryId
 * @param {*} value
 */
export const submitWhatsappValue = (
  enquiryId,
  value,
  refUrl,
  successCallback,
  errorCallback,
) => {
  return DispatchResponseToReducers(
    submitWhatsappResponse.bind(this, enquiryId, value, refUrl),
    ActionTypes.SUCCESS_WHATSAPP_VALUE,
    ActionTypes.FAILURE_WHATSAPP_VALUE,
    ActionTypes.LOADING_WHATSAPP_VALUE,
    null,
    successCallback,
    errorCallback,
  );
};

/**
 * Home cross sell
 * @param {*} enquiryId
 * @param {*} value
 */
export const getHomeCrossSell = (
  countryProductId,
  successCallback,
  errorCallback,
) => {
  return DispatchResponseToReducers(
    homeCrossSelll.bind(this, countryProductId),
    ActionTypes.SUCCESS_HOME_CROSS_SELL,
    ActionTypes.FAILURE_HOME_CROSS_SELL,
    ActionTypes.LOADING_HOME_CROSS_SELL,
    null,
    successCallback,
    errorCallback,
  );
};

/**
 * Update dapi status
 * @param {*} enquiryId
 * @param {*} value
 */
export const updateDapiStatus = (params, successCallback, errorCallback) => {
  return DispatchResponseToReducers(
    updateDapi.bind(this, params),
    ActionTypes.SUCCESS_DAPI_STATUS,
    ActionTypes.FAILURE_DAPI_STATUS,
    ActionTypes.LOADING_DAPI_STATUS,
    null,
    successCallback,
    errorCallback,
  );
};

/**
 * Delete maf API
 */
export const deleteMAFapi = (
  params,
  countryProductId,
  refererUrl,
  successCallback,
  errorCallback,
) => {
  return DispatchResponseToReducers(
    deleteMAF.bind(this, params, countryProductId, refererUrl),
    ActionTypes.SUCCESS_DELETE_MAF,
    ActionTypes.FAILURE_DELETE_MAF,
    ActionTypes.LOADING_DELETE_MAF,
    null,
    successCallback,
    errorCallback,
  );
};
