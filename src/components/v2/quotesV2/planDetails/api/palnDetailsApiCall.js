import {getRequestHeaders} from '../../../../../api/MobileDeviceService';
import Service from '../../../../../api/Services';
import {COUNTRY_PRODUCT_IDS} from '../../../../../utilities/Constants';
import {
  Enquiry_Url,
  Garage_List,
  Generate_Filtered_GarageList_Pdf_URL,
  Generate_Filtered_NetworkList_Pdf_URL,
  Generate_Signature_Url,
  MaturityCalculator_Url,
  Network_Hospitals,
} from '../../../../../utilities/Url';

export const getViewQuotePdfLink = async (params, refUrl) => {
  let url = Generate_Signature_Url;
  let headers = {...(getRequestHeaders())};

  if (refUrl && headers) {
    headers.refererUrl = refUrl;
  }
  return Service.getInstance.post(url, params, {handlerEnabled: true, headers});
};

export const generateFilteredNetworkListPdf = async (
  params,
  planId,
  refUrl,
) => {
  let url = Generate_Filtered_NetworkList_Pdf_URL;
  let headers = {...(getRequestHeaders())};

  if (refUrl && headers) {
    headers.refererUrl = refUrl;
  }
  return Service.getInstance.post(
    url,
    {...params},
    {handlerEnabled: true, headers},
  );
};
export const generateFilteredGarageListPdf = async (params, planId, refUrl) => {
  let url = Generate_Filtered_GarageList_Pdf_URL;
  let headers = {...(getRequestHeaders())};

  if (refUrl && headers) {
    headers.refererUrl = refUrl;
  }
  return Service.getInstance.post(
    url,
    {...params},
    {handlerEnabled: true, headers},
  );
};
export const getTabsDetails = async (url, refUrl) => {
  // let url = Generate_Signature_Url;
  let headers = {...(getRequestHeaders())};
  // let data = {
  //   enquiryId: `${enquiryId}`,
  //   planId: `${planId}`,
  // };
  if (refUrl && headers) {
    headers.refererUrl = refUrl;
  }
  return Service.getInstance.get(url, {handlerEnabled: true, headers});
};
export const getNetworkHospitals = async (
  {planId = 0, skip = 0, limit = 10, cityId = 1, city, type, providerName},
  refUrl,
) => {
  let url =
    Network_Hospitals +
    planId +
    '?' +
    `skip=${skip}&limit=${limit}&cityId=${cityId}`;
  if (city) {
    url = url + `&city=${city.name}`;
  }
  if (type) {
    url = url + `&type=${type.name}`;
  }
  if (providerName) {
    url = url + `&providerName=${providerName}`;
  }
  let headers = {...(getRequestHeaders())};

  if (refUrl && headers) {
    headers.refererUrl = refUrl;
  }
  return Service.getInstance.get(url, {handlerEnabled: true, headers});
};
export const getGarageList = async (
  {planId = 0, skip = 0, limit = 10, cityId = null, city, garage, searchText},
  refUrl,
) => {
  let url = Garage_List + planId + '?' + `skip=${skip}&limit=${limit}`;
  if (cityId) {
    url = url + `&cityId=${cityId}`;
  }
  if (city) {
    url = url + `&city=${city.name}`;
  }
  if (garage) {
    url = url + `&garage=${garage.id}`;
  }
  if (searchText) {
    url = url + `&searchText=${searchText}`;
  }
  let headers = {...(getRequestHeaders())};

  if (refUrl && headers) {
    headers.refererUrl = refUrl;
  }
  return Service.getInstance.get(url, {handlerEnabled: true, headers});
};

export const updateStrategy = async (enquiryId, params, refererUrl) => {
  let url = Enquiry_Url + '/' + `${enquiryId}`;
  let headers = {...(getRequestHeaders()), enquiryId};
  if (refererUrl && headers) {
    headers.refererUrl = refererUrl;
  }
  return Service.getInstance.put(
    url,
    {...params},
    {handlerEnabled: true, headers},
  );
};

export const maturityCalculator = async (params, refererUrl) => {
  let url = MaturityCalculator_Url;
  let headers = {...(getRequestHeaders())};
  if (refererUrl && headers) {
    headers.refererUrl = refererUrl;
  }
  return Service.getInstance.post(
    url,
    {...params},
    {handlerEnabled: true, headers},
  );
};
