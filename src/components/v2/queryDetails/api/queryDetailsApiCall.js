import {getRequestHeaders} from '../../../../api/MobileDeviceService';
import Service from '../../../../api/Services';
import {Queries_Url} from '../../../../utilities/Url';

export const getQueryDetails = async ({refObjectId, ticketDetailsId}) => {
  const url = Queries_Url + '/' + refObjectId + '/' + ticketDetailsId;
  console.log(refObjectId, '@refObjectId', url, ticketDetailsId);
  let headers = {...(getRequestHeaders())};
  return Service.getInstance.get(url, {
    isHandlerEnabled: true,
    headers,
  });
};
