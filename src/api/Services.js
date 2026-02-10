import axios from 'axios';
import EncryptDecrypt from '../../src/utilities/EncryptDecrypt';
import CacheInstance from '../actions/CacheInstance';
import {getUserAgent} from 'react-native-device-info';
import StorageUtils from '../utilities/StorageUtils';
import StorageKeys from '../utilities/keys/StorageKeys';
import {
  putTheResponsePayloadIntoTheCache,
  SearchingForUrlInCache,
} from '../actions/CacheObject';
import Configs from './Configs';
const cache = CacheInstance.memoizedCache();

export const BLACKLIST_URL = [
  '/user/companies',
  '/health/searchText',
  '/report/plan_comparison/',
  '/report/plan_comparison_old/',
  '/user/screen/',
  '/account/profile',
  '/report/pbCoins',
  '/report/term/maf/',
  '/account/raiseAQuery/getCustomerTickets',
  '/account/booking/userBookings',
  '/user/enquiries',
  '/report/campaigns',
  '/account/recent-searches',
  '/account/payment',
  '/account/user/communicationHistory',
  '/account/booking/getClaimsPolicies'
];
function shouldIncludeWithCredentials(url) {
  return (
    url.includes('/report') ||
    url.includes('/user') ||
    url.includes('/account') ||
    url.includes('/payments/booking')
  );
}
export function getSourceId() {
  let sourceId = 2;
  if (sourceId) {
    return parseInt(sourceId, 10);
  }
  sourceId = 2;
  return sourceId;
}

const axiosInstance = axios.create({});

// add header related to country source id and device id............
const requestHandler = async request => {
  const cachedResponse = SearchingForUrlInCache(request?.url);
  if (cachedResponse && request?.method == 'get') {
    request.adapter = config => {
      return Promise.resolve({
        __cached: true,
        data: cachedResponse,
        status: 200,
        statusText: 'OK',
        headers: request.headers,
        config,
        request,
      });
    };
  }
  try {
    let enquiryId = StorageUtils.getDataFromStorage(StorageKeys.NEXTENQUIRY_ID);

    if (request?.data?.enquiryId) {
      enquiryId = request?.data?.enquiryId;
      request.headers['enquiryId'] = enquiryId;
    }

    const deviceUuid = StorageUtils.getDataFromStorage(StorageKeys.DEVICE_UUID);
    const appsFlyerId = StorageUtils.getDataFromStorage(
      StorageKeys.APPS_FLYER_ID,
    );

    if (request && request.url) {
      // Cancel API call for /account endpoints if user token is missing
      if (request.url.includes('/account')) {
        const userCredential = StorageUtils.getDataFromStorage(StorageKeys.USER_CREDENTIAL);
        if (!userCredential?.token) {
          return Promise.reject({
            cancelled: true,
            message: 'User not logged in',
          });
        }
      }
      
      request.headers['appsFlyerId'] = appsFlyerId;
      request.headers['origin'] = Configs.ORIGIN_URL;
      request.headers['accept-language'] = 'en';
      if (!request.url?.includes('user/device')) {
        let authorization = getAuthorisation(
          request.data,
          request.headers,
          request.url,
        );
        if (authorization) {
          request.headers['authorization'] = authorization;
        }
        if (deviceUuid) {
          request.headers['deviceUuid'] = deviceUuid;
        }
      }

      if (
        enquiryId &&
        (request.method == 'post' || request.method == 'put') &&
        request.url.includes('type') &&
        (!request.url.includes('enquiry?type=2') ||
          request.url.includes('v2/enquiry?type'))
      ) {
        request.data['enquiryId'] = enquiryId;
      }
      const user_agent = await getUserAgent();
      request.headers['User-Agent'] = user_agent + '/PBUAEMobileAppV2';
      const storedUserId = StorageUtils.getDataFromStorage(StorageKeys.USER_ID);
      if (
        storedUserId &&
        (request.method == 'post' || request.method == 'put')
      ) {
        request.headers['userId'] = storedUserId;
      }
    }
    request.headers['origin'] = Configs.ORIGIN_URL;
    const refererUrl = StorageUtils.getDataFromStorage(StorageKeys.REFERER_URL);
    if (request.url.includes('/account')) {
      request.headers['refererUrl'] = `${Configs.MYACCOUNT_URL}/`;
    } else if (refererUrl) {
      request.headers['refererUrl'] = refererUrl;
    } else {
      request.headers['refererUrl'] = `${Configs.DOMAIN_URL}`
    }

    return request;
  } catch (error) {
    console.log(error, 'error');
  }
};

function randomStr(len, arr) {
  var ans = '';
  for (var i = len; i > 0; i--) {
    ans += arr[Math.floor(Math.random() * arr.length)];
  }
  return ans;
}

export const getAuthorisation = (body, headers, url) => {
  let enquiryId = null;
  if (body) {
    enquiryId =
      body.enquiryId ||
      (body.enquiryIds && body.enquiryIds.length && body.enquiryIds.join(''));
  }

  if (!enquiryId && headers && headers.enquiryId) {
    enquiryId = headers.enquiryId;
  } else if (enquiryId && !headers.enquiryId) {
    headers.enquiryId = enquiryId;
  }

  if (!enquiryId && headers['x-api-key']) {
    enquiryId = headers['x-api-key'];
  } else if (!enquiryId) {
    headers['x-api-key'] = `${randomStr(32, '1234abcde')}`;
    enquiryId = headers['x-api-key'];
  }
  if (enquiryId && !headers.enquiryId) {
    headers.enquiryId = enquiryId;
  }
  let authorization = StorageUtils.getDataFromStorage(
    StorageKeys.AUTHORIZATION,
  );
  let userCredential = StorageUtils.getDataFromStorage(
    StorageKeys.USER_CREDENTIAL,
  );
  let updatedEnquiryId = StorageUtils.getDataFromStorage(
    StorageKeys.ENQUIRY_ID,
  );
  if (updatedEnquiryId && !url.includes('payments/booking')) {
    enquiryId = updatedEnquiryId;
    headers.enquiryId = enquiryId;
  }
  if (body?.enquiryId) {
    enquiryId = body.enquiryId;
    headers['enquiryId'] = body.enquiryId;
  }
  if (enquiryId && headers.enquiryId && updatedEnquiryId) {
    delete headers['x-api-key'];
  }

  if (authorization && enquiryId) {
    const deviceUuid = StorageUtils.getDataFromStorage(StorageKeys.DEVICE_UUID);
    try {
      authorization = url.includes('/account')
        ? `Bearer ${userCredential?.token}`
        : EncryptDecrypt.encryptData(authorization, enquiryId, deviceUuid);
      return authorization;
    } catch (e) {
      console.error(e);
      return e;
    }
  }
  return null;
};

let method = null;
let url = null;
axiosInstance.interceptors.request.use(request => {
  method = request.method;
  url = request.url;
  if (shouldIncludeWithCredentials(url)) {
    request.withCredentials = true; // Apply withCredentials for the matching URLs
  }

  return requestHandler(request);
});

const responseHandler = async response => {

  if (response?.__cached) {
    return response?.data ? response?.data : response;
  }

  // Check if response data is HTML (shouldn't happen with proper API, but be defensive)
  const isHtmlResponse =
    response?.data &&
    typeof response.data === 'string' &&
    (response.data.includes('<!DOCTYPE html') ||
      response.data.includes('<html') ||
      response.data.includes('Bad Gateway') ||
      response.data.includes('502'));
  if (isHtmlResponse) {
    // Don't throw error, just return an error object so the app can handle it gracefully
    return {
      error: true,
      code: 'HTML_RESPONSE',
      message: 'Server returned HTML instead of JSON. Please try again.',
      url: response?.request?.responseURL,
    };
  }
  url = response?.request?.responseURL;
  if (response.headers && response.headers.authorization) {
    StorageUtils.saveDataToStorage(
      StorageKeys.AUTHORIZATION,
      response.headers.authorization,
    );
  }
  if (
    response &&
    response?.data?.enquiryId &&
    response?.request?.responseURL?.includes('type')
  ) {
    StorageUtils.saveDataToStorage(
      StorageKeys.ENQUIRY_ID,
      response.data.enquiryId,
    );
    StorageUtils.saveDataToStorage(
      StorageKeys.NEXTENQUIRY_ID,
      response.data.enquiryId,
    );
  }
  if (response?.config?.method == 'get' && response?.data) {
    // Only cache if data is not HTML
    const isDataHtml =
      typeof response.data === 'string' &&
      (response.data.includes('<!DOCTYPE html') ||
        response.data.includes('<html') ||
        response.data.includes('Bad Gateway'));

    if (!isDataHtml) {
      const stringyFiedData = JSON.stringify(response.data);
      //not caching the data of url (search)
      if (!BLACKLIST_URL.some(urlObj => url.includes(urlObj))) {
        putTheResponsePayloadIntoTheCache(url, stringyFiedData);
      }
    }
  }
  if (response.headers && 'retry' in response.headers) {
    StorageUtils.saveDataToStorage(
      StorageKeys.RETRY,
      eval(response?.headers?.retry),
    );
    StorageUtils.saveDataToStorage(
      StorageKeys.SESSION_ID,
      response?.headers?.sessionid,
    );
    return response;
  } else {
    return response.data ? response.data : response;
  }
};

axiosInstance.interceptors.response.use(
  response => {
    return responseHandler(response);
  },
  async error => {
    // Check if error response contains HTML (e.g., 502 Bad Gateway from nginx)
    const isHtmlResponse =
      error.response &&
      error.response.data &&
      typeof error.response.data === 'string' &&
      (error.response.data.includes('<!DOCTYPE html') ||
        error.response.data.includes('<html') ||
        error.response.data.includes('Bad Gateway') ||
        error.response.data.includes('502'));

    if (isHtmlResponse) {
      // Return a proper error object instead of HTML
      const errorMessage =
        error.response.status === 502
          ? 'Bad Gateway: The server is temporarily unavailable. Please try again later.'
          : `Server Error (${error.response.status}): ${
              error.response.statusText || 'Unknown error'
            }`;

      console.log(`error ${error.request?.responseURL}`, errorMessage);

      return Promise.reject({
        code: 'SERVER_ERROR',
        message: errorMessage,
        status: error.response.status,
        statusText: error.response.statusText,
        originalError: error,
      });
    }

    if (error.response && error.response.data) {
      console.log(`error ${error.request?.responseURL}`, error.response.data);

      if (
        (error.response.data &&
          error.response.data.code &&
          error.response.data.code == 'SESSION_EXPIRED') ||
        (error.response.data &&
          error.response.status == 401 &&
          error.response.data.code == 'UNAUTHORIZED') ||
        (error.response.data &&
          error.response.data.code &&
          error.response.data.message == "deviceUuid doesn't exists" &&
          error.response.data.code == 'INVALID_INPUT')
      ) {
        StorageUtils.removeDataFromStorage(StorageKeys.AUTHORIZATION);
        StorageUtils.removeDataFromStorage(StorageKeys.DEVICE_UUID);
        // Lazy require to break circular dependency: Services -> splashScreenApiCall -> Services
        const { getDeviceId } = require('../components/v2/splashScreen/api/splashScreenApiCall');
        await getDeviceId();
      }
    }

    // Handle case where error.response might not exist (network error, etc.)
    if (!error.response) {
      return Promise.reject({
        code: 'NETWORK_ERROR',
        message: 'Network error: Please check your internet connection.',
        originalError: error,
      });
    }

    return Promise.reject(
      error.response.data || {
        code: 'UNKNOWN_ERROR',
        message: 'An unknown error occurred',
        status: error.response.status,
        originalError: error,
      },
    );
  },
);

const Service = {
  getInstance: axiosInstance,
};

export default Service;
