import {
  getRequestHeaders,
  getSourceId,
} from '../../../../api/MobileDeviceService';
import Service from '../../../../api/Services';
import {
  GET_COUNTRY_Url,
  VALIDATE_WHATAPP_Url,
  UPDATE_WHATAPP_NUMBER_Url,
} from '../../../../utilities/Url';

export const updateWhatsappNumber = async (params, refUrl) => {
  let url = UPDATE_WHATAPP_NUMBER_Url;
  const sourceId = getSourceId();
  let headers = {
    ...(getRequestHeaders()),
  };
  if (refUrl) {
    headers.refererUrl = refUrl;
  }
  delete headers.countryProductId;
  return Service.getInstance.post(url, params, {handlerEnabled: true, headers});
};
export const getCountryList = async (refUrl) => {
  let url = GET_COUNTRY_Url;
  const sourceId = getSourceId();
  let headers = {
    ...(getRequestHeaders()),
  };
  if (refUrl) {
    headers.refererUrl = refUrl;
  }
  return Service.getInstance.get(url, {handlerEnabled: true, headers});
};

export const isValidWhatsapp = async (params, refUrl) => {
  let url = VALIDATE_WHATAPP_Url;
  const sourceId = getSourceId();
  let headers = {
    ...(getRequestHeaders()),
  };
  if (refUrl) {
    headers.refererUrl = refUrl;
  }
  delete headers.countryProductId;
  return Service.getInstance.post(url, params, {handlerEnabled: true, headers});
};
