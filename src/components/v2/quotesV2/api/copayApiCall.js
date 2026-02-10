import {getRequestHeaders} from '../../../../api/MobileDeviceService';
import Service from '../../../../api/Services';
import {
  Copayments_Groups_URL,
  Enquiry_Url,
  Get_All_CoverageType,
} from '../../../../utilities/Url';

export const copaymentsEnquiry = async (params = null, refUrl) => {
  let url = Enquiry_Url;
  let headers = {
    ...(getRequestHeaders()),
  };

  if (refUrl && headers) {
    headers.refererUrl = refUrl;
  }
  try {
    return Service.getInstance.put(url, params, {
      isHandlerEnabled: true,
      headers: {...headers, Responseformat: 'FLAT'},
    });
  } catch (error) {
    console.log(error, 'qheaders error');
  }
};

export const getAllCopayments = async (enquiryId, refUrl) => {
  let url = Copayments_Groups_URL + '/' + enquiryId;
  let headers = {...(getRequestHeaders())};
  if (refUrl && headers) {
    headers.refererUrl = refUrl;
  }
  return Service.getInstance.get(url, {
    isHandlerEnabled: true,
    headers: {...headers},
  });
};
export const getAllCoverageType = async (enquiryId, refUrl) => {
  let url = Get_All_CoverageType + '/' + enquiryId;
  let headers = {...(getRequestHeaders()), enquiryId};
  if (refUrl && headers) {
    headers.refererUrl = refUrl;
  }
  return Service.getInstance.get(url, {
    isHandlerEnabled: true,
    headers: {...headers},
  });
};
