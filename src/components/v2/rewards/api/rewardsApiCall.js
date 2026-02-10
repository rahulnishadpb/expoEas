import {getRequestHeaders} from '../../../../api/MobileDeviceService';
import Service from '../../../../api/Services';
import {Customer_Vouchers_Url} from '../../../../utilities/Url';

export const getAllVoucher = async refUrl => {
  let url = Customer_Vouchers_Url;
  let headers = {...(getRequestHeaders())};
  if (refUrl && headers) {
    headers.refererUrl = refUrl;
  }
  return Service.getInstance.get(url, {handlerEnabled: true, headers});
};
