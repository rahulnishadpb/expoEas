import { getRequestHeaders, getSourceId } from '../../../../../api/MobileDeviceService';
import Service from '../../../../../api/Services';
import { config } from '../config';
import store from '../../../../../../store';
import StorageUtils from '../../../../../utilities/StorageUtils';
import StorageKeys from '../../../../../utilities/keys/StorageKeys';

const { _url, endpoints } = config.api;

export async function upload( formData, callbackFun, callBackFunFully ) {
  let uploadIntervalTimer = null;
  try{
    const api = _url + endpoints.upload;
    const sourceId = getSourceId();
    let headers = {
      ...(getRequestHeaders()),
    };
    const refUrl = StorageUtils.getDataFromStorage(StorageKeys.URL_PROPOSAL);;
    if (refUrl) {
      headers.refererUrl = refUrl;
    }
    if(sourceId){
      headers.sourceId = sourceId;
    }
    
    headers.con
    uploadIntervalTimer = callbackFun();
    const responce = await Service.getInstance.post(api, formData, {handlerEnabled: false,  headers: {...headers, 'Content-Type': 'multipart/form-data'}});
    if(responce){
      callBackFunFully();
      clearInterval(uploadIntervalTimer);
    }
    return responce;
  }
  catch(err){
    console.log(err);
  }
  finally {
      clearInterval(uploadIntervalTimer);
  }
}

export async function callCustomerOcrData( payload ) {
  // const api = _url + endpoints.customerOcrData;
  const api = payload.isInternalIp ? _url + endpoints.customerOcrData : _url + endpoints.externalCustomerOcrData;
  const sourceId = getSourceId();
  let headers = {
    ...(getRequestHeaders()),
  };
  const refUrl = StorageUtils.getDataFromStorage(StorageKeys.URL_PROPOSAL);
  if (refUrl) {
    headers.refererUrl = refUrl;
  }
  if(sourceId){
    headers.sourceId = sourceId;
  }
  return Service.getInstance.post(api, {enquiryId: payload.enquiryId}, {handlerEnabled: false, headers})
}

export async function saveDataToEnquiry( payload ) {
  const api = _url + endpoints.saveDataToEnquiry;
  const sourceId = getSourceId();
  let headers = {
    ...(getRequestHeaders()),
  };
  const refUrl = StorageUtils.getDataFromStorage(StorageKeys.URL_PROPOSAL);
  if (refUrl) {
    headers.refererUrl = refUrl;
  }
  if(sourceId){
    headers.sourceId = sourceId;
  }
  return Service.getInstance.put(api, payload, {handlerEnabled: false, headers})
}

export async function callingGetSignedUrl( payload ) {
  const api = _url + endpoints.getSignedUrl;
  const sourceId = getSourceId();
  let headers = {
    ...(getRequestHeaders()),
  };
  const refUrl = StorageUtils.getDataFromStorage(StorageKeys.URL_PROPOSAL);
  if (refUrl) {
    headers.refererUrl = refUrl;
  }
  if(sourceId){
    headers.sourceId = sourceId;
  }
  return Service.getInstance.post(api, payload, {handlerEnabled: false, headers})
}

export async function getAvailableDocument() {
  const api = _url + endpoints.docList;

  let enquiryID = store.getState().enquiry.enquiryID;

  const payload = {
    enquiryId: enquiryID
  }
  const sourceId = getSourceId();
  let headers = {
    ...(getRequestHeaders()),
  };
  const refUrl = StorageUtils.getDataFromStorage(StorageKeys.URL_PROPOSAL);
  if (refUrl) {
    headers.refererUrl = refUrl;
  }
  if(sourceId){
    headers.sourceId = sourceId;
  }
  return Service.getInstance.post(api, payload, {handlerEnabled: false, headers})
}
