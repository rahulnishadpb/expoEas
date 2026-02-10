import Configs from '../../../../api/Configs';
import {getRequestHeaders} from '../../../../api/MobileDeviceService';
import Service from '../../../../api/Services';
import {Verify_Url2, Webengage_Encryption_Url} from '../../../../utilities/Url';

export const verifyOtp = async params => {
  const url = Verify_Url2;
  let headers = {...(getRequestHeaders())};
  return Service.getInstance.post(url, params, {
    isHandlerEnabled: true,
    headers,
  });
};

export const GetEncrptedMobileKey = async params => {
  const url = Webengage_Encryption_Url;
  let headers = {...(getRequestHeaders())};
  return Service.getInstance.post(url, params, {
    isHandlerEnabled: true,
    headers,
  });
}
