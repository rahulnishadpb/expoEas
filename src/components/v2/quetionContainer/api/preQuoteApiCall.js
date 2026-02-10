import Configs from '../../../../api/Configs';
import { getRequestHeaders } from '../../../../api/MobileDeviceService';
import Service from '../../../../api/Services';

/**
 * Fetch form JSON from API
 * @param {string} url - API endpoint URL
 * @param {string} refUrl - Referrer URL
 * @returns {Promise} API response
 */
export const getFormJson = async (url, refUrl = null) => {
  try {
    let headers = { ...getRequestHeaders() };
    
    if (refUrl && headers) {
      headers.refererUrl = refUrl;
    }

    const response = await Service.getInstance.get(url, {
      isHandlerEnabled: true,
      headers: { ...headers },
    });

    return response;
  } catch (error) {
    console.error('Error fetching form JSON:', error);
    throw error;
  }
};

/**
 * Fetch next step JSON
 * @param {Object} config - Configuration object
 * @param {string} config.url - API endpoint URL
 * @param {string} config.refUrl - Referrer URL
 * @param {number} config.countryProductId - Product ID
 * @param {string} config.enquiryId - Enquiry ID
 * @returns {Promise} API response
 */
export const getNextStepJson = async ({ url, refUrl = null, countryProductId, enquiryId }) => {
  try {
    let headers = { ...getRequestHeaders() };
    
    if (refUrl && headers) {
      headers.refererUrl = refUrl;
    }

    const response = await Service.getInstance.get(url, {
      isHandlerEnabled: true,
      headers: { 
        ...headers,
        countryProductId,
        enquiryId
      },
    });

    return response;
  } catch (error) {
    console.error('Error fetching next step JSON:', error);
    throw error;
  }
};

/**
 * Default form JSON URL builder
 * @param {number} countryProductId - Product ID
 * @param {number} step - Step number
 * @returns {string} API URL
 */
export const getFormJsonUrl = (countryProductId = 16, step = 1) => {
  return `${Configs.BASE_URL}/user/v2/form?countryProductId=${countryProductId}&step=${step}`;
};


