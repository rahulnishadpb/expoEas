import {getRequestHeaders} from '../../../../../api/MobileDeviceService';
import Service from '../../../../../api/Services';

export const updateEditUserInfo = async ({
  url,
  method,
  params = null,
  refUrl,
}) => {
  let headers = {
    ...(getRequestHeaders()),
  };

  if (refUrl && headers) {
    headers.refererUrl = refUrl;
  }
  params = {
    ...params,
  };
  try {
    switch (method) {
      case 'GET':
        return Service.getInstance.get(url, {
          isHandlerEnabled: true,
          headers: {...headers, Responseformat: 'FLAT'},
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
    console.log(error, 'qheaders error');
  }
};
