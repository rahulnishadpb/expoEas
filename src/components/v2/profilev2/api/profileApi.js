import Service from '../../../../api/Services';
import {getRequestHeaders} from '../../../../api/MobileDeviceService';
import {Login_Url, Verify_Url } from '../../../../utilities/Url';
import Configs from '../../../../api/Configs';

// Send OTP for profile (uses /account/auth/sendOtp)
export const sendProfileOtp = async (params = null) => {
  const url = Login_Url;
  let headers = {
    ...(getRequestHeaders()),
    refererUrl: `${Configs.MYACCOUNT_URL}/profile`,
    referer: Configs.MYACCOUNT_URL,
  };
  return Service.getInstance.post(url, params, {
    isHandlerEnabled: true,
    headers,
  });
};

// Verify OTP for profile (uses /account/auth/verifyOtp)
export const verifyProfileOtp = async (params = null) => {
  const url = Verify_Url;
  let headers = {
    ...(getRequestHeaders()),
    refererUrl: `${Configs.MYACCOUNT_URL}/profile`,
    referer: Configs.MYACCOUNT_URL,
  };
  return Service.getInstance.post(url, params, {
    isHandlerEnabled: true,
    headers,
  });
};

