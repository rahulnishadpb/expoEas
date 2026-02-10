import {getRequestHeaders} from '../../../../api/MobileDeviceService';
import Service from '../../../../api/Services';
import StorageKeys from '../../../../utilities/keys/StorageKeys';
import StorageUtils from '../../../../utilities/StorageUtils';
import {Submit_Filters_Url, updateChassis} from '../../../../utilities/Url';
import ValidationUtils from '../../../../utilities/ValidationUtils';
export const updateEditUserInfo = async (
  url,
  method,
  params = null,
  refUrl,
) => {
  let headers = {
    ...(getRequestHeaders()),
  };

  if (refUrl && headers) {
    headers.refererUrl = refUrl;
  }
  let storedVisitData = StorageUtils.getDataFromStorage(StorageKeys.VISIT_ID);
  let visitId = storedVisitData?.visitId;
  params = {
    ...params,
    sourceId: headers.sourceId,
    deviceUuid: headers.deviceUuid,
    visitId: visitId,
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
export const getCountryList = async (url, refUrl) => {
  let headers = {
    ...(getRequestHeaders()),
  };
  if (refUrl) {
    headers.refererUrl = refUrl;
  }
  return Service.getInstance.get(url, {handlerEnabled: true, headers});
};

// .....edit info api
export const callPostApi = (fetchOption, value, refUrl) => {
  let headers = {
    ...(getRequestHeaders()),
  };

  if (refUrl && headers) {
    headers.refererUrl = refUrl;
  }
  const {url, params} = fetchOption;
  let body = {
    type: fetchOption?.type,
  };
  for (let i = 0; i < params?.length; i++) {
    let param = params[i];
    body[param] = value;
  }
  return Service.getInstance.post(url, body, {handlerEnabled: true, headers});
};

export const fetchOption = async (fetchOption, refUrl) => {
  const {method, url, params} = fetchOption;
  let headers = {
    ...(getRequestHeaders()),
  };

  if (refUrl && headers) {
    headers.refererUrl = refUrl;
  }

  if (method === 'GET') {
    let _url = url;
    if (!!params?.length) {
      params.forEach(item => {
        console.log('params', item);
        let value = item.value;
        if (
          typeof value === 'object' &&
          !Array.isArray(value) &&
          value !== null
        ) {
          value = value.id;
        }
        if (
          item.id == 'dateOfBirth' &&
          ValidationUtils.checkValueExists(value)
        ) {
          let dates = value?.split('/');
          value =
            dates && dates.length == 3
              ? `${dates[2]}${dates[1]}${dates[0]}`
              : ''; //yyyymmdd
        } else if (
          item.id == 'uaeDrivingExperience' &&
          ValidationUtils.checkValueExists(value)
        ) {
          // value = parseInt(value / 12);
        }
        _url = _url.replace(`:${item.id}`, value);
        _url = _url.replace(item.id, value);
      });
    }
    return Service.getInstance.get(_url, {handlerEnabled: true, headers});
  } else if (method === 'POST') {
    let body = params?.[0];
    return Service.getInstance.post(url, body, {handlerEnabled: true, headers});
  }
};

export const getUserVehicleDetails = async (params, refUrl) => {
    let url = updateChassis;
    let headers = {
      ...(getRequestHeaders()),
    };
    if (refUrl) {
      headers.refererUrl = refUrl;
    }
    return Service.getInstance.post(url, params, {
      isHandlerEnabled: true,
      headers: {...headers},
    });
}
