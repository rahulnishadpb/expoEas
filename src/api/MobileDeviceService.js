import {Platform} from 'react-native';
import Configs from './Configs';
import StorageKeys from '../utilities/keys/StorageKeys';
import StorageUtils from '../utilities/StorageUtils';

const SOURCE_ID = 3; //mobile app
const DEVICE_TYPE_VALUE = {
  ANDROID_APP: 3,
  IOS_APP: 4,
};

export function getSourceId() {
  return SOURCE_ID;
}

export function getDeviceType() {
  return Platform.OS == 'ios' ? DEVICE_TYPE_VALUE.IOS_APP : DEVICE_TYPE_VALUE.ANDROID_APP
}

export function getRequestHeaders() {
  let countryProductId = 17;
  let deviceUuid = null;
  try {
    let countryProductIdCache = StorageUtils.getDataFromStorage(StorageKeys.COUNTRYPRODUCT_ID);
    deviceUuid = StorageUtils.getDataFromStorage(StorageKeys.DEVICE_UUID);
    countryProductId = countryProductIdCache || countryProductId;
    let refererUrl = `${Configs.DOMAIN_URL}`;
    const sourceId = getSourceId();

    return {
      'Content-Type': 'application/json',
      sourceId,
      countryProductId,
      refererUrl,
      ...(deviceUuid && {deviceUuid: deviceUuid}),
      deviceType: Platform.OS === 'ios' ? 4 : 3,
    };
  } catch (error) {
    console.log(error, 'Header Error');
  }
}

export const buildMyAccountUrl = (path = '') => {
  let url = `${Configs.MYACCOUNT_URL}`;
  if (path) {
    url = `${Configs.BASE_URL}` + path;
  }
  return url;
};
export const buildUrl = path => {
  let url = `${Configs.BASE_URL}` + path;
  return url;
};
function isPromise(p) {
  if (typeof p === 'object' && typeof p.then === 'function') {
    return true;
  }

  return false;
}
// function passed in params as array element should be return promise
export const multipleApiCall = async (apis = []) => {
  const result = apis.map(async (api, i) => {
    let apiCalled = await api();
    if (!isPromise(apiCalled)) {
      return new Error(`Function at postion ${i} is not returning Promise`);
    }
    try {
      let data = apiCalled;
      if (!data) {
        return new Error('Promise Rejected');
      }
      return data;
    } catch (error) {
      return new Error(`Error :`, e);
    }
  });
  return result;
};
