import {getRequestHeaders} from '../../../../api/MobileDeviceService';
import Service from '../../../../api/Services';
import StorageKeys from '../../../../utilities/keys/StorageKeys';
import StorageUtils from '../../../../utilities/StorageUtils';
import {
  Delete_MAF_URL,
  Generate_Maf_Signature_Url,
  Generate_Signature_Url,
  GENERATE_SIGNED_MAF_TERM,
  Get_Report_PaymentLinkRequest_Url,
  Get_Signed_Url,
  Payment_Booking_Url,
  Proposal_Form_URL,
  REMOVE_REFERAL,
  TRAVEL_CrossSell_Url,
} from '../../../../utilities/Url';

import {
  Add_On_Url,
  GET_Voucher_Url,
  GET_CrossSell_Url,
  Payment_Gateways_Url,
  Referral_Url,
} from '../../../../utilities/Url';
export const checkoutEnquiry = async (
  method,
  url,
  params,
  refUrl,
  countryProductId = 17,
) => {
  try {
    let headers = {
      ...(getRequestHeaders()),
      countryProductId: countryProductId,
    };

    delete params['currentIndex'];
    delete params['Content-Type'];
    delete params['deviceType'];
    delete params['refererUrl'];
    if (refUrl && headers) {
      headers.refererUrl = refUrl;
    }
    if (headers) {
      console.log(headers, 'headers>>>');
      delete headers['x-api-key'];
    }
    switch (method) {
      case 'GET':
        return Service.getInstance.get(url, {
          isHandlerEnabled: true,
          headers: {...headers},
        });

      case 'POST':
        return Service.getInstance.post(url, params, {
          isHandlerEnabled: true,
          headers: {...headers, Responseformat: 'FLAT'},
        });
      case 'PUT':
        return Service.getInstance.put(url, params, {
          isHandlerEnabled: true,
          headers: {...headers, Responseformat: 'FLAT'},
        });
    }
  } catch (error) {
    console.log(error);
  }
};
export const checkoutReferralEnquiry = async (
  methodOption,
  refUrl,
  countryProductId = 17,
) => {
  try {
    const {url, body: params, enquiryId, method} = methodOption;
    let headers = {
      ...(getRequestHeaders()),
      countryProductId: countryProductId,
      enquiryId,
    };

    delete params['currentIndex'];
    delete params['Content-Type'];
    delete params['deviceType'];
    delete params['refererUrl'];
    if (refUrl && headers) {
      headers.refererUrl = refUrl;
    }
    if (headers) {
      console.log(headers, 'headers>>>');
      delete headers['x-api-key'];
    }
    switch (method) {
      case 'GET':
        return Service.getInstance.get(url, {
          isHandlerEnabled: true,
          headers: {...headers},
        });

      case 'POST':
        return Service.getInstance.post(url, params, {
          isHandlerEnabled: true,
          headers: {...headers, Responseformat: 'FLAT'},
        });
      case 'PUT':
        return Service.getInstance.put(url, params, {
          isHandlerEnabled: true,
          headers: {...headers, Responseformat: 'FLAT'},
        });
    }
  } catch (error) {
    console.log(error);
  }
};
export const getPlans = async (url, params, enquiryId, refUrl) => {
  try {
    let headers = {...(getRequestHeaders())};
    if (enquiryId) {
      headers = {...headers, enquiryId};
      StorageUtils.removeDataFromStorage(StorageKeys.ENQUIRY_ID);
    }
    if (refUrl && headers) {
      headers.refererUrl = refUrl;
    }
    return Service.getInstance.post(url, params, {
      isHandlerEnabled: true,
      headers: {...headers},
    });
  } catch (error) {
    console.error(error);
  }
};

export const removeReferal = async (params, enquiryId, refUrl) => {
  const url = REMOVE_REFERAL + enquiryId;
  let headers = {...(getRequestHeaders())};
  if (enquiryId) {
    headers = {...headers, enquiryId};
  }
  console.log(headers, 'getPlansgetPlansgetPlansgetPlansgetPlansHHH');
  if (refUrl && headers) {
    headers.refererUrl = refUrl;
  }
  return Service.getInstance.put(url, params, {
    isHandlerEnabled: true,
    headers: {...headers},
  });
};
export const addOns = async (params, refUrl) => {
  const url = Add_On_Url;
  let headers = {...(getRequestHeaders())};
  if (refUrl && headers) {
    headers.refererUrl = refUrl;
  }
  return Service.getInstance.post(url, params, {
    isHandlerEnabled: true,
    headers: {...headers},
  });
};
export const vouchers = async (params, refUrl) => {
  const url = GET_Voucher_Url;
  let headers = {...(getRequestHeaders())};
  if (refUrl && headers) {
    headers.refererUrl = refUrl;
  }
  return Service.getInstance.post(url, params, {
    isHandlerEnabled: true,
    headers: {...headers},
  });
};

export const getPaymentGateways = async (params, refUrl, enquiryId = null) => {
  const url = Payment_Gateways_Url;
  const deviceId = StorageUtils.getDataFromStorage(StorageKeys.DEVICE_ID);

  let headers = {...(getRequestHeaders()), deviceId};
  if (enquiryId) {
    headers = {...headers, enquiryId};
  }
  if (refUrl && headers) {
    headers.refererUrl = refUrl;
  }
  return Service.getInstance.post(url, params, {
    isHandlerEnabled: true,
    headers: {...headers},
  });
};
export const referralStatus = async (
  enquiryId,
  params,
  countryProductId = 17,
  refUrl,
) => {
  const url = Referral_Url + '/' + enquiryId;
  let headers = {...(getRequestHeaders()), countryProductId, enquiryId};
  console.log(headers, 'headers>>>>>>>>>>>');

  if (refUrl && headers) {
    headers.refererUrl = refUrl;
  }

  return Service.getInstance.put(url, params, {
    isHandlerEnabled: true,
    headers: {...headers},
  });
};
export const getCrossSell = async refUrl => {
  const url = GET_CrossSell_Url;
  let headers = {...(getRequestHeaders())};
  if (refUrl && headers) {
    headers.refererUrl = refUrl;
  }
  return Service.getInstance.get(url, {
    isHandlerEnabled: true,
    headers,
  });
};
export const getViewQuotePdfLink = async (enquiryId, planId, refUrl) => {
  let url = Generate_Signature_Url;
  let headers = {...(getRequestHeaders())};
  let data = {
    enquiryId: `${enquiryId}`,
    planId: `${planId}`,
  };
  if (refUrl && headers) {
    headers.refererUrl = refUrl;
  }
  return Service.getInstance.post(url, data, {handlerEnabled: true, headers});
};
export const getFilledFormPdfLink = async (enquiryId, planId, refUrl, countryProductId) => {
  let url = Generate_Maf_Signature_Url + '/' + enquiryId;
  if (countryProductId == 5) {
    url = GENERATE_SIGNED_MAF_TERM;
    url = url.replace('$enquiryId', enquiryId);
  }
  let headers = {...(getRequestHeaders())};
  if (refUrl && headers) {
    headers.refererUrl = refUrl;
  }
  return Service.getInstance.get(url, {
    isHandlerEnabled: true,
    headers: {...headers, enquiryId},
  });
};
export const getProposalFormData = async (enquiryId, refUrl) => {
  let url = Proposal_Form_URL + '/' + enquiryId + '/' + 'proposal_form_data';
  let headers = {...(getRequestHeaders())};
  if (refUrl && headers) {
    headers.refererUrl = refUrl;
  }
  return Service.getInstance.get(url, {
    isHandlerEnabled: true,
    headers: {...headers, enquiryId},
  });
};
export const getsignedurl = async (params, refUrl) => {
  let url = Get_Signed_Url;
  let headers = {...(getRequestHeaders())};
  if (refUrl && headers) {
    headers.refererUrl = refUrl;
  }
  return Service.getInstance.post(url, params, {
    isHandlerEnabled: true,
    headers: {...headers},
  });
};
export const getpaymentLinkrequest = async (params, refUrl) => {
  let url = Get_Report_PaymentLinkRequest_Url;
  let headers = {...(getRequestHeaders())};
  if (refUrl && headers) {
    headers.refererUrl = refUrl;
  }
  return Service.getInstance.post(url, params, {
    isHandlerEnabled: true,
    headers: {...headers},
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
    headers: {...headers},
  });
};
export const createPaymentRequest = async (params, refUrl) => {
  let url = Payment_Booking_Url;
  let headers = {...(getRequestHeaders())};
  if (refUrl && headers) {
    headers.refererUrl = refUrl;
  }
  return Service.getInstance.post(url, params, {
    isHandlerEnabled: true,
    withCredentials: true,
    headers: {...headers},
  });
};

export const addTravelCrossSell = async (params, refUrl) => {
  let url = TRAVEL_CrossSell_Url;
  let headers = {...(getRequestHeaders())};
  if (refUrl && headers) {
    headers.refererUrl = refUrl;
  }

  return Service.getInstance.post(url, params, {
    isHandlerEnabled: true,
    withCredentials: true,
    headers: {...headers},
  });
};

export const getTermMaf = async (refUrl, enquiryId, orderId) => {
  let url = GENERATE_SIGNED_MAF_TERM;
  url = url.replace('$enquiryId', enquiryId);
  if (orderId) url += `?orderId=${orderId}`;

  let headers = {...(getRequestHeaders())};
  if (refUrl && headers) {
    headers.refererUrl = refUrl;
  }
  if (enquiryId) {
    headers.enquiryId = enquiryId;
  }
  return Service.getInstance.get(url, {
    isHandlerEnabled: true,
    headers,
  });
};
