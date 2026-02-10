import Configs from '../../../../api/Configs';
import {getRequestHeaders} from '../../../../api/MobileDeviceService';
import Service from '../../../../api/Services';
import {Get_Visit_Url, Signed_Url} from '../../../../utilities/Url';
export const getPolicyDetails = async url => {
  // const url = Policy_Details_Url + pbMatrixLeadId;
  let headers = {...(getRequestHeaders())};
  return Service.getInstance.get(url, {
    isHandlerEnabled: true,
    headers,
  });
};
export const getSignedUrl = async (params = null) => {
  const url = Signed_Url;
  let headers = {...(getRequestHeaders())};
  return Service.getInstance.post(url, params, {
    isHandlerEnabled: true,
    headers,
  });
};

export const navigateToGetVisit = async (params, countryProductId) => {
  let url = Get_Visit_Url;
  if (params.enquiryId) {
    const reqData = {
      ...params,
    };
    let headers = {...(getRequestHeaders())};
    return Service.getInstance.post(url, reqData, {
      isHandlerEnabled: true,
      headers,
    });
  }
};
