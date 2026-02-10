/**
 * Created by awadhesh on 11/11/19.
 */
import Service from "../../../api/Services";
import { URL_CONSTANT } from "../utils/urls";

const PrequoteService = {
   createDevice: createDevice,
   createVisit: createVisit,
   createEnquiry: createEnquiry,
   getGenders: getGenders,
   getSmokers: getSmokers,
   callRequest: callRequest,
   uploadFile: uploadFile,
   getTtlUrl,
   getOcrData,
};

function createVisit(params, headers) {
   return Service.getInstance.post(URL_CONSTANT.CREATE_VISIT, params, {
      isHandlerEnabled: true,
      headers,
   });
}

function createDevice(params) {
   return Service.getInstance.post(URL_CONSTANT.CREATE_DEVICE, params, { isHandlerEnabled: false });
}

function createEnquiry(params, headers = {}) {
   return Service.getInstance.post(URL_CONSTANT.CREATE_ENQUIRY, params, {
      isHandlerEnabled: true,
      headers,
   });
}

function getSmokers() {
   return Service.getInstance.get(URL_CONSTANT.GET_SMOKER_LIST, { isHandlerEnabled: true });
}

function getGenders() {
   return Service.getInstance.get(URL_CONSTANT.GET_GENDER_LIST, { isHandlerEnabled: true });
}

function callRequest(url, method, params, headers = {}) {
   method = method.toUpperCase();
   switch (method) {
      case "GET":
         return Service.getInstance.get(url, { handlerEnabled: true, headers });
      case "POST":
         return Service.getInstance.post(url, params, { handlerEnabled: true, headers });
      case "PUT":
         return Service.getInstance.put(url, params, { handlerEnabled: true, headers });
      case "DELETE":
         break;
      default:
         break;
   }
}

function uploadFile(url ,formData, onUploadProgress = () => null) {
   return Service.getInstance.post(url, formData, {
      isHandlerEnabled: true,
      onUploadProgress,
   });
}

function getTtlUrl(params) {
   return Service.getInstance.post(URL_CONSTANT.GET_DOC_URL, params, { isHandlerEnabled: true });
}

function getOcrData(url, params) {
   return Service.getInstance.post(url || URL_CONSTANT.GET_OCR_DATA, params, {
      isHandlerEnabled: true,
   });
}

export default PrequoteService;
