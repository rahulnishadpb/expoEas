import {getRequestHeaders} from '../../../../api/MobileDeviceService';
import Service from '../../../../api/Services';
import {COUNTRY_PRODUCT_IDS} from '../../../../utilities/Constants';

import {
  Enquiries_Url,
  Get_Signed_Url,
  Get_Installment_Url,
  Invest_Plan_Url,
  Bike_Plan_Url,
  Car_Plan_Url,
  // Health_Plan_Url,
  Term_Plan_Url,
  Travel_Plan_Url,
  Warranty_Plan_Url,
  Get_Health_Plan_V2_Url,
  Payment_Booking_Url,
  Get_Amendment,
} from '../../../../utilities/Url';

export const getPlans = async ({params, countryProductId, refUrl}) => {
  const ProductToURLMapping = {
    [COUNTRY_PRODUCT_IDS.PRODUCT_ID_5]: Term_Plan_Url,
    [COUNTRY_PRODUCT_IDS.PRODUCT_ID_6]: Bike_Plan_Url,
    [COUNTRY_PRODUCT_IDS.PRODUCT_ID_50]: 'sme-insurance/buy-insurance',
    [COUNTRY_PRODUCT_IDS.PRODUCT_ID_3]: Get_Health_Plan_V2_Url,
    [COUNTRY_PRODUCT_IDS.PRODUCT_ID_1]: Car_Plan_Url,
    [COUNTRY_PRODUCT_IDS.PRODUCT_ID_20]:
      'commercial-vehicle-insurance/buy-insurance',
    [COUNTRY_PRODUCT_IDS.PRODUCT_ID_12]: 'bank-accounts/apply',
    [COUNTRY_PRODUCT_IDS.PRODUCT_ID_7]: 'credit-cards/apply',
    [COUNTRY_PRODUCT_IDS.PRODUCT_ID_8]: 'personal-loans/apply',
    [COUNTRY_PRODUCT_IDS.PRODUCT_ID_2]: Travel_Plan_Url,
    [COUNTRY_PRODUCT_IDS.PRODUCT_ID_4]: Invest_Plan_Url,
    [COUNTRY_PRODUCT_IDS.PRODUCT_ID_30]: Warranty_Plan_Url,
    [COUNTRY_PRODUCT_IDS.PRODUCT_ID_14]: 'home-insurance',
  };
  const url = ProductToURLMapping[countryProductId];
  let headers = {...getRequestHeaders(), countryProductId};
  if (refUrl && headers) {
    headers.refererUrl = refUrl;
  }
  return Service.getInstance.post(url, params, {
    isHandlerEnabled: true,
    headers: {...headers, Responseformat: 'FLAT'},
  });
};
export const thankyouEnquiries = async (params, refUrl, countryProductId) => {
  let url = Enquiries_Url;
  let headers = {...getRequestHeaders()};
  if (refUrl && headers) {
    headers.refererUrl = refUrl;
  }
  headers.countryProductId = countryProductId;
  try {
    const response = await Service.getInstance.post(url, params, {
      isHandlerEnabled: true,
      headers: {...headers, Responseformat: 'FLAT'},
    });
    // Check if response indicates HTML was returned (redirect issue)
    if (response?.error && response?.code === 'HTML_RESPONSE') {
      // Return a fallback response so the app can handle it
      return {
        fallback: true,
        redirectUrl: response?.url,
        message: 'API returned redirect instead of data',
      };
    }
    return response;
  } catch (error) {
    console.log('Error:', error);
    throw error;
  }
};

export const getPolicyDetails = async (params, refUrl) => {
  let url = Get_Signed_Url;
  let headers = {...getRequestHeaders()};
  if (refUrl && headers) {
    headers.refererUrl = refUrl;
  }
  return Service.getInstance.post(url, params, {
    isHandlerEnabled: true,
    headers: {...headers},
  });
};

export const getTransactionDetails = async (params, refUrl) => {
  const url = Get_Installment_Url;
  let headers = {...getRequestHeaders()};
  if (refUrl && headers) {
    headers.refererUrl = refUrl;
  }
  return Service.getInstance.post(url, params, {
    isHandlerEnabled: true,
    headers: {...headers},
  });
};

export const getPlanV2 = async ({params, countryProductId, refUrl}) => {
  const ProductToURLMapping = {
    [COUNTRY_PRODUCT_IDS.PRODUCT_ID_5]: Term_Plan_Url,
    [COUNTRY_PRODUCT_IDS.PRODUCT_ID_6]: Bike_Plan_Url,
    [COUNTRY_PRODUCT_IDS.PRODUCT_ID_50]: 'sme-insurance/buy-insurance',
    [COUNTRY_PRODUCT_IDS.PRODUCT_ID_3]: Get_Health_Plan_V2_Url,
    [COUNTRY_PRODUCT_IDS.PRODUCT_ID_1]: Car_Plan_Url,
    [COUNTRY_PRODUCT_IDS.PRODUCT_ID_20]:
      'commercial-vehicle-insurance/buy-insurance',
    [COUNTRY_PRODUCT_IDS.PRODUCT_ID_12]: 'bank-accounts/apply',
    [COUNTRY_PRODUCT_IDS.PRODUCT_ID_7]: 'credit-cards/apply',
    [COUNTRY_PRODUCT_IDS.PRODUCT_ID_8]: 'personal-loans/apply',
    [COUNTRY_PRODUCT_IDS.PRODUCT_ID_2]: Travel_Plan_Url,
    [COUNTRY_PRODUCT_IDS.PRODUCT_ID_4]: Invest_Plan_Url,
    [COUNTRY_PRODUCT_IDS.PRODUCT_ID_30]: Warranty_Plan_Url,
    [COUNTRY_PRODUCT_IDS.PRODUCT_ID_14]: 'home-insurance',
  };
  const url = ProductToURLMapping[countryProductId];
  let headers = {...getRequestHeaders(), countryProductId};
  if (refUrl && headers) {
    headers.refererUrl = refUrl;
  }
  return Service.getInstance.post(url, params, {
    isHandlerEnabled: true,
    headers: {...headers, Responseformat: 'FLAT'},
  });
};

export const getPlanDetails = async ({
  enquiryId,
  selectionData,
  countryProductId,
  refUrl,
}) => {
  let url = null;
  if (selectionData?.url) {
    url = selectionData.url;
  } else {
    return Promise.reject(() => {
      return 'url is invalid';
    });
  }
  let headers = {...getRequestHeaders(), countryProductId};
  if (refUrl && headers) {
    headers.refererUrl = refUrl;
  }
  const requestData = {enquiryId};
  if (url?.includes('addOn') && selectionData?.planId) {
    requestData.planId = selectionData?.planId;
  }
  return Service.getInstance.post(url, requestData, {
    isHandlerEnabled: true,
    headers: {...headers},
  });
};

export const createPaymentRequest = async (params, refUrl) => {
  let url = Payment_Booking_Url;
  let headers = {...getRequestHeaders()};
  if (refUrl && headers) {
    headers.refererUrl = refUrl;
  }
  return Service.getInstance.post(url, params, {
    isHandlerEnabled: true,
    withCredentials: true,
    headers: {...headers},
  });
};

export const createPaymentAmendment = async (params, refUrl) => {
  let url = Get_Amendment;
  let headers = {...getRequestHeaders()};
  if (refUrl && headers) {
    headers.refererUrl = refUrl;
  }
  return Service.getInstance.post(url, params, {
    isHandlerEnabled: true,
    withCredentials: true,
    headers: {...headers},
  });
};
