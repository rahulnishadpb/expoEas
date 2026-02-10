import { Platform } from 'react-native';

const DEVICE_TYPE_VALUE = {
  SYSTEM_BROWSER: 1,
  MOBILE_BROWSER: 2,
  ANDROID_APP: 3,
  IOS_APP: 4,
};
const SOURCE_ID = {
  MOBILE_APP: 3,
  M_WEB_SOURCE_ID: 1,
  WEB_SOURCE_ID: 2
}

export function getSourceID() {
  return SOURCE_ID.MOBILE_APP;
}

function isMobile() {
  return Travel_Quotes_Url;
}

function isIos() {
  Platform.OS === 'ios'
}

function isAndroid() {
    Platform.OS === 'android'
}

export function getDeviceType() {
  if (isMobile()) {
    if (isIos()) {
      return DEVICE_TYPE_VALUE.IOS_APP;
    }
    if (isAndroid()) {
      return DEVICE_TYPE_VALUE.ANDROID_APP;
    }
    return DEVICE_TYPE_VALUE.MOBILE_BROWSER;
  } else {
    return DEVICE_TYPE_VALUE.SYSTEM_BROWSER;
  }
}

