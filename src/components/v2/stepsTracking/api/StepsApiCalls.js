import Configs from '../../../../api/Configs';
import {getRequestHeaders} from '../../../../api/MobileDeviceService';
import Service from '../../../../api/Services';
import StorageKeys from '../../../../utilities/keys/StorageKeys';
import StorageUtils from '../../../../utilities/StorageUtils';
import {Get_CampaignDetails_Url, Register_steps_campaign, Sync_steps_campaign} from '../../../../utilities/Url';

export const registerToCampaign = async (slug, params) => {
  const url = Register_steps_campaign + `/${slug}` + '/register';
  let headers = {...(getRequestHeaders())};
  return Service.getInstance.post(url, params, {
    isHandlerEnabled: true,
    headers: {...headers},
  });
};

export const getCampaignDetails = async (slug) => {
  let url = Get_CampaignDetails_Url;
  if(slug) {
    url = Get_CampaignDetails_Url + `?slug=${slug}&includeUserStats=true`;
  }
  let headers = {...(getRequestHeaders())};
  return Service.getInstance.get(url, {
    isHandlerEnabled: true,
    headers,
  });
};

export const syncStepsToCampaign = async (slug, stepsdata) => {
  const url = `${Configs.BASE_URL}/report/campaigns/${slug}/sync-steps`;
  const headers = { ...getRequestHeaders() };
  try {
    const response = await Service.getInstance.post(url, stepsdata, {
      isHandlerEnabled: true,
      headers,
    });
    return response;
  } catch (error) {
    console.error('[ERROR] syncStepsToCampaign error:', error?.message || error);
    return null;
  }
}

export const getLeaderboard = async (campaignId) => {
  const url = `${Configs.BASE_URL}/report/campaigns/${campaignId}/leaderboard`;
  let headers = {...(getRequestHeaders())};
  headers.userId = StorageUtils.getDataFromStorage(StorageKeys.USER_ID);
  try {
    const response = await Service.getInstance.get(url, {
      isHandlerEnabled: true,
      headers,
    });
    return response;
  } catch (error) {
    console.error('[ERROR] getLeaderboard error:', error);
    throw error;
  }
};

export const getWinner = async (campaignId) => {
  const url = `${Configs.BASE_URL}/report/campaigns/${campaignId}/winners`;
  let headers = {...(getRequestHeaders())};
  headers.userId = StorageUtils.getDataFromStorage(StorageKeys.USER_ID);
  try {
    const response = await Service.getInstance.get(url, {
      isHandlerEnabled: true,
      headers,
    });
    return response;
  } catch (error) {
    console.error('[ERROR] getLeaderboard error:', error);
    throw error;
  }
};
