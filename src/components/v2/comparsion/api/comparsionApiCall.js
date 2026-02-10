import {getRequestHeaders} from '../../../../api/MobileDeviceService';
import Service from '../../../../api/Services';
import {
  Car_Comparision_Url,
  Comparision_Url,
  Health_Comparision_Url,
} from '../../../../utilities/Url';

export const userComaprisonDetails = async (
  params,
  countryProductId,
  refUrl,
) => {
  let url = Comparision_Url;
  let headers = {...(getRequestHeaders())};
  if (refUrl && headers) {
    headers.refererUrl = refUrl;
  }
  return Service.getInstance.post(url, params, {
    isHandlerEnabled: true,
    headers: {...headers},
  });
};
export const getComaprisonDetails = async (
  params,
  countryProductId,
  refUrl,
) => {
  let url = Comparision_Url;
  switch (countryProductId) {
    case 1:
      url = Car_Comparision_Url;
      break;
    case 3:
      url = Health_Comparision_Url;
      break;

    default:
      url = Comparision_Url;
      break;
  }
  let headers = {...(getRequestHeaders())};
  if (refUrl && headers) {
    headers.refererUrl = refUrl;
  }
  return Service.getInstance.post(url, params, {
    isHandlerEnabled: true,
    headers: {...headers},
  });
};
export const getComaprisonEmailDownload = async (url, params, refUrl,enquiryId) => {
  if (params.isEmail == 1 || params.isEmail == 0) {
    url = url + `&sendEmail=${params.isEmail || 0}`;
  } else if (params.isEmail == 2) {
    url = url + `&sendEmail=0&sendOnWhatsapp=${1}`;
  }
  let headers = {...(getRequestHeaders()),enquiryId};
  if (refUrl && headers) {
    headers.refererUrl = refUrl;
  }
  return Service.getInstance.get(url, {
    isHandlerEnabled: true,
    headers: {...headers},
  });
};
