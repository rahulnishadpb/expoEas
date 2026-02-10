import {getRequestHeaders} from '../../../../api/MobileDeviceService';
import Service from '../../../../api/Services';
import {Get_Claims_Policies} from '../../../../utilities/Url';

export const getAllClaims = async refUrl => {
  let url = Get_Claims_Policies;
  let headers = {...(getRequestHeaders())};
  if (refUrl && headers) {
    headers.refererUrl = refUrl;
  }
  return Service.getInstance.get(url, {handlerEnabled: true, headers});
};
