import {getRequestHeaders} from '../../../../../api/MobileDeviceService';
import Service from '../../../../../api/Services';
import UrlBuilder from '../../../../../api/UrlBuilder';

import {
  Get_Payment_History_Url,
  Get_Signed_Url,
} from '../../../../../utilities/Url';
import ValidationUtils from '../../../../../utilities/ValidationUtils';

export const getPaymentHistoryDetails = async (params = null, refUrl) => {
  let urlBuilder = new UrlBuilder(Get_Payment_History_Url);

  // if (params.limit) {
  //   urlBuilder.addQueryParam('limit', params.limit);
  // }
  urlBuilder.addQueryParam('limit', 20);
  if (ValidationUtils.checkValueExists(params.offset)) {
    urlBuilder.addQueryParam('offset', params.offset);
  }
  if (params.leadId) {
    urlBuilder.addQueryParam('leadId', params.leadId);
  }
  let url = urlBuilder.build();

  let headers = {
    ...(getRequestHeaders()),
  };

  if (refUrl && headers) {
    headers.refererUrl = refUrl;
  }
  try {
    return Service.getInstance.get(url, {
      isHandlerEnabled: true,
      headers: {...headers},
    });
  } catch (error) {
    console.log(error, 'qheaders error');
  }
};

export const getSignedDocUrl = async (params, countryProductId, refUrl) => {
  let url = Get_Signed_Url;
  let headers = {...(getRequestHeaders()), countryProductId};
  if (refUrl && headers) {
    headers.refererUrl = refUrl;
  }
  return Service.getInstance.post(url, params, {
    isHandlerEnabled: true,
    headers: {...headers},
  });
};
