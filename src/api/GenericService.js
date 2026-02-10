import Service from './Services';
import UrlBuilder from './UrlBuilder';

// Lazy getter to break circular dependency: store -> Reducer -> Actions -> GenericService -> store
function getStore() {
  return require('../../store').default;
}
import {BaseUrl, getHeaders} from './Configs';
import StorageUtils from '../utilities/StorageUtils';
import ValidationUtils from '../utilities/ValidationUtils';
import {
  Get_CreateLead,
  Get_QuotesPageAddons,
  IsIndian_Url,
} from '../utilities/Url';
import {getRequestHeaders, getSourceId} from './MobileDeviceService';
import EventBus from '../../EventBus';
import StorageKeys from '../utilities/keys/StorageKeys';

export const getIsIndianIp = async () => {
  const url = IsIndian_Url;
  let headers = {...getRequestHeaders()};
  return Service.getInstance.get(url, {
    isHandlerEnabled: true,
    headers: {...headers},
  });
};

export function getDbr(data) {
  const URL = createDBRUrl();
  const deviceData = getStore().getState().DeviceReducer;
  const headers = {
    ...getHeaders(),
    deviceUuid: deviceData.deviceUuid,
    visitId: deviceData.visitId,
    sourceId: getSourceId(),
  };
  return Service.getInstance.post(URL, data, headers);
}

export async function isIndianIp(enquiryId, deviceId, refUrl) {
  const URL = createIndianIpUrl(enquiryId);
  const deviceUuid = StorageUtils.getDataFromStorage(StorageKeys.DEVICE_UUID);
  const deviceData = getStore().getState().DeviceReducer;

  const headers = {
    ...getRequestHeaders(),
    deviceUuid: deviceData?.deviceUuid || deviceUuid,
    sourceId: getSourceId(),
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
 * One Lead API
 * @param {*} url
 */
export async function callOneLead(enquiryId, refUrl) {
  const URL = createOneLeadUrl(enquiryId);
  const deviceData = getStore().getState().DeviceReducer;
  let headers = {
    ...getRequestHeaders(),
    enquiryId: enquiryId,
    deviceUuid: deviceData.deviceUuid,
    visitId: deviceData.visitId,
  };
  if (refUrl) {
    headers.refererUrl = refUrl;
  }
  // const headers = {
  //   ...getHeaders(),
  //   deviceUuid: deviceData.deviceUuid,
  //   visitId: deviceData.visitId,
  //   sourceId: getSourceId(),
  //   enquiryId: enquiryId,
  // };
  console.log('callOneLead', headers);

  return Service.getInstance.get(URL, {
    isHandlerEnabled: true,
    headers,
  });
}
/**
 * Send email comparison
 * @param {*} url
 */
export function fetchEmailComparison(url, refererUrl, enquiryId) {
  const deviceData = getStore().getState().DeviceReducer;
  const headers = {
    ...getHeaders(),
    deviceUuid: deviceData.deviceUuid,
    visitId: deviceData.visitId,
    sourceId: getSourceId(),
    refererUrl: refererUrl,
    enquiryId: enquiryId,
  };
  return Service.getInstance.get(url, {
    isHandlerEnabled: true,
    headers,
  });
}

/**
 * Get network list
 * @param {*} data
 */
export function fetchNetworkHospitalList(data) {
  const URL = createNetorkHospitalUrl(data);
  const deviceData = getStore().getState().DeviceReducer;
  const headers = {
    ...getHeaders(),
    deviceUuid: deviceData.deviceUuid,
    visitId: deviceData.visitId,
    sourceId: getSourceId(),
  };
  return Service.getInstance.get(URL, {
    isHandlerEnabled: true,
    headers,
  });
}

/**
 * OCR api
 */
export function callOcrApi(data, enquiryId) {
  let url = new UrlBuilder(`${BaseUrl()}/user/ocr`).build();
  const deviceData = getStore().getState().DeviceReducer;
  const headers = {
    ...getHeaders(),
    deviceUuid: deviceData.deviceUuid,
    visitId: deviceData.visitId,
    sourceId: getSourceId(),
  };
  const body = {
    files: data,
  };
  if (enquiryId) {
    body.enquiryId = enquiryId;
  }
  return Service.getInstance.post(URL, data, headers);
}

export async function createLead(params, typeValue, refUrl) {
  const url = `${Get_CreateLead}?type=${typeValue}&prequoteStep=1`;
  const deviceData = getStore().getState().DeviceReducer;

  const headers = {
    ...getRequestHeaders(),
    deviceUuid: deviceData.deviceUuid,
    visitId: deviceData.visitId,
    sourceId: getSourceId(),
    refererUrl: refUrl,
    countryProductId: params.countryProductId,
  };
  const body = {
    ...params,
  };
  return Service.getInstance.post(url, body, {
    isHandlerEnabled: true,
    headers,
  });
}

/**
 * Create network hospital url
 */
function createNetorkHospitalUrl({
  skip = 0,
  limit = 10,
  city = 'All',
  type = 'All',
  planId,
  providerName = null,
}) {
  let urlBuilder = new UrlBuilder(
    `${BaseUrl()}/health/network_hospitals/${planId}`,
  );
  if (ValidationUtils.checkValueExists(skip)) {
    urlBuilder.addQueryParam('skip', skip);
  }
  if (ValidationUtils.checkValueExists(limit)) {
    urlBuilder.addQueryParam('limit', limit);
  }
  if (city && city != 'All') {
    urlBuilder.addQueryParam('city', city);
  }
  if (type && type != 'All') {
    urlBuilder.addQueryParam('type', type);
  }
  if (ValidationUtils.checkValueExists(providerName)) {
    urlBuilder.addQueryParam('providerName', providerName);
  }
  return urlBuilder.build();
}

/**
 * Get url API.
 */
export async function fetchGetAPIBasedOnUrl(url, refUrl) {
  const deviceData = getStore().getState().DeviceReducer;
  const headers = {
    ...getRequestHeaders(),
    ...getHeaders(),
    deviceUuid: deviceData.deviceUuid,
    visitId: deviceData.visitId,
    sourceId: getSourceId(),
  };
  if (refUrl) {
    headers.refererUrl = refUrl;
  }
  return Service.getInstance.get(url, {
    isHandlerEnabled: true,
    headers,
  });
}
export async function fetchPostAPIBasedOnUrl(url, params, refUrl) {
  const deviceData = getStore().getState().DeviceReducer;
  const headers = {
    ...getRequestHeaders(),
    ...getHeaders(),
    deviceUuid: deviceData.deviceUuid,
    visitId: deviceData.visitId,
    sourceId: getSourceId(),
  };
  if (refUrl) {
    headers.refererUrl = refUrl;
  }

  return Service.getInstance.post(url, params, {
    isHandlerEnabled: true,
    headers,
  });
}

/**
 * Get url API.
 */
export async function fetchGetAPI(url, countryProductId) {
  const deviceData = getStore().getState().DeviceReducer;
  const headers = {
    ...getRequestHeaders(),
    ...getHeaders(),
    deviceUuid: deviceData.deviceUuid,
    visitId: deviceData.visitId,
    sourceId: getSourceId(),
    countryProductId: countryProductId,
  };
  return Service.getInstance.get(url, {
    isHandlerEnabled: true,
    headers,
  });
}

/**
 * call Api.
 * @param utmParams
 */
export function callApi(action, data) {
  const URL = createUrl(action.url);
  const deviceData = getStore().getState().DeviceReducer;
  const headers = {
    ...getHeaders(),
    deviceUuid: deviceData.deviceUuid,
    visitId: deviceData.visitId,
    sourceId: getSourceId(),
    countryProductId: data.countryProductId,
  };
  if (action.pageId) {
    headers.refererUrl = action.pageId;
  }

  if (action.method === 'GET') {
    return Service.getInstance.get(URL, {
      isHandlerEnabled: true,
      headers,
    });
  }
  const body = {
    ...data,
    sourceId: getSourceId(),
    visitId: deviceData.visitId,
  };
  if (action.method === 'POST') {
    return Service.getInstance.post(URL, body, {
      isHandlerEnabled: true,
      headers,
    });
  } else if (action.method === 'PUT') {
    return Service.getInstance.put(URL, body, {
      isHandlerEnabled: true,
      headers,
    });
  }
}

/**
 * call Plan Api.
 * @param utmParams
 */
export function callPlanApi(action, data, header) {
  const URL = createUrl(action.url);
  const deviceData = getStore().getState().DeviceReducer;
  const headers = {
    ...getHeaders(),
    ...header,
    deviceUuid: deviceData.deviceUuid,
  };

  if (action.method === 'GET') {
    return Service.getInstance.get(URL, {
      isHandlerEnabled: true,
      headers,
    });
  }
  const body = {
    ...data,
  };
  if (action.method === 'POST') {
    return Service.getInstance.post(URL, body, {
      isHandlerEnabled: true,
      headers,
    });
  } else if (action.method === 'PUT') {
    return Service.getInstance.put(URL, body, {
      isHandlerEnabled: true,
      headers,
    });
  }
}

export function getSignedUrl(url, enquiryId, pbMatrixLeadId) {
  const deviceData = getStore().getState().DeviceReducer;
  const headers = {
    ...getHeaders(),
    deviceUuid: deviceData.deviceUuid,
    visitId: deviceData.visitId,
    sourceId: getSourceId(),
  };
  const body = {
    url: url,
    ...(pbMatrixLeadId && {pbMatrixLeadId}),
    ...(!pbMatrixLeadId && {enquiryId}),
  };
  if (enquiryId) {
    body.enquiryId = enquiryId;
  }
  return Service.getInstance.post(
    new UrlBuilder(`${BaseUrl()}/user/get_core_signed_url`).build(),
    body,
    headers,
  );
}

/**
 * Create submit enquiry url.
 */
function createUrl(url) {
  let urlBuilder = new UrlBuilder(url);
  return urlBuilder.build();
}

/**
 * Call User selection Api.
 * @param utmParams
 */
export function callUserSelectionAPI(data, body) {
  const URL = createUserSelectionUrl();
  const deviceData = getStore().getState().DeviceReducer;
  const headers = {
    ...getHeaders(),
    deviceUuid: deviceData.deviceUuid,
    countryProductId: data.countryProductId,
    refererurl: data.refererUrl || '',
  };
  if (data.refererUrl) {
    headers.refererUrl = data.refererUrl;
  }

  return Service.getInstance.post(URL, body, {
    isHandlerEnabled: true,
    headers,
  });
}

export function getCountryList() {
  let url = new UrlBuilder(`${BaseUrl()}/user/countries/calling_codes`).build();
  const deviceData = getStore().getState().DeviceReducer;
  const headers = {
    ...getHeaders(),
    deviceUuid: deviceData.deviceUuid,
    visitId: deviceData.visitId,
    sourceId: getSourceId(),
  };
  return Service.getInstance.get(url, {
    isHandlerEnabled: true,
    headers,
  });
}

export function isValidWhatsapp(data) {
  let url = new UrlBuilder(
    `${BaseUrl()}/user/validate_whatsapp_number`,
  ).build();
  const deviceData = getStore().getState().DeviceReducer;
  const headers = {
    ...getHeaders(),
    deviceUuid: deviceData.deviceUuid,
    visitId: deviceData.visitId,
    sourceId: getSourceId(),
  };
  return Service.getInstance.post(URL, data, {
    isHandlerEnabled: true,
    headers,
  });
}

export function updateWhatsappNumber(data, enquiryId, countryProductId) {
  let url = new UrlBuilder(`${BaseUrl()}/user/enquiry/${enquiryId}`).build();
  const deviceData = getStore().getState().DeviceReducer;
  const headers = {
    ...getHeaders(),
    deviceUuid: deviceData.deviceUuid,
    visitId: deviceData.visitId,
    sourceId: getSourceId(),
    countryProductId: countryProductId,
  };
  return Service.getInstance.put(URL, data, {
    isHandlerEnabled: true,
    headers,
  });
}

/**
 * Create user selection url.
 */
function createUserSelectionUrl(url) {
  let urlBuilder = new UrlBuilder(`${BaseUrl()}/user/user_selection`);
  return urlBuilder.build();
}

/**
 * Create one lead url.
 */
function createOneLeadUrl(enquiryId) {
  let urlBuilder = new UrlBuilder(`${BaseUrl()}/user/one_lead/${enquiryId}`);
  return urlBuilder.build();
}

function createIndianIpUrl(enquiryId) {
  let url = `${BaseUrl()}/user/isIndianIp`;
  if (enquiryId && !isNaN(enquiryId)) {
    url = url + `?enquiryId=${enquiryId}`;
  }
  let urlBuilder = new UrlBuilder(url);
  return urlBuilder.build();
}

function createDBRUrl() {
  let urlBuilder = new UrlBuilder(`${BaseUrl()}/creditCards/dbr_calculate`);
  return urlBuilder.build();
}

export function verifyEnquiryDetails(countryProductId, body) {
  const deviceData = getStore().getState().DeviceReducer;
  const headers = {
    ...getHeaders(),
    deviceUuid: deviceData.deviceUuid,
    visitId: deviceData.visitId,
    sourceId: getSourceId(),
    countryProductId: countryProductId,
  };
  return Service.getInstance.post(
    `${BaseUrl()}/user/verifyEnquiryDetails`,
    body,
    {
      isHandlerEnabled: true,
      headers,
    },
  );
}

export const isIndianIpCall = async () => {
  return getIsIndianIp()
    .then(res => {
      return res;
    })
    .catch(err => {
      return err;
    });
};

export const enquiriesAPICall = async (
  method,
  url,
  refUrl,
  params,
  countryProductId = 17,
) => {
  try {
    let headers = {
      ...getRequestHeaders(),
      countryProductId: countryProductId,
    };

    delete params['currentIndex'];
    delete params['Content-Type'];
    delete params['refererUrl'];
    if (refUrl && headers) {
      headers.refererUrl = refUrl;
    }

    let response = null;
    switch (method) {
      case 'GET':
        response = await Service.getInstance.get(url, {
          isHandlerEnabled: true,
          headers: {...headers},
        });
        break;
      case 'POST':
        response = await Service.getInstance.post(url, params, {
          isHandlerEnabled: true,
          headers: {...headers, Responseformat: 'FLAT'},
        });
        break;
      case 'PUT':
        response = await Service.getInstance.put(url, params, {
          isHandlerEnabled: true,
          headers: {...headers, Responseformat: 'FLAT'},
        });
        break;
    }
    if (
      response &&
      response?.enquiries?.length > 0 &&
      response?.enquiries[0]?.userId
    ) {
      const storedUserId = StorageUtils.getDataFromStorage(StorageKeys.USER_ID);
      if (storedUserId && response?.enquiries[0]?.userId != storedUserId) {
        EventBus.emit('UserIdChanged', response.enquiries[0]?.userId);
      } else {
        return response;
      }
    }
  } catch (error) {
    console.log(error);
  }
};

export const quotesAPICall = async ({
  url,
  params,
  countryProductId,
  refUrl,
}) => {
  console.log('params', url);

  let headers = {
    ...getRequestHeaders(),
    countryProductId: `${countryProductId}`,
  };

  if (refUrl && headers) {
    headers.refererUrl = refUrl;
  }

  try {
    let body = {
      ...params,
    };
    if (+countryProductId == 1) {
      const sessionId = StorageUtils.getDataFromStorage(StorageKeys.SESSION_ID);
      if (sessionId) body.sessionId = sessionId;
    }
    return Service.getInstance.post(url, body, {
      isHandlerEnabled: true,
      headers: {...headers, Responseformat: 'FLAT'},
    });
  } catch (error) {
    console.log(error, 'qheaders error');
  }
};

export const getSortDataAPICall = async (enquiryId, url, refUrl) => {
  let headers = {
    ...getRequestHeaders(),
    enquiryId: `${enquiryId}`,
  };

  if (refUrl && headers) {
    headers.refererUrl = refUrl;
  }
  try {
    return Service.getInstance.get(url, {
      isHandlerEnabled: true,
      headers: {...headers, Responseformat: 'FLAT'},
    });
  } catch (error) {
    console.log(error, 'qheaders error');
  }
};
export const getQuotesPageAddons = async (countryProductId, refUrl) => {
  let url = Get_QuotesPageAddons;
  const params = {countryProductId};
  let headers = {
    ...getRequestHeaders(),
  };

  if (refUrl && headers) {
    headers.refererUrl = refUrl;
  }
  try {
    return Service.getInstance.post(url, params, {
      isHandlerEnabled: true,
      headers: {...headers, Responseformat: 'FLAT'},
    });
  } catch (error) {
    console.log(error, 'qheaders error');
  }
};
