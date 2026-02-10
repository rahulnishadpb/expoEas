import {getRequestHeaders} from '../../../../api/MobileDeviceService';
import Service from '../../../../api/Services';
import {Enquiry_Url} from '../../../../utilities/Url';

export const subTpaEnquiry = async (enquiryId, params = null, refUrl) => {
  let url = Enquiry_Url + '/' + enquiryId;
  let headers = {
    ...(getRequestHeaders()),
    enquiryId,
  };

  if (refUrl && headers) {
    headers.refererUrl = refUrl;
  }
  try {
    return Service.getInstance.put(url, params, {
      isHandlerEnabled: true,
      headers: {...headers, Responseformat: 'FLAT'},
    });
  } catch (error) {
    console.log(error, 'qheaders error');
  }
};
