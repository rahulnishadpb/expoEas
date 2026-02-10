import { getSourceID } from '../lib/deviceUtils';
import { config } from '../config';
import Service from '../../../../../api/Services';
import { getRequestHeaders } from '../../../../../api/MobileDeviceService';
import StorageUtils from '../../../../../utilities/StorageUtils';
import StorageKeys from '../../../../../utilities/keys/StorageKeys';

const { _url, endpoints } = config.api;

/**
 * Get all leads API.
 */
export async function callOneLead( enquiryId ) {
  const api = _url + endpoints.oneLead + `/${enquiryId}`;
  const sourceId = getSourceID();
    let headers = {
      ...(getRequestHeaders()),
    };
    const refUrl = StorageUtils.getDataFromStorage(StorageKeys.URL_PROPOSAL);
    if (refUrl) {
      headers.refererUrl = refUrl;
    }
    if(sourceId){
      headers.sourceId = sourceId;
    }
  return Service.getInstance.get(api, {headers: headers});
}


