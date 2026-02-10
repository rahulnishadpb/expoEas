import {getRequestHeaders} from '../../../../api/MobileDeviceService';
import Service from '../../../../api/Services';
import {MyAccount_Recent_Search_Url} from '../../../../utilities/Url';

export const getRecentSearchList = async () => {
  const url = MyAccount_Recent_Search_Url;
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

