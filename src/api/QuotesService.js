import Service from './Services';
import {getHeaders} from './Configs';
import Store from '../../store';

/**
 * Quotes API.
 * @param utmParams
 */
export function getQuotesAPI(url, enquiryData = {}) {
  const deviceData = Store.getState().DeviceReducer;
  const headers = {
    ...getHeaders(),
    deviceUuid: deviceData.deviceUuid,
    countryProductId: enquiryData.countryProductId,
    refererurl: enquiryData.refererUrl || '',
  };
  if (headers.countryProductId == 12) {
    if (window.ReactNative.Platform.OS === 'ios') {
      headers.devicetype = 4;
    } else {
      headers.devicetype = 3;
    }
  }
  if (enquiryData.refererUrl) {
    headers.refererUrl = enquiryData.refererUrl;
  }

  const body = {
    enquiryId:
      enquiryData.enquiryIds && enquiryData.enquiryIds.length
        ? enquiryData.enquiryIds[0]
        : -1,
  };
  if (enquiryData.paymentFrequency) {
    body.paymentFrequency = enquiryData.paymentFrequency;
  }
  if (enquiryData.payTerm) {
    body.payTerm = enquiryData.payTerm || null;
  }
  return Service.getInstance.post(url, body, { headers });
}
