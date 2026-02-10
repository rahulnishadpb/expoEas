import { addDays, addMonths, addYears, isAfter, isWithinInterval, parse, startOfDay } from 'date-fns';
import { isNil } from 'lodash';
import { Linking } from 'react-native';
import { COUNTRY_PRODUCT_IDS, JourneyPrefixConstant, URLProductMapping } from './constant';
import { RANGE_DATE_TYPE } from './validationConstant';
import StorageUtils from '../../../../../utilities/StorageUtils';
import StorageKeys from '../../../../../utilities/keys/StorageKeys';

export function validateUrl(url) {
  let res = {
    isValid: false,
    countryProductId: null,
    enquiryId: null,
    journeyEnquiryId: null,
  };
  let enquiryId = null;

  let urlParts = url.split('proposal/');
  if (urlParts.length === 2) {
    enquiryId = urlParts[1];
    url = urlParts[0];
  }
  if (isNumeric(enquiryId)) {
    return {
      isValid: false,
      countryProductId: null,
      enquiryId: enquiryId,
      journeyEnquiryId: null,
    }
  }

  try {
    urlParts = url.split('/');
    // expecting url length equal to 5;
    if (urlParts.length !== 4) {
      if (urlParts[1] && urlParts[1].includes('motor-warranty')) {
      } else {
        res.isValid = false;
        // return res;
      }
    }
    // check if journey is valid...........
    let journeyPrefix = urlParts[1] + '/' + urlParts[2];
    if (urlParts[1] && urlParts[1].includes('motor-warranty')) {
      journeyPrefix = urlParts[1];
    }
    if (!isNil(URLProductMapping[journeyPrefix])) {
      res.countryProductId = URLProductMapping[journeyPrefix];
      res.journey = JourneyPrefixConstant[journeyPrefix];
    } else {
      res.isValid = false;
      return res;
    }
    //check if enquiry is valid..........
    if (urlParts[1] && urlParts[1].includes('motor-warranty') && enquiryId) {
      res.isValid = true;
      res.enquiryId = enquiryId;
      res.journeyEnquiryId = enquiryId;
    } else if (enquiryId) {
      res.isValid = true;
      res.enquiryId = enquiryId;
      res.journeyEnquiryId = enquiryId;
    }
    return res;
  } catch (err) {
    return res;
  }
}

function isNumeric(value) {
  return /^\d+$/.test(value);
}

/**
 * Check if special character
 * @param {*} string
 */
export function containSpecialCharacter(string) {
  const format = /[ `!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?~]/;
  return format.test(string);
}

export function isValueExists(value) {
  if (typeof value === 'string') {
    // Check if the string is not empty
    return value.trim().length > 0;
  } else if (Array.isArray(value)) {
    // Check if the array is not empty
    return value.length > 0;
  } else if (typeof value === 'object' && value !== null) {
    // Check if the object is not null and has at least one property
    return (value?.id !== null && value?.value !== null) && Object.keys(value).length > 0;
    // return !isNil(value?.id) || !isNil(value?.value) || Object.keys(value).length > 0;
  } else if (typeof value === 'number') {
    // Check if the number is not NaN
    return !isNaN(value);
  } else if (typeof value === 'boolean') {
    return value;
  }
  return false;
}

  export function truncateString (str, maxLength = 38) {
    if (!str) {return '';}
    return str.length > maxLength ? str.slice(0, maxLength) + '...' : str;
  };


/**
 * finding the first element in the array that satisfies the condition
 * @param enquiryData
 * @param productID
 */
export function findEnquiryByType(enquiryData, productID) {
  return enquiryData
    .find(({ enquiryType, }) => {
      return enquiryType === 'PARENT_ENQUIRY'
        || enquiryType === null
        || (enquiryType === 'REFERRAL_ENQUIRY'
          && (productID === COUNTRY_PRODUCT_IDS.PRODUCT_ID_7
            || productID === COUNTRY_PRODUCT_IDS.PRODUCT_ID_8)
        );
    });
}

/**
 * @param enquiries
 * @return {boolean}
 */
export function isLeadPosp(enquiries) {
  let { utmSource = null } = enquiries ?? {};
  return utmSource === "OfflineAffiliate"
}

/**
 * add background style when popup is open
 * @param status
 */
export function scrollingStatus(status) {
  // let body = document.body;
  // if (status) {
  //   body.style.overflow = 'hidden';
  // } else {
  //   body.style.removeProperty('overflow');
  // }
}

/**
 * open url in new tab or same tab
 * @param url
 * @param nextTab
 */
export async function openUrl(url, nextTab = false) {
  try {
    const supported = await Linking.canOpenURL(url);
    if (supported) {
      await Linking.openURL(url);
    } else {
      console.error(`Don't know how to open this URL: ${url}`);
    }
  } catch (error) {
    console.error('Error opening URL:', error);
  }
}

export function getSelectedPlans(payload) {
  let _selectedPlan = [];
  if (!payload) {
    return _selectedPlan;
  }
  if (Array.isArray(payload)) {
    for (let planData of payload) {
      if (planData?.plans.length) {
        for (let plan of planData.plans) {
          if (plan.quotes) {
            _selectedPlan.push(...plan.quotes);
          }
        }
      }
    }
  } else {
    _selectedPlan.push(payload);
  }
}

/**
 * @param {Array} data
 * currently only used for policyStart date.
 * if the date is within 2 months from now, then the maxDate is the latest date in the data.
 * if the date is not within 2 months from now, then the maxDate is 2 months from now.
 */
const getLatestDate = (data) => {
  let latestDate = null;

  const today = new Date();
  let twoMonthsFromNow = addMonths(today, 2); // Initialize maxDate to two months from now
  let maxDate = twoMonthsFromNow; // Initialize maxDate to two months from now

  data?.forEach(item => {
    const dateStr = Object.values(item)[0];
    if (dateStr) { // Ensure the date string is not null or undefined
      const dateObj = parse(dateStr, 'dd/MM/yyyy', new Date());

      if (!latestDate || isAfter(dateObj, latestDate)) {
        latestDate = dateObj;
      }

      if (latestDate) {
        if (isWithinInterval(latestDate, { start: today, end: twoMonthsFromNow })) {
          maxDate = latestDate;
        } else {
          maxDate = twoMonthsFromNow;
        }
      }
    }
  });
  return maxDate;
};

/**
 * @desc get a moment time object
 * @param validation
 * @param type
 * @param {Array} dependsOnFields
 */
export function evaluateMinMaxDate(validation, type, dependsOnFields = null) {
  let dateType = null
  let addedDate = null
  if (type === 'min') {
    dateType = validation.minDateType
    addedDate = validation.minDate
  } else {
    dateType = validation.maxDateType
    addedDate = validation.maxDate
  }
  if (addedDate === null) return null;

  switch (dateType) {
    case RANGE_DATE_TYPE.DAYS:
      return addDays(startOfDay(new Date()), addedDate);
    case RANGE_DATE_TYPE.YEARS:
      return addYears(startOfDay(new Date()), addedDate);
    case RANGE_DATE_TYPE.MONTHS:
      return addMonths(startOfDay(new Date()), addedDate);
    case RANGE_DATE_TYPE.MACRO:
      if (addedDate === "${CURRENT_DATE}")
        return startOfDay(new Date());
      else if (addedDate === '${DL_OR_EMIRATES_EXPIRY_DATE}')
        return getLatestDate(dependsOnFields);
      break;
    case RANGE_DATE_TYPE.DATE:
      return parse(addedDate, 'dd/MM/yyyy', new Date());
    default:
      return null;

  }
}

export function compareFieldsVal(newVal, oldVal) {
  if (isObject(newVal) && isObject(oldVal) && (!Array.isArray(newVal) && !Array.isArray(oldVal))) {
    if (newVal?.id !== oldVal?.id) {
      return true;
    }
  }
  if (typeof newVal === typeof oldVal && (!isObject(newVal) && !isObject(oldVal)) && (!Array.isArray(newVal) && !Array.isArray(oldVal))) {
    if (newVal !== oldVal) {
      return true;
    }
  }
  if (Array.isArray(newVal) && Array.isArray(oldVal)) {
    for (let i = 0; i < newVal.length; i++) {
      if (newVal?.[i]?.url !== oldVal?.[i]?.url) {
        return true;
      }
    }
  }
}

export function isObject(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value);

}


/**
 * Split name
 * @param {*} string
 */
export function splitName(string) {
  let name = {};
  if (string) {
    let fullName = string.split(' ');
    if (fullName && fullName.length) {
      name.firstName = fullName[0];
      if (fullName.length >= 2) {
        name.lastName = fullName[fullName.length - 1];
      }
      if (fullName.length >= 3) {
        name.middleName = fullName.slice(1, fullName.length - 1).join(" ");
      }
    }
  }
  return name;
}

function getCookie(cookieName) {
  const name = cookieName + "=";
  const cDecoded = decodeURIComponent(document.cookie);
  const cArr = cDecoded.split('; ');
  let res = null;
  cArr.forEach(val => {
    if (val.indexOf(name) === 0) res = val.substring(name.length);
  })
  return res;
}

export function getUserType(isInternalIp, userName) {
  const bmsv2Token = getCookie("bmsv2Token");
  const employeeCode = bmsv2Token ? bmsv2Token.substring(0, bmsv2Token.indexOf(':')) : null;
  const agentId = getCookie("AgentId");
  const agentParams = StorageUtils.getDataFromStorage(StorageKeys.URL_PROPOSAL);
  const agentIdExist = agentParams.includes('AgentId');
  let res = 'By Agent';
  if (employeeCode || agentId) {
    return employeeCode ? res + `/${employeeCode}` : res + `/${agentId}`;
  } else if (agentIdExist) {
    const queryArr = agentIdExist && agentParams.split('AgentId=');
    const encodedAgentId = queryArr && queryArr.length > 0 ? queryArr[queryArr.length - 1] : null;
    const decodedAgentId = window.atob(encodedAgentId);
    return res + `/${decodedAgentId}`;
  } else {
    return isInternalIp ? res : `By User/${userName}`;
  }
}

export function unloadEvent(e) {
  e.preventDefault();
  e.returnValue = '';
}

const toFloat = (val) => parseFloat(val) || 0;

export function getPolicyPremium(planData, countryProductId) {
  const {
    basicPremium,
    existingBasicPremium,
    existingAddonPremium,
    existingVat,
    tax,
    addonPremium,
    paidAmount,
    insurerDiscount,
  } = planData;

  let totalPremium = 
    (toFloat(basicPremium?.id) + 
     toFloat(addonPremium?.id) + 
     toFloat(tax?.id));

  if ([1, 5].includes(countryProductId) && toFloat(paidAmount?.id) > 0) {
    totalPremium += 
      toFloat(existingBasicPremium?.id) + 
      toFloat(existingAddonPremium?.id) + 
      toFloat(existingVat?.id);
  } else if([3].includes(countryProductId)){
    totalPremium -= toFloat(insurerDiscount?.id);
  }

  return totalPremium.toFixed(2);
}

/**
 * This function compares two data and returns true if they're different
 * @param {Object || String || Array}obj1
 * @param {Object || String || Array}obj2
 * @return {boolean}
 */
export function isDataSame(obj1, obj2) {
  if (
    (obj1 && typeof obj1 === 'object' && obj1.id === null && obj1.name === null && obj2 === null) ||
    (obj2 && typeof obj2 === 'object' && obj2.id === null && obj2.name === null && obj1 === null)
  ) {
    return false;
  }
  if (typeof obj1 === 'object' && typeof obj2 === 'object') {
    // Check if both are arrays
    const isObj1Array = Array.isArray(obj1);
    const isObj2Array = Array.isArray(obj2);

    if (isObj1Array && isObj2Array) {
      // Handle the case where both are arrays
      return JSON.stringify(obj1) !== JSON.stringify(obj2);
    } else if (isObj1Array || isObj2Array) {
      // One is an array and the other is an object
      return true; // Consider them different if one is an array and the other is not
    } else {
      if (obj1 === null || obj2 === null) {
        return obj1 !== obj2;
      } else {
        // Both are objects (not arrays)
        return obj1.id !== obj2.id;
      }
    }
  } else {
    // For non-object types, simply compare their values
    return obj2 !== obj1
  }
}

export const getFullName = (data) => {
  if(!data) return "";
  const {firstName="", middleName="", lastName="", name="", fullName=""} = data;
  if (firstName || middleName || lastName
  ) {
    return `${firstName} ${middleName} ${lastName}`.toLowerCase();
  } else if (name) {
    return name.toLowerCase();
  }
  return fullName.toLowerCase();
}

export function flattenAllNestedProperties(data) {
  if (typeof data !== 'object' || data === null) return {};
  const resultObj = {};
  // Iterate over each key in the data object
  Object.keys(data).forEach((key) => {
    const value = data[key];
    // Check if the value is an object and not null
    if (typeof value === 'object' && value !== null) {
      const nestedFlattened = flattenAllNestedProperties(value);
      Object.assign(resultObj, nestedFlattened);
    } else {
      resultObj[key] = value
    }
  });
  return resultObj;
}

export function calculateCarAge(modelYear) {
  const currentYear = new Date().getFullYear();
  const carAge = currentYear - parseInt(modelYear?.id, 10);
  return carAge;
}
