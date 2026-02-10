import {getRequestHeaders} from '../../../../../api/MobileDeviceService';
import Service from '../../../../../api/Services';
import {Add_On_Url} from '../../../../../utilities/Url';

export const submitAddOns = async (params = null, refUrl) => {
  let url = Add_On_Url;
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
export const getCountryList = async (url, refUrl) => {
  let headers = {
    ...(getRequestHeaders()),
  };
  if (refUrl) {
    headers.refererUrl = refUrl;
  }
  return Service.getInstance.get(url, {handlerEnabled: true, headers});
};
