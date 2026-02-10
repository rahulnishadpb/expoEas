import {getRequestHeaders} from '../../../../api/MobileDeviceService';
import Service from '../../../../api/Services';
import {
  Short_List_Plan_Url,
  Add_Remove_Short_List,
} from '../../../../utilities/Url';

export const getShortListedPlans = async (params = null, refUrl) => {
  let url = Short_List_Plan_Url;
  let headers = {
    ...(getRequestHeaders()),
  };

  if (refUrl && headers) {
    headers.refererUrl = refUrl;
  }
  try {
    return Service.getInstance.post(url, params, {
      isHandlerEnabled: true,
      headers: {...headers, Responseformat: 'FLAT'},
    });
  } catch (error) {
    console.log(error, 'qheaders error');
  }
};

export const addRemoveShortList = async (params = null, refUrl) => {
  let url = Add_Remove_Short_List;
  let headers = {
    ...(getRequestHeaders()),
  };

  if (refUrl && headers) {
    headers.refererUrl = refUrl;
  }
  try {
    return Service.getInstance.post(url, params, {
      isHandlerEnabled: true,
      headers: {...headers, Responseformat: 'FLAT'},
    });
  } catch (error) {
    console.log(error, 'qheaders error');
  }
};
