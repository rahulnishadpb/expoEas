import {Platform} from 'react-native';
import {
  getRequestHeaders,
  getSourceId,
} from '../../../../api/MobileDeviceService';
import Service from '../../../../api/Services';
import {
  Device_Uuid,
  IsIndian_Url,
  VisitId_Url,
} from '../../../../utilities/Url';
import moment from 'moment';
import StorageUtils from '../../../../utilities/StorageUtils';
import StorageKeys from '../../../../utilities/keys/StorageKeys';

export const getDeviceUuid = async (params = null) => {
  const url = Device_Uuid;
  let headers = {...(getRequestHeaders())};
  if (params) {
    params.sourceId = getSourceId();
    headers.countryProductId = params.countryProductId;
  }
  return Service.getInstance.post(url, params, {
    isHandlerEnabled: true,
    headers: {...headers},
  });
};

export const getVisitId = async (params = null) => {
  const url = VisitId_Url;
  let headers = {...(getRequestHeaders())};
  if (params) {
    params.sourceId = getSourceId();
  }
  return Service.getInstance.post(url, params, {
    isHandlerEnabled: true,
    headers: {...headers},
  });
};

export const getIsIndianIp = async () => {
  const url = IsIndian_Url;
  let headers = {...(getRequestHeaders())};
  return Service.getInstance.get(url, {
    isHandlerEnabled: true,
    headers: {...headers},
  });
};
export const getDeviceId = async () => {
  const deviceId = StorageUtils.getDataFromStorage(StorageKeys.DEVICE_ID);
  const deviceUuid = StorageUtils.getDataFromStorage(StorageKeys.DEVICE_UUID);
  const authorization = StorageUtils.getDataFromStorage(StorageKeys.AUTHORIZATION);
  if (
    authorization?.expireAt &&
    moment(authorization.expireAt).isBefore(new Date())
  ) {
    StorageUtils.removeDataFromStorage(StorageKeys.AUTHORIZATION);
  }
  if (!deviceId || !deviceUuid || !authorization) {
    let utm_params =
      (StorageUtils.getDataFromStorage(StorageKeys.UTM_PARAMS)) || {};
    return getDeviceUuid({
      countryProductId: 17,
      deviceType: Platform.OS === 'ios' ? 4 : 3,
      utmSource: '',
      utmMedium: '',
      utmTerm: '',
      utmCampaign: '',
      pbSource: '',
      ...utm_params,
    }).then(res => {
      console.log(res, 'RES deviceId');
      StorageUtils.saveDataToStorage(StorageKeys.DEVICE_ID, res.deviceId);
      StorageUtils.saveDataToStorage(StorageKeys.DEVICE_UUID, res.deviceUuid);
      return res.deviceUuid;
    });
  } else {
    console.log(deviceUuid, 'RES deviceId');
    if (deviceUuid) {
      return deviceUuid;
    }
  }
};

export const isIndianIpCall = () => {
  getIsIndianIp()
    .then(res => {
      StorageUtils.saveDataToStorage('isIndianIp', res, 5);
    })
    .catch(err => {
      console.log(err, 'Error isIndianIpCall');
    });
};
export const visitIdCall = async () => {
  const deviceUuid = StorageUtils.getDataFromStorage(StorageKeys.DEVICE_UUID);
  let utm_params =
    (StorageUtils.getDataFromStorage(StorageKeys.UTM_PARAMS)) || {};
  try {
    if (deviceUuid)
      return getVisitId({
        countryProductId: 17,
        deviceType: Platform.OS === 'ios' ? 4 : 3,
        deviceUuid: deviceUuid,
        utmSource: '',
        utmMedium: '',
        utmTerm: '',
        utmCampaign: '',
        pbSource: '',
        ...utm_params,
      })
        .then(visitId => {
          StorageUtils.saveDataToStorage(StorageKeys.VISIT_ID, visitId);
          return visitId;
        })
        .catch(error => {
          console.log(error, 'VISIT error');
        });
  } catch (error) {
    console.log(error, 'VISIT error 1');
  }
};
