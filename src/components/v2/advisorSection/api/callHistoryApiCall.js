import {getRequestHeaders} from '../../../../api/MobileDeviceService';
import Service from '../../../../api/Services';
import {
    Get_Communication_History_URL
} from '../../../../utilities/Url';

export const getCommunicationHistory = async () => {
  const url = Get_Communication_History_URL ;
  let headers = {...(getRequestHeaders())};
  return Service.getInstance.get(url, {
    isHandlerEnabled: true,
    headers,
  });
};