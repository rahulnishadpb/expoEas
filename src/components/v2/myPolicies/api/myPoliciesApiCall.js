import {getRequestHeaders} from '../../../../api/MobileDeviceService';
import Service from '../../../../api/Services';
import {My_Policies_Url} from '../../../../utilities/Url';

export const getMyPoliciesList = async () => {
  const url = My_Policies_Url;
  let headers = {...(getRequestHeaders())};

  try {
    const response = await Service.getInstance.get(url, {
      isHandlerEnabled: true,
      headers,
    });

    return response;
  } catch (error) {
    throw error;
  }
};
