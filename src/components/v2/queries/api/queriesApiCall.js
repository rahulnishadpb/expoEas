import {getRequestHeaders} from '../../../../api/MobileDeviceService';
import Service from '../../../../api/Services';
import {Products_Url, Queries_Url} from '../../../../utilities/Url';

export const getQueries = async () => {
  const url = Queries_Url;
  let headers = {...(getRequestHeaders())};
  return Service.getInstance.get(url, {
    isHandlerEnabled: true,
    headers,
  });
};
export const getProducts = async () => {
  const url = Products_Url;
  let headers = {...(getRequestHeaders())};
  return Service.getInstance.get(url, {
    isHandlerEnabled: true,
    headers,
  });
};
