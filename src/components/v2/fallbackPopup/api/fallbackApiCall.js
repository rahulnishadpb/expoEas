import {getRequestHeaders} from '../../../../api/MobileDeviceService';
import Service from '../../../../api/Services';
import {Get_Fallback_Prequote_Url} from '../../../../utilities/Url';
export const getFallbackPrequote = async (
  countryProductId,
  enquiryId,
  refUrl,
) => {
  let url =
    Get_Fallback_Prequote_Url +
    countryProductId +
    '/enquiries/' +
    enquiryId +
    '/prequote';
  let headers = {...(getRequestHeaders())};
  if (refUrl && headers) {
    headers.refererUrl = refUrl;
  }
  return Service.getInstance.get(url, {
    isHandlerEnabled: true,
    headers: {...headers, enquiryId},
  });
};
