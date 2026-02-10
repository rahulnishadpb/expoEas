/**
 * Created by awadhesh on 26/9/18.
 */

import config from '../config/config';
import { FILTER_PAGE_QUOTES_SORT_BY, HEALTH_INDEXED_FILTER_PAGES, TravelCategoryOptions } from '../utils/constants';
// import EncryptDecrypt from "../utils/EncryptDecrypt";
// import OldEncryptDecrypt from "../utils/OldEncryptDecrypt";
import { URL_CONSTANT } from '../utils/urls';
import { isNil, groupBy, uniqBy, debounce } from '../utils/jsUtils';
import StorageUtils from '../../../utilities/StorageUtils';
import StorageKeys from '../../../utilities/keys/StorageKeys';
import Service from '../../../api/Services';
import { getRequestHeaders, getSourceId } from '../../../api/MobileDeviceService';
import Configs from '../../../api/Configs';


function formatString(str, values) {
  var found = [], // an array to collect the strings that are found
    rxp = /{([^}]+)}/g, //str = "a {string} with {curly} braces",
    curMatch;

  while ((curMatch = rxp.exec(str))) {
    found.push(curMatch[1]);
  }
  found.forEach(function (item) {
    str = str.replace("{" + item + "}", values[item]);
  });
  return str;
}

function getUrlParams(url) {
  url = decodeURIComponent(url);
  const params = new URLSearchParams(url);
  let myJson = {};
  for(const [key, value] of params) {
    myJson[key] = value;
  }
  return myJson;
}

function convertFloatStringIntoIntString(floatString) {
  let dotIndex = floatString.indexOf(".");
  if (dotIndex !== -1) {
    return floatString.slice(0, dotIndex);
  }
  return floatString;
}

function numberWithCommas(x) {
  if (x) {
    return x.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  }
  return "";
}

function getCountryList() {
  let url = Configs.BASE_URL + "/user/countries/calling_codes";
  const sourceId = getSourceId();
  const headers = {
    ...(getRequestHeaders()),
  };
  const refUrl = StorageUtils.getDataFromStorage(StorageKeys.PREQUOTE_HREF);
  if (refUrl) {
    headers.refererUrl = refUrl;
  }
  if (sourceId) {
    headers.sourceId = sourceId;
  }
  return Service.getInstance.get(url, { headers });
}

function isValidWhatsapp(data) {
    let url = config.API.BASE_URL + "validate_whatsapp_number";
    const sourceId = getSourceId()
    let headers = {
        sourceId: sourceId,
        refererUrl: StorageUtils.getDataFromStorage(StorageKeys.PREQUOTE_HREF)
    }
    return Service.getInstance.post(url, data, { headers });
}


/**
 * Get user bookings
 */
function getUserBookings(mobileNumber) {
    const sourceId = getSourceId()
    let headers = {
        sourceId: sourceId,
        refererUrl: StorageUtils.getDataFromStorage(StorageKeys.PREQUOTE_HREF)
    }
    return Service.getInstance.get(URL_CONSTANT.GET_USER_BOOKINGS(mobileNumber), { handlerEnabled: true, headers });
}

function createLead(data) {
    const headers = {...(getRequestHeaders())};
    data['sourceId'] = getSourceId();

    return Service.getInstance.post(URL_CONSTANT.CREATE_LEAD, data, { handlerEnabled: true, headers });
}

/**
 * Get user bookings
 */
 function getBusinessInsuranceList() {
  const sourceId = getSourceId()
  let headers = {
      sourceId: sourceId,
      refererUrl: StorageUtils.getDataFromStorage(StorageKeys.PREQUOTE_HREF)
  }
  return Service.getInstance.get(URL_CONSTANT.GET_BUSINESS_INSURANCE, { handlerEnabled: true, headers });
}

function sendVerificationCode(request) {
  const sourceId = getSourceId()

  let headers = {
    sourceId: sourceId,
    refererUrl: StorageUtils.getDataFromStorage(StorageKeys.PREQUOTE_HREF)
  }
  return Service.getInstance.post(URL_CONSTANT.SEND_VERIFICATION_CODE, request, { headers });
}

function getCachedDataFromAPI(countryProductId, enquiryId, leadId) {
  const sourceId = getSourceId();
  let headers = {
      sourceId: sourceId,
      refererUrl: StorageUtils.getDataFromStorage(StorageKeys.PREQUOTE_HREF)
  }
  let params = {};
  if (enquiryId) {
    params.enquiryId = enquiryId;
  }
  if (leadId) {
    params.leadId = leadId;
  }
  // if (params?.enquiryId) {
  //   return Service.getInstance.get(URL_CONSTANT.GET_CACHED_DATA(countryProductId, enquiryId), { handlerEnabled: true, headers });
  // }
  return Service.getInstance.post(URL_CONSTANT.GET_CACHED_DATA_LEAD_OR_ENQUIRYID(countryProductId), params, { handlerEnabled: true, headers });
}

function getCachedDataWithCustRefNo(countryProductId) {
  const sourceId = getSourceId();
  const { customerReference } = getADCBParams();
  const reqBody = { customerReference };
  let headers = {
    sourceId: sourceId,
    refererUrl: StorageUtils.getDataFromStorage(StorageKeys.PREQUOTE_HREF)
  }
  return Service.getInstance.post(URL_CONSTANT.GET_CACHED_DATA_CUST_REF(countryProductId), reqBody, { handlerEnabled: true, headers });
}

  /**
 * login to user account
 */



/**
 * Get Offers Data by Url
 */
 const getOffersData = (url) => {
  return Service.getInstance.get(url);
}
/**
 * Fetch filter page options
 */


const getAllOffers = (url, countryProductId) => {
 let headers = {
    countryProductId: countryProductId,
    refererUrl: StorageUtils.getDataFromStorage(StorageKeys.PREQUOTE_HREF)
  }
  return Service.getInstance.get(url, { headers: { ...headers } });
}

const getOtpForMobileToWeb  = (href, isMobile) => {
  if(isMobile != false){
    isMobile = true;
  }
  const body = getDeviceInfo(href, isMobile);
  return Service.getInstance.post(URL_CONSTANT.GET_OTP, body);
}

const verifyOtpForMobileToWeb = (otp) => {
  const body = {
    otp: otp
  }
  return Service.getInstance.post(URL_CONSTANT.VERIFY_OTP_SYNC_DEVICES, body);
}

const getEnquiryId = () => {
  const params = new URLSearchParams(window.location.search)
  let enquiryId = params.get('enquiryId');
  if (enquiryId?.includes('?')) {
    enquiryId = enquiryId.split('?')?.[0];
  }
  if (/^\d+$/.test(enquiryId)) return null;
  return enquiryId;
}

const getLeadId = () => {
  const params = new URLSearchParams(window.location.search)
  let leadId = params.get('leadId');
  if (leadId?.includes('?')) {
    leadId = leadId.split('?')?.[0];
  }
  if (/^\d+$/.test(leadId)) return null;
  return leadId;
}


/**
 * usecase : extract enqiry id from url queryparams or formData
 * @param {Object} formData
 * @returns {string | undefined}
 */
const getCacheId = (formData = {}) => {

  let cachedEnquiryId;
  let cachedLeadId;
  if (formData && Object.keys(formData).length > 0 && ((formData.email?.includes('*')) || (formData.altMobileNumber?.toString()?.includes('*')) || (formData.mobileNumber?.toString()?.includes('*')))) {
    let enquiryId = getEnquiryId();
    let leadId = getLeadId();

    if (enquiryId) {
      cachedEnquiryId = enquiryId;
    } else if (leadId) {
      cachedLeadId = leadId;
    }
    else if (formData.enquiryId) {
      cachedEnquiryId = formData.enquiryId;
    }
  }
  return  {
    cachedEnquiryId: cachedEnquiryId,
    cachedLeadId: cachedLeadId,
  };
}

const getTicketDetails = (ticketId, escalateLevel) => {
  const body = {
    ticketId: ticketId,
    escLevel: escalateLevel
  }
  return Service.getInstance.post(URL_CONSTANT.TICKET_DETAILS, body);
}

const escalateTicket = (ticketId, escLevel, comment) => {
  const body = { ticketId: ticketId, escLevel: escLevel, comment: comment }
  return Service.getInstance.post(URL_CONSTANT.ESCALATE_TICKET, body);
}

const getTpas = () => {
  return Service.getInstance.get(URL_CONSTANT.GET_TPAS);
}

function getFilterPageMeta(url) {
  // default cover
  let cover = '150 Thousands';

  // test if url has cover slug
  const match = url.match(/(\d+.*\d*)-(\w+)-aed-sum-insured+/);

  if (match) {
    // if slug is found, update cover amount
    const [, amountNumber, amountText] = match;
    cover = amountNumber + ' ' + amountText.replace(amountText[0], amountText[0].toUpperCase());
  }

  return {
    title: `AED ${cover} Health Insurance Plans in UAE - Buy Now!`,
    description: `${cover} AED Health Insurance: Compare, buy or renew medical insurance plans for ${cover} AED cover at PolicyBazaar.ae`,
    hasMetaNoIndex: !HEALTH_INDEXED_FILTER_PAGES.includes(url.endsWith('/') ? url : url + '/')
  };
}

function isOnClient() {
  return typeof window === 'object';
}

/**
 * Get parsed value of key from session storage cache
 * @param {string} key
 * @returns {any|null} - Returns null if key is not found else returns the value
 */
function getKeyFromCache(key) {
  if (isOnClient()) {
    const cache = StorageUtils.getDataFromStorage('cache');
    if (cache) {
      const parsedCache = typeof cache === 'string' ? JSON.parse(cache) : cache;
      return parsedCache[key];
    }
  }
  return null;
}

/**
 * Create quote stacks
 * @param {Array} quotes
 * @returns {Dictionary<{}[]>}
 */
function createQuoteStacks( quotes ) {
  // remove co-payment variants
  const uniqueQuotes = uniqBy(quotes, ( quote ) => `${quote.providerId}-${quote.planId}`);
  // group quotes by provider id
  return groupBy(uniqueQuotes, 'providerId');
}

function calculateRangeWidthFill(min = 0, max = 100, value = 0) {
  const fill = ((value - min) * 100) / (max - min);
  return { width: ((fill >= 0 && fill <= 100) ? fill + '%' : (fill > 100) ? '100%' : '0%') }
}

/**
 * check whether object is empty or not
 * @param {object} value
 * @returns {null | undefined | true | false}
 */
function isObjectEmpty(value) {
  return (
     value &&
     Object.keys(value).length === 0 &&
     value.constructor === Object
  );
}

const flatContent = (content = []) => {
	let productsList = content.flatMap((item) => item.contentType === 'dropdown' ? item.content : []);

    productsList = productsList.reduce((accum, currVal) => {
        accum.push(currVal);
        const indicesToRemove = [];

        currVal.content.forEach((item, idx) => {
            if(item.contentType === "heading") {
                accum.push(item);
                indicesToRemove.push(idx);
            }
        });

        // Remove headings from currVal.content in reverse order to avoid index issues
        indicesToRemove.sort((a, b) => b - a).forEach(idx => {
            currVal.content.splice(idx, 1);
        });

        return accum;
    }, []);
	return productsList;
}

module.exports = {
    formatString,
    getUrlParams,
    convertFloatStringIntoIntString,
    numberWithCommas,
    getCountryList,
    isValidWhatsapp,
    getUserBookings,
    createLead,
    getBusinessInsuranceList,
    sendVerificationCode,
    getCachedDataFromAPI,
    getOffersData,
    getAllOffers,
    getOtpForMobileToWeb,
    verifyOtpForMobileToWeb,
    getEnquiryId,
    getTicketDetails,
    escalateTicket,
    getTpas,
    getFilterPageMeta,
    isOnClient,
    getKeyFromCache,
    createQuoteStacks,
    getCacheId,
    calculateRangeWidthFill,
    isObjectEmpty,
    getCachedDataWithCustRefNo,
    getLeadId,
    flatContent
};


