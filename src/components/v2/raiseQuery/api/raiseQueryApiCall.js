import Configs from '../../../../api/Configs';
import {getRequestHeaders} from '../../../../api/MobileDeviceService';
import Service from '../../../../api/Services';
import {
  MyAccount_Recent_Search_Url,
  My_Policies_Url,
  Raise_A_Query_Url,
} from '../../../../utilities/Url';

export const getRecentSearch = async () => {
  const url = MyAccount_Recent_Search_Url;
  let headers = {...(getRequestHeaders())};
  return Service.getInstance.get(url, {
    isHandlerEnabled: true,
    headers,
  });
};
export const getMyPoliciesList = async () => {
  const url = My_Policies_Url;
  let headers = {...(getRequestHeaders())};
  return Service.getInstance.get(url, {
    isHandlerEnabled: true,
    headers,
  });
};

// Wrapper function for useGenericData (similar to getPaymentHistoryDetails)
export const getRaiseQueryPolicies = async (actionParams = null) => {
  const url = My_Policies_Url;
  let headers = {...(getRequestHeaders())};

  // Handle actionParams structure: { params: {...}, refererUrl: '...' }
  const params = actionParams?.params || null;
  const refUrl = actionParams?.refererUrl;

  if (refUrl && headers) {
    headers.refererUrl = refUrl;
  }

  try {
    return Service.getInstance.get(url, {
      isHandlerEnabled: true,
      headers: {...headers},
    });
  } catch (error) {
    console.log(error, 'getRaiseQueryPolicies error');
    throw error;
  }
};

// Wrapper function for useGenericData (similar to getPaymentHistoryDetails)
export const submitRaiseQuery = async (actionParams = null) => {
  const url = Raise_A_Query_Url;
  let headers = {...(getRequestHeaders())};

  const refUrl = actionParams?.refererUrl || Configs.MYACCOUNT_URL;

  if (refUrl && headers) {
    headers.refererUrl = refUrl;
  }

  return Service.getInstance.post(url, {
    leadId: actionParams?.leadId,
    issueId: actionParams?.issueId,
    productId: actionParams?.productId,
    subject: actionParams?.subject,
  }, {isHandlerEnabled: true, headers: {...headers}});
};
