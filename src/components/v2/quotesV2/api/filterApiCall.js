import {getRequestHeaders} from '../../../../api/MobileDeviceService';
import Service from '../../../../api/Services';
import {Submit_Filters_Url} from '../../../../utilities/Url';
export const getFiltersDataAPICall = async (url, params = null, refUrl) => {
  let headers = {
    ...(getRequestHeaders()),
  };

  if (refUrl && headers) {
    headers.refererUrl = refUrl;
  }
  try {
    return !params
      ? Service.getInstance.get(url, {
          isHandlerEnabled: true,
          headers: {...headers, Responseformat: 'FLAT'},
        })
      : Service.getInstance.post(url, params, {
          isHandlerEnabled: true,
          headers: {...headers, Responseformat: 'FLAT'},
        });
  } catch (error) {
    console.log(error, 'qheaders error');
  }
};
export const submitFilter = async (params = null, refUrl) => {
  let url = Submit_Filters_Url;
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
