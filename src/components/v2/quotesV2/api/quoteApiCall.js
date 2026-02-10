import { isEmpty } from 'lodash';
import Configs from '../../../../api/Configs';
import {getRequestHeaders} from '../../../../api/MobileDeviceService';
import Service from '../../../../api/Services';
import { COUNTRY_PRODUCT_IDS } from '../../../../utilities/Constants';
import StorageKeys from '../../../../utilities/keys/StorageKeys';
import StorageUtils from '../../../../utilities/StorageUtils';
import {
  Copayments_Groups_URL,
  Delete_MAF_URL,
  Enquiries_Url,
  Enquiry_Url,
  Get_All_Features,
  Get_All_Plan_Offers,
  Get_All_Plan_Quotes_Offers,
  Get_Signed_Url,
  Network_Hospitals,
  UPDATE_ENQUIRY,
  User_Selection_Url,
} from '../../../../utilities/Url';

export const userSelection = async (params = null, refUrl) => {
  let url = User_Selection_Url;
  let headers = {
    ...(getRequestHeaders()),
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
export const getsignedurl = async (params, refUrl) => {
  let url = Get_Signed_Url;
  let headers = {...(getRequestHeaders())};
  if (refUrl && headers) {
    headers.refererUrl = refUrl;
  }
  return Service.getInstance.post(url, params, {
    isHandlerEnabled: true,
    headers: {...headers, Responseformat: 'FLAT'},
  });
};
export const getAllFeatures = async (params, refUrl) => {
  let url = Get_All_Features + `?cityId=${params['cityId']}`;
  let headers = {...(getRequestHeaders())};
  if (refUrl && headers) {
    headers.refererUrl = refUrl;
  }
  return Service.getInstance.get(url, {
    isHandlerEnabled: true,
    headers: headers,
  });
};

export const getAllNetworkHospitals = (body, refUrl) => {
  let headers = {...(getRequestHeaders())};
  if (refUrl && headers) {
    headers.refererUrl = refUrl;
  }
  const url = Configs.BASE_URL +`/health/getAllNetworkHospitals?cityId=${body?.cityId}`;
  return Service.getInstance.get(url, {
    isHandlerEnabled: true,
    headers: headers,
  });
}


export const getHealthPremiumIncrease = (refUrl) => {
  let headers = {...(getRequestHeaders())};
  if (refUrl && headers) {
    headers.refererUrl = refUrl;
  }
  const url = Configs.BASE_URL +`/health/getAllPlanQuotesOffers`;
  return Service.getInstance.get(url, {
    isHandlerEnabled: true,
    headers: headers,
  });
}

export const getAllActivePlanDetails = (body, refUrl) => {
  let headers = {...(getRequestHeaders())};
  if (refUrl && headers) {
    headers.refererUrl = refUrl;
  }
  const url = Configs.BASE_URL +`/health/getAllActivePlanDetails?cityId=${body?.cityId}`;
  return Service.getInstance.get(url, {
    isHandlerEnabled: true,
    headers: headers,
  });
}

export const getAllPlanOffers = async (params, refUrl) => {
  let url = Get_All_Plan_Offers + `?cityId=${params['cityId']}`;
  let headers = {...(getRequestHeaders())};
  if (refUrl && headers) {
    headers.refererUrl = refUrl;
  }
  return Service.getInstance.get(url, {
    isHandlerEnabled: true,
    headers: headers,
  });
};
export const deleteMaf = async (params, refUrl) => {
  let url = Delete_MAF_URL;
  let headers = {...(getRequestHeaders())};
  if (refUrl && headers) {
    headers.refererUrl = refUrl;
  }
  return Service.getInstance.put(url, params, {
    isHandlerEnabled: true,
    headers: {...headers, Responseformat: 'FLAT'},
  });
};
export const quotesEnquiry = async (params = null, refUrl) => {
  try {
    let url = Enquiry_Url;
    const countryProductId = StorageUtils.getDataFromStorage(StorageKeys.COUNTRYPRODUCT_ID);
    let headers = {
      ...(getRequestHeaders()),
      countryProductId,
    };

    if (refUrl && headers) {
      headers.refererUrl = refUrl;
    }

    return Service.getInstance.put(url, params, {
      isHandlerEnabled: true,
      headers: {...headers, Responseformat: 'FLAT'},
    });
  } catch (error) {
    console.log(error, 'qheaders error');
  }
};
export const updateEnquiry = async (body = null, refUrl, countryProductId) => {
    let headers = {
      ...(getRequestHeaders()),
      countryProductId,
    };

    if (refUrl && headers) {
      headers.refererUrl = refUrl;
    }
    return Service.getInstance.put(UPDATE_ENQUIRY, body, {
      isHandlerEnabled: true,
      headers: {...headers},
    });
}
export const getAllPlanQuotesOffers = async (params, refUrl) => {
  let url = Get_All_Plan_Quotes_Offers;
  let headers = {...(getRequestHeaders())};
  if (refUrl && headers) {
    headers.refererUrl = refUrl;
  }
  return Service.getInstance.get(url, {
    isHandlerEnabled: true,
    headers: {...headers},
  });
};
export const getOptions = async (
  {
    async = false,
    idKey = 'id',
    param = null,
    url = `${Configs.BASE_URL}/user/model_years`,
    valueKey = 'name',
  },
  refUrl,
  enquiryId,
) => {
  try {
    let headers = {...(getRequestHeaders())};
    if (refUrl && headers) {
      headers.refererUrl = refUrl;
    }
    if (enquiryId && headers) {
      headers.enquiryId = enquiryId;
    }
    return Service.getInstance.get(url, {
      isHandlerEnabled: true,
      headers: {...headers},
    });
  } catch (error) {
    console.log(error);
  }
};

export const getEnquiries = async (params, refUrl, countryProductId) => {
    let headers = {...(getRequestHeaders())};
    if (refUrl && headers) {
      headers.refererUrl = refUrl;
    }
    headers.countryProductId = countryProductId;
    return Service.getInstance.post(Enquiries_Url, params, { headers: { responseFormat: 'FLAT', ...headers } }).then((res) => {
      let data = res.enquiries;
      return {
          data: data,
          fallback: res.fallback ? res.fallback : null
      };
  });
};

export const getQuotes = ({ enquiryId, enquiry, url, paymentFrequency = '', payTerm = '', isRenewalExists = false, isComparison = false, refUrl, countryProductId }) => {
  let headers = {...(getRequestHeaders())};
  if (refUrl && headers) {
    headers.refererUrl = refUrl;
  }
  headers.countryProductId = countryProductId;
  let params = { enquiryId: enquiryId };

  if (headers && headers.countryProductId == 1) {
      // params.isRenewalExists = isRenewalExists;
      if (!isComparison) {
          params['filters'] = enquiry?.filters;
          params['sorts'] = enquiry?.sorts?.length ? [{filterSortMasterId: enquiry?.sorts?.[0] && enquiry?.sorts?.[0].filterSortMasterId}] : enquiry.sorts;

          const sessionId = StorageUtils.getDataFromStorage(StorageKeys.SESSION_ID);
          const utmSource = enquiry.utmSource;
          if (sessionId) {
              params['sessionId'] = sessionId;
          }
          if (!isEmpty(utmSource)) {
              params['utmSource'] = utmSource;
          }
      } else {
          if (countryProductId == COUNTRY_PRODUCT_IDS.PRODUCT_ID_1) {
              params['getLatestQuotes'] = true;
          }
      }
  }
  if (payTerm) {
      params['payTerm'] = payTerm
  }
  if (paymentFrequency) {
      params['paymentFrequency'] = parseInt(paymentFrequency);
  }
  return Service.getInstance.post(url, params, {
    isHandlerEnabled: true,
    headers: {...headers},
  });
}

export const getPlanOffers = async (params, refUrl) => {  
  let url = Get_All_Plan_Offers + `?cityId=${params['cityId']}`;
  let headers = {...(getRequestHeaders())};
  if (refUrl && headers) {
    headers.refererUrl = refUrl;
  }
  return Service.getInstance.get(url, {
    isHandlerEnabled: true,
    headers: {...headers},
  });
}

export const whatsappEnableApi = async ({ enquiryId, isWhatsappEnable, refUrl, countryProductId }) => {
  let url = Configs.BASE_URL + '/user/enquiry/' + enquiryId + '/iswhatsappenable';
  let reqData = { isWhatsappEnable };
  let headers = {...(getRequestHeaders())};
  if (refUrl && headers) {
    headers.refererUrl = refUrl;
  }
  if (countryProductId) {
    headers.countryProductId = countryProductId;
  }
  if (enquiryId) {
      headers.enquiryId = enquiryId;
  }
  return Service.getInstance.put(url, reqData, {
    isHandlerEnabled: true,
    headers: {...headers},
  });
}

export const createEnquiry = async (params, {
  enquiryId,
  prequoteStep = 1,
  type,
}, customHeaders) => {
  params = Utils.removeNullValues(params);
  let url = Configs.BASE_URL + '/user/v2/enquiry';
  if (type) {
    url += '?type=' + type;
  }
  if (prequoteStep) {
      url += `${type ? '&' : '?'}prequoteStep=` + prequoteStep;
  }
  let headers = {...(getRequestHeaders())};
  if (refUrl && headers) {
    headers.refererUrl = refUrl;
  }
  if (params && !params.enquiryId) {
      headers.enquiryId = enquiryId;
  }
  if (customHeaders) {
      headers = {
          ...headers,
          ...customHeaders,
      }
  }
  return Service.getInstance.put(url, params, {
    isHandlerEnabled: true,
    headers: {...headers},
  });
}

export const getViewQuotePdfLink = (enquiryId,planId, planVariantId = null, subTpaId, refUrl) => {
  let url = Configs.BASE_URL + `/report/generate_quotation`;
  let headers = {...(getRequestHeaders())};
  if (refUrl && headers) {
    headers.refererUrl = refUrl;
  }
  const sessionId = StorageUtils.getDataFromStorage(StorageKeys.SESSION_ID);
  let data = {
      enquiryId: enquiryId,
      planId: `${planId}`,
  }
  if (planVariantId) {
      data.planVariantId = `${planVariantId}`;
  }
  if (subTpaId) {
      data.planSubVariantId = `${subTpaId}`;
  }
  if (sessionId) {
      data.sessionId = `${sessionId}`;
  }
  return Service.getInstance.post(url, data,  {
    isHandlerEnabled: true,
    headers: {...headers},
  });
}

export const getHealthHospitalPdf = (body, refUrl) => {
  let headers = {...(getRequestHeaders())};
  if (refUrl && headers) {
    headers.refererUrl = refUrl;
  }
  return Service.getInstance.post(Configs.BASE_URL + '/report/generateFilteredNetworkListPdf', body, {
    isHandlerEnabled: true,
    headers: {...headers},
  });
}

export const generatePlanGaragePdf = (body, refUrl) => {
  let headers = {...(getRequestHeaders())};
  if (refUrl && headers) {
    headers.refererUrl = refUrl;
  }
  return Service.getInstance.post(Configs.BASE_URL + '/report/generatePlanGaragePdf', body, {
    isHandlerEnabled: true,
    headers: {...headers},
  });
}

export const getGarageNames = (providerId, cityId, refUrl) => {
  let headers = {...(getRequestHeaders())};
  if (refUrl && headers) {
    headers.refererUrl = refUrl;
  }
  let url = Configs.BASE_URL + `/car/garages/${providerId}`;
  if (cityId) {
      url += `/${cityId}`;
  }
  return Service.getInstance.get(url, {
    isHandlerEnabled: true,
    headers: {...headers},
  });
};

export const getGarage = (reqData, refUrl) => {
  const { planId, city, searchText, skip, limit, garageId, cityId } = reqData
  let url = Configs.BASE_URL + '/car/garageList/' + planId;

  const params = {
      skip: skip,
      limit: limit,
      city: city,
      searchText: searchText,
      garageId: garageId,
      cityId: cityId,
  };

  for (let key in params) {
      if (params[key] == '') {
          delete params[key]
      }
  }

  let headers = {...(getRequestHeaders())};
  if (refUrl && headers) {
    headers.refererUrl = refUrl;
  }
  return Service.getInstance.get(url, { params: { ...params } }, { isHandlerEnabled: true, headers: {...headers}, });
}

export const getCities = (refUrl) => {
  let url = Configs.BASE_URL + '/user/cities';
  let headers = {...(getRequestHeaders())};
  if (refUrl && headers) {
    headers.refererUrl = refUrl;
  }
  return Service.getInstance.get(url, { isHandlerEnabled: true, headers: {...headers}, });
}

export const getTypes = () => {
  return Promise.resolve([{
      id: 1, name: 'Clinics'
  },
  {
      id: 2, name: 'Diagnostic Centers & Labs'
  },
  {
      id: 3, name: 'Hospitals'
  },
  {
      id: 4, name: 'Optical'
  },
  {
      id: 5, name: 'Pharmacies'
  },
  {
      id: 6, name: 'Day Care'
  },
  {
      id: 7, name: 'Dental'
  }
  ]);
}

export const getNetworks = (reqData, refUrl) => {
  const { planId, type, city, providerName, skip, limit, order, cityId, subTpaId } = reqData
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
  if (subTpaId) {
    url = url + `&subTpaId=${subTpaId}`;
  }
  let headers = {...(getRequestHeaders())};

  if (refUrl && headers) {
    headers.refererUrl = refUrl;
  }
  return Service.getInstance.get(url, {handlerEnabled: true, headers});
}

export const callRequest = (url, method, params, refUrl) => {
  let headers = {...(getRequestHeaders())};
  if (refUrl && headers) {
    headers.refererUrl = refUrl;
  }

  method = method.toUpperCase();
  switch (method) {
      case 'GET':
          return Service.getInstance.get(url, { isHandlerEnabled: true, headers });
      case 'POST':
          return Service.getInstance.post(url, params, { isHandlerEnabled: true, headers });
      case 'PUT':
          return Service.getInstance.put(url, params, { isHandlerEnabled: true, headers });
      case 'DELETE':
          break;
      default:
          break;
  }
}
export const getSumAssured = (planId, refUrl) => {
  let headers = {...(getRequestHeaders())};
  if (refUrl && headers) {
    headers.refererUrl = refUrl;
  }
  const url = Configs.BASE_URL +`/investment/plan/sumAssured/${planId}`;
  return Service.getInstance.get(url, {
    isHandlerEnabled: true,
    headers: {...headers},
  });
}

export const updateEnquiryData = (requestQbject, ENQUIRYID , refUrl) =>{
  let url = Configs.BASE_URL + `/user/enquiry/${ENQUIRYID}`;
  let headers = {...(getRequestHeaders())};
  if (refUrl && headers) {
    headers.refererUrl = refUrl;
  }
  return Service.getInstance.put(url, {...requestQbject}, {
    isHandlerEnabled: true,
    headers: {...headers},
  });
}

export const multipleUserAddons = (body, refUrl) => {
  let headers = {...(getRequestHeaders())};
  if (refUrl && headers) {
    headers.refererUrl = refUrl;
  }
  return Service.getInstance.post(Configs.BASE_URL + '/user/multipleUserAddons', body, {
    isHandlerEnabled: true,
    headers: {...headers},
  });
}

export const getCopaymentsGroups = (enquiryId, refUrl) => {
  let url = Configs.BASE_URL + `/health/copayments-groups/${enquiryId}`;
  let headers = {...(getRequestHeaders())};
  if (refUrl && headers) {
    headers.refererUrl = refUrl;
  }
  return Service.getInstance.get(url, { isHandlerEnabled: true, headers });
}

export const getCoverageData = (url, refUrl) => {
  let headers = {...(getRequestHeaders())};
  if (refUrl && headers) {
    headers.refererUrl = refUrl;
  }
  return Service.getInstance.get(url, { isHandlerEnabled: true, headers });
}

export function getBannerDetailsApi(cpid, refUrl) {
  let url = Configs.BASE_URL + "/user/getQuotesPageAddons";

  let reqBody = {
      countryProductId: cpid,
  };

  let headers = {...(getRequestHeaders())};
  if (refUrl && headers) {
    headers.refererUrl = refUrl;
  }
  return Service.getInstance.post(url, reqBody, { isHandlerEnabled: true, headers });
}

export const comparisonDetails = (reqData, refUrl) => {
  let url = Configs.BASE_URL + "/user/comparison_details";
  let headers = {...(getRequestHeaders())};
  if (refUrl && headers) {
    headers.refererUrl = refUrl;
  }
  return Service.getInstance.post(url, reqData, { handlerEnabled: true, headers });
}

export const getSignedUrl = (params, refUrl) => {
  let headers = {...(getRequestHeaders())};
  if (refUrl && headers) {
    headers.refererUrl = refUrl;
  }
  return Service.getInstance.post(Configs.BASE_URL + '/documents/getSignedUrl', params, {
    handlerEnabled: true, headers
  });
}

export function removeUploadedDocument(reqParam, refUrl) {
  let headers = {...(getRequestHeaders())};
  if (refUrl && headers) {
    headers.refererUrl = refUrl;
  }
  return Service.getInstance.put(
    Configs.BASE_URL + "/user/user_documents/delete",
    reqParam,
    { handlerEnabled: true, headers }
  );
}

export function removeSignatureBackground(reqParam, refUrl) {
  let headers = {...(getRequestHeaders())};
  if (refUrl && headers) {
    headers.refererUrl = refUrl;
  }
  return Service.getInstance.post(
    Configs.BASE_URL + "/report/maf/removeSignatureBackground",
    reqParam,
    { handlerEnabled: true, headers }
  );
}

export function upload(reqData, countryProductId, refUrl) {
  let headers = {...(getRequestHeaders())};
  if (refUrl && headers) {
    headers.refererUrl = refUrl;
  }

  const formData = new FormData();
  
  // Format file object correctly for React Native FormData
  // FormData expects an object with uri (file path), type, and name properties
  const file = reqData.file;
  if (file) {
    // Ensure file object has the correct format for React Native FormData
    // Support both uri and url properties for backward compatibility
    const fileForFormData = {
      uri: file.uri || file.url || file.path,
      type: file.type || 'image/png',
      name: file.name || file.filename || 'digital_signature.png',
    };
    
    formData.append("file", fileForFormData);
  }
  
  formData.append("enquiryId", reqData.enquiryId);
  formData.append("documentId", reqData.documentId);
  formData.append("identifyDocument", reqData.identifyDocument || false);

  return Service.getInstance.post(Configs.BASE_URL + "/documents/uploadDocument", formData, {
    isHandlerEnabled: true,
    headers: {...headers, enquiryId: reqData.enquiryId,
    'Content-Type' :'multipart/form-data'
  },
  });
}

export const sendOTPCode=(body, refUrl)=> {
  let headers = {...(getRequestHeaders())};
  if (refUrl && headers) {
    headers.refererUrl = refUrl;
  }

  return Service.getInstance.post(Configs.BASE_URL + '/user/sendOtp', body, { handlerEnabled: true, headers });
}

export const verifyOTPCode=(body, refUrl)=> {
  let headers = {...(getRequestHeaders())};
  if (refUrl && headers) {
    headers.refererUrl = refUrl;
  }

  return Service.getInstance.post(Configs.BASE_URL + '/user/otp', body, { handlerEnabled: true, headers });
}


