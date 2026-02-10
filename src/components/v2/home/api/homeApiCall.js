import {
  Get_CampaignDetails_Url,
  Get_EnquiryDetailsByEvent_Url,
  Home_Page_Json_Url,
  MyAccount_Recent_Search_Url,
  My_Account_Profile_Url,
} from '../../../../utilities/Url';

import Service from '../../../../api/Services';
import {getRequestHeaders} from '../../../../api/MobileDeviceService';

export const getRecentSearch = async () => {
  const url = MyAccount_Recent_Search_Url;
  let headers = {...(getRequestHeaders())};
  return Service.getInstance.get(url, {
    isHandlerEnabled: true,
    headers,
  });
};

export const getHomePageJson = async () => {
  const url = Home_Page_Json_Url;
  let headers = {...(getRequestHeaders())};  
  headers = {...headers, type: 'V3'};
  return Service.getInstance.get(url, {
    isHandlerEnabled: true,
    headers,
  });
};

export const getEnquiryDetailsByEvent = async params => {
  const url = Get_EnquiryDetailsByEvent_Url;
  let headers = {...(getRequestHeaders())};
  return Service.getInstance.post(url, params, {
    isHandlerEnabled: true,
    headers,
  });
};

export const getUserProfileData = async (
  additional_data_required_header = false,
) => {
  const url = My_Account_Profile_Url;
  let headers = {
    ...(getRequestHeaders()),
    ...(additional_data_required_header && {
      'additional-data-required': additional_data_required_header,
    }),
  };
  return Service.getInstance.get(url, {
    isHandlerEnabled: true,
    headers,
  });
};

export const getCampaignList = async (includeUserStats = true) => {
  let url = Get_CampaignDetails_Url;
  if(includeUserStats) {
    url = Get_CampaignDetails_Url + '?includeUserStats=true';
  } else{
    url = Get_CampaignDetails_Url + '?includeUserStats=false';
  }
  let headers = {...(getRequestHeaders())};

  return Service.getInstance.get(url, {
    isHandlerEnabled: true,
    headers,
  });
};