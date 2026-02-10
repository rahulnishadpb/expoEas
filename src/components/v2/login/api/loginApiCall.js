import {
  Get_MyAccount_Token_From_ShortToken,
  Login_Url2,
} from '../../../../utilities/Url';

import Service from '../../../../api/Services';
import {getRequestHeaders} from '../../../../api/MobileDeviceService';

export const setOtpRequest = async (params = null) => {
  const url = Login_Url2;
  let headers = {...(getRequestHeaders())};
  return Service.getInstance.post(url, params, {
    isHandlerEnabled: true,
    headers,
  });
};
export const getMyAccountTokenFromShortToken = async (params = null) => {
  const url = Get_MyAccount_Token_From_ShortToken;
  let headers = {...(getRequestHeaders())};
  return Service.getInstance.post(url, params, {
    isHandlerEnabled: true,
    headers,
  });
};
