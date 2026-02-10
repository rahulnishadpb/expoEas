import { getRequestHeaders, getSourceId } from '../../../../../api/MobileDeviceService';
import Service from '../../../../../api/Services';
import { config } from '../config';
import store from '../../../../../../store';
import StorageUtils from '../../../../../utilities/StorageUtils';
import StorageKeys from '../../../../../utilities/keys/StorageKeys';


const { _url, endpoints } = config.api;

export async function callEnquiryApi(enquiryId) {
  const api = _url + endpoints.enquiry;
  let payload = {
    enquiryIds: [enquiryId],
  };
  const sourceId = getSourceId();
  let headers = {
    ...(getRequestHeaders()),
  };
  const refUrl = StorageUtils.getDataFromStorage(StorageKeys.URL_PROPOSAL);
  if (refUrl) {
    headers.refererUrl = refUrl;
  }
  if (sourceId) {
    headers.sourceId = sourceId;
  }
  return Service.getInstance.post(api, payload, { handlerEnabled: false, headers });
}

export async function callScreenData(body, url) {
  const sourceId = getSourceId();
  let headers = {
    ...(getRequestHeaders()),
  };
  const refUrl = StorageUtils.getDataFromStorage(StorageKeys.URL_PROPOSAL);
  if (refUrl) {
    headers.refererUrl = refUrl;
  }
  if (sourceId) {
    headers.sourceId = sourceId;
  }
  if (body.enquiryId) {
    headers.enquiryId = body.enquiryId;
  }
  return Service.getInstance.post(url, body, { handlerEnabled: false, headers });
}

export async function fetchPlanApi(url, payload) {
  const sourceId = getSourceId();
  let headers = {
    ...(getRequestHeaders()),
  };
  const refUrl = StorageUtils.getDataFromStorage(StorageKeys.URL_PROPOSAL);
  if (refUrl) {
    headers.refererUrl = refUrl;
  }
  if (sourceId) {
    headers.sourceId = sourceId;
  }
  return Service.getInstance.post(url, payload, { handlerEnabled: false, headers });
}

export async function submitWhatsappResponse(payload) {
  const sourceId = getSourceId();
  let headers = {
    ...(getRequestHeaders()),
  };
  const refUrl = StorageUtils.getDataFromStorage(StorageKeys.URL_PROPOSAL);
  if (refUrl) {
    headers.refererUrl = refUrl;
  }
  if (sourceId) {
    headers.sourceId = sourceId;
  }
  let enquiryID = store.getState().enquiry.enquiryID;
  const api = _url + (endpoints.whatsappApi).replace(':enquiryId', enquiryID);

  return Service.getInstance.put(api, payload, { handlerEnabled: false, headers })
}

const cache = new Map();

export async function fetchOptionsApi(url) {
  if (cache.has(url)) {
    return cache.get(url);
  }

  const { data } = await Service.getInstance.get(url);

  cache.set(url, data);

  return data;
}

export async function getPepStatus() {
  let enquiryID = store.getState().enquiry.enquiryID;
  let api = _url + endpoints.pepStatus.replace(':enquiryId', enquiryID);
  let headers = {...getRequestHeaders()};
  return Service.getInstance.get(api, {
    isHandlerEnabled: true,
    headers: {...headers},
  });
}

export async function saveDataInEnquiry(payload = null) {
  let enquiryId = store.getState().enquiry.enquiryID;
  const apiUrl = _url + endpoints.putEnquiry;

  let param = payload;

  if (!payload.hasOwnProperty('enquiryId')) {
    param = { enquiryId: enquiryId, ...payload }
  }
  const sourceId = getSourceId();
  let headers = {
    ...(getRequestHeaders()),
  };
  const refUrl = StorageUtils.getDataFromStorage(StorageKeys.URL_PROPOSAL);
  if (refUrl) {
    headers.refererUrl = refUrl;
  }
  if (sourceId) {
    headers.sourceId = sourceId;
  }
  return Service.getInstance.put(apiUrl, param, { handlerEnabled: false, headers });
}

export async function sendNBQEmail() {
  let enquiryId = store.getState().enquiry.enquiryID;
  const apiUrl = _url + endpoints.nbqEmail;

  const payload = {
    enquiryId, type: 1
  }

  const sourceId = getSourceId();
  let headers = {
    ...(getRequestHeaders()),
  };
  const refUrl = StorageUtils.getDataFromStorage(StorageKeys.URL_PROPOSAL);
  if (refUrl) {
    headers.refererUrl = refUrl;
  }
  if (sourceId) {
    headers.sourceId = sourceId;
  }
  return Service.getInstance.post(apiUrl, payload, { handlerEnabled: false, headers });
}

export async function getRequest(url) {
  if (!url) return;
  const sourceId = getSourceId();
  let headers = {
    ...(getRequestHeaders()),
  };
  const refUrl = StorageUtils.getDataFromStorage(StorageKeys.URL_PROPOSAL);
  if (refUrl) {
    headers.refererUrl = refUrl;
  }
  if (sourceId) {
    headers.sourceId = sourceId;
  }
  const data = await Service.getInstance.get(url, { handlerEnabled: false, headers });
  return data;
}

export async function postRequest(url, payload) {
  const sourceId = getSourceId();
  let headers = {
    ...(getRequestHeaders()),
  };
  const refUrl = StorageUtils.getDataFromStorage(StorageKeys.URL_PROPOSAL);
  if (refUrl) {
    headers.refererUrl = refUrl;
  }
  if (sourceId) {
    headers.sourceId = sourceId;
  }

  const { data } = await Service.getInstance.post(url, payload, { handlerEnabled: false, headers });
  return data;
}

export async function deleteDoc(payload) {
  let api = _url + endpoints.deleteDocument;
  const sourceId = getSourceId();
  let headers = {
    ...(getRequestHeaders()),
  };
  const refUrl = StorageUtils.getDataFromStorage(StorageKeys.URL_PROPOSAL);
  if (refUrl) {
    headers.refererUrl = refUrl;
  }
  if (sourceId) {
    headers.sourceId = sourceId;
  }

  return Service.getInstance.put(api, payload, { handlerEnabled: false, headers });
}

export async function getTatStatus() {
  let enquiryId = store.getState().enquiry.enquiryID;
  let api = _url + endpoints.tatData;
  let headers = {
    ...(getRequestHeaders()),
  };
  const refUrl = StorageUtils.getDataFromStorage(StorageKeys.URL_PROPOSAL);
  if (refUrl) {
    headers.refererUrl = refUrl;
  }
  if (sourceId) {
    headers.sourceId = sourceId;
  }

  const { data } = await Service.getInstance.post(api, { enquiryId }, { handlerEnabled: false, headers });
  return data;
}

export async function postOcrLogData(payload) {
  let api = _url + endpoints.docAiLog;
  let headers = {
    ...(getRequestHeaders()),
  };
  const refUrl = StorageUtils.getDataFromStorage(StorageKeys.URL_PROPOSAL);
  if (refUrl) {
    headers.refererUrl = refUrl;
  }
  if (sourceId) {
    headers.sourceId = sourceId;
  }
  return Service.getInstance.post(api, payload, { handlerEnabled: false, headers });
}
