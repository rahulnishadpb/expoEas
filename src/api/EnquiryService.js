import Service from './Services';
import {BaseUrl, getHeaders} from './Configs';
import UrlBuilder from './UrlBuilder';
import { getRequestHeaders, getSourceId } from './MobileDeviceService';
import store from '../../store';

/**
 * delete MAF API
 * @param params
 */
export function deleteMAF(params, countryProductId, refererUrl) {
  const URL = getDeleteMAFURL();
  const deviceData = store.getState().DeviceReducer;
  const headers = {
    ...getHeaders(),
    deviceUuid: deviceData.deviceUuid,
    countryProductId: countryProductId,
    refererurl: refererUrl || '',
  };
  return Service.getInstance.put(URL, params, headers);
}

/**
 * updateDapi API
 * @param params
 */
export function updateDapi(params) {
  const URL = getUpdateDapiURL();
  const headers = {
    ...getHeaders(),
  };
  return Service.getInstance.post(URL,params, headers);
}

/**
 * Home cross sell API.
 * @param utmParams
 */
export function homeCrossSelll(countryProductId) {
  const URL = getHomeCrossSellUrl();
  const deviceData = store.getState().DeviceReducer;
  const headers = {
    ...getHeaders(),
    deviceUuid: deviceData.deviceUuid,
    countryProductId: countryProductId,
  };

  return Service.getInstance.get(URL, headers);
}

/**
 * getHomeCrossSell url
 */
function getHomeCrossSellUrl() {
  let urlBuilder = new UrlBuilder(`${BaseUrl()}/home/crossSell`);
  return urlBuilder.build();
}

/**
 * update dapi url
 */
function getUpdateDapiURL() {
  let urlBuilder = new UrlBuilder(`${BaseUrl()}/report/updateDapiStatus`);
  return urlBuilder.build();
}

/**
 * update dapi url
 */
function getDeleteMAFURL() {
  let urlBuilder = new UrlBuilder(`${BaseUrl()}/user/user_documents/delete`);
  return urlBuilder.build();
}

/**
 * Submit Whatsapp value API.
 * @param utmParams
 */
export async function submitWhatsappResponse(enquiryId, value, refUrl) {
  const headers = {
    ...(getRequestHeaders()),
    sourceId: getSourceId(),
  };
  if (refUrl) {
    headers.refererUrl = refUrl;
  }
  const body = {
    isWhatsappEnable: value,
  };
  if (body && !body.enquiryId) {
    headers.enquiryId = enquiryId;
  }
  return Service.getInstance.put(
    `${BaseUrl()}/user/enquiry/${enquiryId}/iswhatsappenable`,
    body,
    {
      isHandlerEnabled: true,
      headers,
    },
  );
}

/**
 * Enquiry API.
 * @param utmParams
 */
export async function getEnquiry(enquiryData = {}) {
  const URL = getEnquiryUrl();
  const deviceData = store.getState().DeviceReducer;

  const headers = {
    ...(getRequestHeaders()),
    sourceId: getSourceId(),
    responseformat: 'FLAT',
    deviceUuid: deviceData.deviceUuid,
    countryProductId: enquiryData.countryProductId,
    refererurl: enquiryData.refererUrl || '',
  };
  if (enquiryData.refererUrl) {
    headers.refererUrl = enquiryData.refererUrl;
  }

  const body = {
    enquiryIds: enquiryData.enquiryIds,
  };
  return Service.getInstance.post(URL, body, {
    isHandlerEnabled: true,
    headers,
  });
}

/**
 * Submit enquiry API.
 * @param utmParams
 */
export function submitEnquiry(
  next,
  countryProductID,
  response,
  enquiryID,
  refererUrl,
) {
  if (response) {
    response.enquiryId = enquiryID;
  }
  let url = null;
  let method = null;
  if (next && next.config && next.config.url) {
    url = next.config.url;
    method = next.config.method;
    if (next.params) {
      for (let params = 0; params < next.params.length; params++) {
        const paramObj = next.params[params];
        if (paramObj) {
          url = url.replace(`:${paramObj}`, enquiryID);
        }
      }
    }
   
  }
  const URL = submitEnquiryUrl(url, enquiryID);
  const deviceData = store.getState().DeviceReducer;
  const headers = {
    ...getHeaders(),
    deviceUuid: deviceData.deviceUuid,
    countryProductId: countryProductID,
    sourceId: getSourceId(),
    enquiryId: enquiryID,
  };
  if (refererUrl) {
    headers.refererUrl = refererUrl;
  }
  if (response && !response.enquiryId) {
    headers.enquiryId = enquiryID;
  }

  if (method === 'GET') {
    return Service.getInstance.get(URL,{
      isHandlerEnabled: true,
      headers,
    });
  }
  
  if (method === 'POST'){
    return Service.getInstance.post(
      URL,
      response,
      {
        isHandlerEnabled: true,
        headers,
      }
    );
  } else if(method === 'PUT'){
    return Service.getInstance.put(
      URL,
      response,
      {
        isHandlerEnabled: true,
        headers,
      }
    );
  }
}

/**
 * Operations Filter API.
 * @param utmParams
 */
export async function getFilters(countryProductId, enquiryId, refUrl) {
  const URL = getOperationsFilter(enquiryId);
  const deviceData = store.getState().DeviceReducer;
  const headers = {
    ...(getRequestHeaders()),
    ...getHeaders(),
    deviceUuid: deviceData.deviceUuid,
    countryProductId: countryProductId,
    enquiryId: enquiryId,
  };
  if (refUrl) {
    headers.refererUrl = refUrl;
  }
  return Service.getInstance.get(URL, {
    isHandlerEnabled: true,
    headers,
  });
}

/**
 * Submit Filter API.
 * @param utmParams
 */
export async function submitFilters(countryProductId, enquiryId, filterSort, refUrl) {
  const URL = submitFiltersUrl();
  const deviceData = store.getState().DeviceReducer;
  const headers = {
    ...(getRequestHeaders()),
    ...getHeaders(),
    deviceUuid: deviceData.deviceUuid,
    countryProductId: countryProductId,
  };
  if (refUrl) {
    headers.refererUrl = refUrl;
  }
  const body = {
    enquiryId: enquiryId,
    ...filterSort,
  };
  return Service.getInstance.post(URL,body , {
    isHandlerEnabled: true,
    headers,
  });
}

/**
 * Submit Addons API.
 * @param utmParams
 */
export async function submitAddOns(countryProductId, enquiryId, addOns, refUrl) {
  const URL = submitAddOnsUrl();
  const deviceData = store.getState().DeviceReducer;
  const headers = {
    ...(getRequestHeaders()),
    ...getHeaders(),
    deviceUuid: deviceData.deviceUuid,
    countryProductId: countryProductId,
  };
  if (refUrl) {
    headers.refererUrl = refUrl;
  }
  const body = {
    enquiryId: enquiryId,
    ...addOns,
  };
  return Service.getInstance.post(URL,body, {headers, isHandlerEnabled: true,});
}

/**
 * Submit Addons API.
 * @param utmParams
 */
export async function compareDetailsAPI(
  countryProductId,
  enquiryId,
  comparisonDetails,
  refUrl,
) {
  const URL = compareDetailUrl();
  const deviceData = store.getState().DeviceReducer;
  const headers = {
    ...(getRequestHeaders()),
    ...getHeaders(),
    deviceUuid: deviceData.deviceUuid,
    countryProductId: countryProductId,
  };
  if (refUrl) {
    headers.refererUrl = refUrl;
  }
  const body = {
    enquiryId: enquiryId,
    comparisonDetails: comparisonDetails,
  };
  return Service.getInstance.post(URL,body , {headers, isHandlerEnabled: true,});
}

/**
 * Create submit enquiry url.
 */
function getEnquiryUrl() {
  let urlBuilder = new UrlBuilder(`${BaseUrl()}/user/enquiries`);
  return urlBuilder.build();
}

/**
 * submit enquiry url.
 */
function submitEnquiryUrl(url, enquiryID) {
  if (url) {
    let urlBuilder = new UrlBuilder(url);
    return urlBuilder.build();
  }
  let urlBuilder = new UrlBuilder(`${BaseUrl()}/user/enquiry/${enquiryID}`);
  return urlBuilder.build();
}

/**
 * Get operations filter url.
 */
function getOperationsFilter(enquiryId) {
  let urlBuilder = new UrlBuilder(
    `${BaseUrl()}/user/operations_filter/${enquiryId}`,
  );
  return urlBuilder.build();
}

/**
 * Submit filters url.
 */
function submitFiltersUrl() {
  let urlBuilder = new UrlBuilder(`${BaseUrl()}/user/filters`);
  return urlBuilder.build();
}

/**
 * Submit add ons url.
 */
function submitAddOnsUrl() {
  let urlBuilder = new UrlBuilder(`${BaseUrl()}/user/addons`);
  return urlBuilder.build();
}

/**
 * Compare Detail Url
 */
function compareDetailUrl() {
  let urlBuilder = new UrlBuilder(`${BaseUrl()}/user/comparison_details`);
  return urlBuilder.build();
}
