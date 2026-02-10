/**
 * Created by awadhesh on 26/9/18.
 */

import dayJs from './dayJs'
// import moment from "moment";
import { isNil, isEmpty } from './jsUtils';
import { configVal } from './config';
import {
    CountryProductIds,
    DARK_MODE_CONDITIONS,
    DISABLE_FOOTER_POPUP,
    EventPositions,
    FEATURE_LIMIT,
    PAGE_TYPE_IDS,
    PODCAST_SOCIAL_PLATFORM,
    WHATSAPP_MESSAGE,
    ARTICLES_LISTING_PAGE_MAPPING,
    DISABLE_RECENT_SEARCH_RULES
} from "./constants";
import { URL_CONSTANT } from './urls';
import config from '../config/config';
import { pushCustomEvent } from "./dataLayerUtil";
import StorageUtils from '../../../utilities/StorageUtils';
import StorageKeys from '../../../utilities/keys/StorageKeys';

const TIME_FORMAT1 = 'DD/MM/YYYY';


const IsMobile = () => {

    let check = false;

    if (typeof navigator !== 'undefined' && typeof window !== 'undefined') {
        (function (a, b) { if (/(android|bb\d+|meego).+mobile|avantgo|bada\/|blackberry|blazer|compal|elaine|fennec|hiptop|iemobile|ip(hone|od)|iris|kindle|lge |maemo|midp|mmp|mobile.+firefox|netfront|opera m(ob|in)i|palm( os)?|phone|p(ixi|re)\/|plucker|pocket|psp|series(4|6)0|symbian|treo|up\.(browser|link)|vodafone|wap|windows ce|xda|xiino/i.test(a) || /1207|6310|6590|3gso|4thp|50[1-6]i|770s|802s|a wa|abac|ac(er|oo|s\-)|ai(ko|rn)|al(av|ca|co)|amoi|an(ex|ny|yw)|aptu|ar(ch|go)|as(te|us)|attw|au(di|\-m|r |s )|avan|be(ck|ll|nq)|bi(lb|rd)|bl(ac|az)|br(e|v)w|bumb|bw\-(n|u)|c55\/|capi|ccwa|cdm\-|cell|chtm|cldc|cmd\-|co(mp|nd)|craw|da(it|ll|ng)|dbte|dc\-s|devi|dica|dmob|do(c|p)o|ds(12|\-d)|el(49|ai)|em(l2|ul)|er(ic|k0)|esl8|ez([4-7]0|os|wa|ze)|fetc|fly(\-|_)|g1 u|g560|gene|gf\-5|g\-mo|go(\.w|od)|gr(ad|un)|haie|hcit|hd\-(m|p|t)|hei\-|hi(pt|ta)|hp( i|ip)|hs\-c|ht(c(\-| |_|a|g|p|s|t)|tp)|hu(aw|tc)|i\-(20|go|ma)|i230|iac( |\-|\/)|ibro|idea|ig01|ikom|im1k|inno|ipaq|iris|ja(t|v)a|jbro|jemu|jigs|kddi|keji|kgt( |\/)|klon|kpt |kwc\-|kyo(c|k)|le(no|xi)|lg( g|\/(k|l|u)|50|54|\-[a-w])|libw|lynx|m1\-w|m3ga|m50\/|ma(te|ui|xo)|mc(01|21|ca)|m\-cr|me(rc|ri)|mi(o8|oa|ts)|mmef|mo(01|02|bi|de|do|t(\-| |o|v)|zz)|mt(50|p1|v )|mwbp|mywa|n10[0-2]|n20[2-3]|n30(0|2)|n50(0|2|5)|n7(0(0|1)|10)|ne((c|m)\-|on|tf|wf|wg|wt)|nok(6|i)|nzph|o2im|op(ti|wv)|oran|owg1|p800|pan(a|d|t)|pdxg|pg(13|\-([1-8]|c))|phil|pire|pl(ay|uc)|pn\-2|po(ck|rt|se)|prox|psio|pt\-g|qa\-a|qc(07|12|21|32|60|\-[2-7]|i\-)|qtek|r380|r600|raks|rim9|ro(ve|zo)|s55\/|sa(ge|ma|mm|ms|ny|va)|sc(01|h\-|oo|p\-)|sdk\/|se(c(\-|0|1)|47|mc|nd|ri)|sgh\-|shar|sie(\-|m)|sk\-0|sl(45|id)|sm(al|ar|b3|it|t5)|so(ft|ny)|sp(01|h\-|v\-|v )|sy(01|mb)|t2(18|50)|t6(00|10|18)|ta(gt|lk)|tcl\-|tdg\-|tel(i|m)|tim\-|t\-mo|to(pl|sh)|ts(70|m\-|m3|m5)|tx\-9|up(\.b|g1|si)|utst|v400|v750|veri|vi(rg|te)|vk(40|5[0-3]|\-v)|vm40|voda|vulc|vx(52|53|60|61|70|80|81|83|85|98)|w3c(\-| )|webc|whit|wi(g |nc|nw)|wmlb|wonu|x700|yas\-|your|zeto|zte\-/i.test(a.substr(0, 4))) check = true })(navigator.userAgent || navigator.vendor || window.opera);
    }

    return check;
};

const getPageTitle = (jsonString) => {

    let pageTitle = '';

    if (!isNil(jsonString.jsonData) && !isNil(jsonString.jsonData.metaData) &&
        !isNil(jsonString.jsonData.metaData.metaTags)) {

        const metaTags = jsonString.jsonData.metaData.metaTags;
        const metaTagsTitle = metaTags.find(tag => tag.tag == 'title');

        if (!isNil(metaTagsTitle)) {
            pageTitle = metaTagsTitle.value;
        }
    }

    return pageTitle;
}

const getPageNameFallbackTitle = (pageName, title) => {

    return pageName || title;
    // if (!isEmpty(pageName)) {
    //     return pageName;
    // } else {
    //     // return title.split(':')[0];
    //     return title;
    // }
}

const getPageDescription = (metaTags) => {

    const metaTagsArray = metaTags && metaTags.filter(tag => tag.tag == 'meta');

    let metaTagArrayIndex = -1;
    let attributeIndex = -1;
    let isDescription = false;

    for (let i = 0; i < metaTagsArray.length; i++) {

        for (let j = 0; j < metaTagsArray[i].attributes.length; j++) {

            if (metaTagsArray[i].attributes[j].key == 'name' &&
                metaTagsArray[i].attributes[j].value == 'description') {
                attributeIndex = (j + 1 <= metaTagsArray[i].attributes.length) ? j + 1 : -1;
                isDescription = true;
                break;
            }
        }

        if (isDescription) {
            metaTagArrayIndex = i;
            break;
        }
    }

    if (metaTagArrayIndex != -1 && attributeIndex != -1)
        return metaTagsArray[metaTagArrayIndex].attributes[attributeIndex].value;
    else
        return '';
}

// const getKeywords = (jsonString) => {
//     const metaTagsArray = jsonString.jsonData && jsonString.jsonData.metaData &&
//         jsonString.jsonData.metaData.metaTags &&
//         jsonString.jsonData.metaData.metaTags.filter(tag => tag.tag == 'meta');
//     let metaTagArrayIndex = -1;
//     let attributeIndex = -1;
//     let isKeyword = false;
//     for (let i = 0; i < metaTagsArray.length; i++) {
//         for (let j = 0; j < metaTagsArray[i].attributes.length; j++) {
//             if (metaTagsArray[i].attributes[j].key == 'name' &&
//                 metaTagsArray[i].attributes[j].value == 'keywords') {
//                 attributeIndex = (j + 1 <= metaTagsArray[i].attributes.length) ? j + 1 : -1;
//                 isKeyword = true;
//                 break;
//             }
//         }
//         if (isKeyword) {
//             metaTagArrayIndex = i;
//             break;
//         }
//     }
//     if (metaTagArrayIndex != -1 && attributeIndex != -1)
//         return metaTagsArray[metaTagArrayIndex].attributes[attributeIndex].value.split(',');
//     else
//         return [];
// }


// /**
// * Check value exists
// * @param {*} value
// */
// const checkValueExists = (value) => checkValueExists(value);

/**
* Check value exists
* @param {*} value
*/
const checkValueExists = (value) => {

    if (value !== null && value !== undefined && value !== '' && value !== 'null' && value !== 'undefined') {

        if (typeof value === 'string' && value.trim() === '') {
            return false;
        } else {
            return true;
        }
    }

    return false;
}

const dateFormatHandler = (data = [], keyName = "publishAt", formatOption = { day: 'numeric', month: 'long', year: 'numeric' }) => {
    data.map((item) => {
        let date = new Date(item[keyName]);
        return item[keyName] = date.toLocaleString('default', formatOption);
    })
    return data;
};
/**
 * Convert to data type
 * @param {*} value
 * @param {*} dataType
 */
const convertToType = (value, dataType) => {
    if (checkValueExists(value)) {
        switch (dataType) {
            case 'string':
                value = `${value}`;
                break;
            case 'number':
                if (value == true) {
                    value = 1;
                } else if (value == false) {
                    value = 0;
                } else {
                    if (!isNaN(value)) {
                        value = parseInt(value, 10);
                    } else {
                        value = undefined;
                    }
                }
                break;
            case 'dateYear':
                const d = new Date();
                d.setFullYear(value);
                let mm = d.getMonth() + 1; // Months start at 0!
                let dd = d.getDate();

                if (dd < 10) dd = '0' + dd;
                if (mm < 10) mm = '0' + mm;

                const formattedToday = dd + '/' + mm + '/' + d.getFullYear();
                return formattedToday;
            case 'date':
                value = new Date(value);
                break;
            case 'boolean':
                value = value ? true : false;
                break;
            case 'dateString':
                value = value.toString();
                break;
            default:
                break;
        }
    }
    return value;
}



//     /**
//    * Validate constraints
//    * @param {*} constraints
//    */
//     const validateConstraints = (fieldId, constraints, formData, formDetails, enquiry) => {
//         if (!constraints || !formData) {
//             return true;
//         }
//         let isValid = true;
//         if (constraints.equations) {
//             const equationMap = new Map();
//             let { equations, masterEquation } = constraints;
//             for (let i = 0; i < equations.length; i++) {
//                 let { equation, keys, id } = equations[i];
//                 for (let j = 0; j < keys.length; j++) {
//                     const { key } = keys[j];
//                     let formDataValue = null;
//                     if (formDetails && formDetails.formId) {
//                         formDataValue = formData.get(`${key}_${formDetails.formIndex}`);
//                     }
//                     if (!formDataValue) {
//                         formDataValue = formData.get(key);
//                     }
//                     if (!formDataValue && enquiry && checkValueExists(enquiry[key])) {
//                         formDataValue = {
//                             value: enquiry[key],
//                         };
//                     }
//                     //replace key with value in equation
//                     let keyRegex = new RegExp(key, 'ig');
//                     if (formDataValue) {
//                         let value;
//                         if (Object.prototype.toString.call(formDataValue.value) ===
//                             '[object Object]') {
//                             value = formDataValue.value.id;
//                             if (formDataValue.fetchOptions && formDataValue.fetchOptions.idKey) {
//                                 value = formDataValue.value[formDataValue.fetchOptions.idKey];
//                             }
//                         } else if (Validations.checkValueExists(formDataValue.value)) {
//                             value = formDataValue.value;
//                         }
//                         equation = equation && typeof equation === 'string'
//                             ? equation.replace(keyRegex, value) : true;
//                     } else {
//                         equation = true;
//                     }
//                 }
//                 try {
//                     if (equation) {
//                         equationMap.set(id, eval(equation));
//                     }
//                 } catch (e) {
//                     return false;
//                 }
//             }
//             for (let [key, value] of equationMap) {
//                 let keyRegex = new RegExp(key, 'ig');
//                 try {
//                     masterEquation = masterEquation.replace(keyRegex, value);
//                 } catch (e) { }
//             }
//             try {
//                 if (masterEquation) {
//                     return eval(masterEquation);
//                 }
//             } catch (e) {
//                 return isValid;
//             }
//         }
//         return isValid;
//     }



//     /**
//    * Validate validateDependsOn
//    * @param {*} constraints
//    */
//     const validateDependsOn = (fieldId, dependsOn, formData, fetchOptions, formDetails) => {
//         if (!dependsOn || !formData) {
//             return true;
//         }

//         let isValid = true;

//         if (dependsOn.length) {
//             for (let i = 0; i < dependsOn.length; i++) {
//                 const dependsOnObject = dependsOn[i];
//                 let formDataValue = formData.get(dependsOnObject);

//                 if (formDetails && formDetails.formId) {
//                     formDataValue = formData.get(`${dependsOnObject}_${formDetails.formIndex}`);
//                 }

//                 if (!formDataValue) {
//                     formDataValue = formData.get(dependsOnObject);
//                 }

//                 let value = '';

//                 if (formDataValue && formDataValue.value &&
//                     Object.prototype.toString.call(formDataValue.value) === '[object Object]') {
//                     value = formDataValue.value.name || formDataValue.value.key;

//                     if (fetchOptions && fetchOptions.valueKey) {
//                         value = formDataValue.value[`${fetchOptions.valueKey}`];
//                     }
//                 } else if (formDataValue && checkValueExists(formDataValue.value)) {
//                     value = formDataValue.value;
//                 }

//                 isValid = isValid && value;
//             }
//         }

//         return isValid;
//     }

/**
* Open url
* @param {*} url
*/
const openUrl = (url) => {

    if (url) {
        window.open(url);
    }
}

// /**
// * Decrypt aes encrypted value
// * @param {*} encrpytedValue
// * @param {*} key
// */
// const decrypt = (encrpytedValue, key) => {
//     let keyHash = CryptoJS.SHA256(key);
//     keyHash = CryptoJS.enc.Base64.stringify(keyHash).substr(0, 32);
//     keyHash = CryptoJS.enc.Utf8.parse(keyHash);

//     let iv = CryptoJS.SHA256(key);
//     iv = CryptoJS.enc.Base64.stringify(iv).substr(0, 16);
//     iv = CryptoJS.enc.Utf8.parse(iv);

//     const options = {
//         mode: CryptoJS.mode.CBC,
//         iv: iv,
//     };

//     const json = CryptoJS.AES.decrypt({
//         ciphertext: CryptoJS.enc.Hex.parse(encrpytedValue)
//     }, keyHash, options);

//     return JSON.parse(json.toString(CryptoJS.enc.Utf8));
// }

// /**
// * Decrption
// * @param {*} message
// * @param {*} key
// */
// const decryptAES = (encrpytedValue, key, data) => {
//     let decryptedValue = '';

//     if (encrpytedValue) {
//         decryptedValue = decrypt(encrpytedValue, key);
//     }

//     return decryptedValue;
// }



const capitalizeFirstLetter = s => s.split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');

const getActualNameFromUrl = s => s.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');

const getProductJourneyUrlFromProductId = (productId, isPbmib) => {

    const configUrl = configVal.configUrl(isPbmib);

    switch (productId) {
        case 1: //Car Insurance
            return `${configUrl}car-insurance/`;
        case 2: //Travel Insurance
            return `${configUrl}travel-insurance/`;
        case 3://Health Insurance
            return `${configUrl}health-insurance/`;
        case 4://Investment
            return `${configUrl}investment-plans/`;
        case 5://Term Insurance
            return `${configUrl}term-insurance/`;
        case 6://Bike Insurance
            return `${configUrl}bike-insurance/`;
        case 7://Credit Cards
            return `${configUrl}credit-cards/`;
        case 8://Personal Loans
            return `${configUrl}personal-loans/`;
        case 9://Remittance
            return 'RemittanceForm.js';
        case 10://Home Loans
            return `${configUrl}mortgage-loan/`;
        case 11://Car Loans
            return `${configUrl}car-loans/`;
        case 12://Bank Accounts
            return `${configUrl}bank-accounts/`;
        case 13://SME Insurances
            return `${configUrl}sme-insurance/`;
        case 14://Home Insurance
            return `${configUrl}home-insurance/`;
        case 15://Pension
            return 'PensionForm.js';
        case 16://TwoWheeler
            return 'TwoWheelerForm.js';
        // case 17://Home
        //     return 'HomeForm.js';
        case 18://International Mortgages Loans
            return 'InternationalMortgagesLoansForm.js';
        case 19://Azizi Lead Campaign
            return 'AziziLeadCampaignForm.js';
        case 20://Azizi Lead Campaign
            return 'CommercialVehicleForm.js';
        case 21://Azizi Lead Campaign
            return 'HealthAtHand.js';
        case 22://Group Health Insurance
            return `${configUrl}group-health-insurance/`;
        case 31://Credit Score
            return `${configUrl}credit-score/`;
        default:
            break;
    }
}

const getProductJourneyArticleUrlFromProductId = (productId, isPbmib) => {

    const configUrl = configVal.configUrl(isPbmib);
    const product = ARTICLES_LISTING_PAGE_MAPPING.find(item => item.productId === parseInt(productId));
    if (!product) return;
    return `${configUrl}${product['articleUrl']}`;
}

const getProductIdFromArticleUrl = (articleUrl) => {
    const product = ARTICLES_LISTING_PAGE_MAPPING.find(item => `/${item.articleUrl}` === articleUrl);
    return product.productId;
}

// /**
//  * Check value exists
//  * @param {*} value
//  */
// const checkValueExists = (value) => {
//     if (value !== null && value !== undefined && value !== '') {
//         if (typeof value === 'string' && value.trim() === '') {
//             return false;
//         } else {
//             return true;
//         }
//     }
//     return false;
// }


const getCurrentYear = () => {
    const d = new Date();
    return [{ id: d.getFullYear(), name: `${d.getFullYear()}` }];
}


/**
* Get years
* @param {*} minYear
* @param {*} maxYear
*/
const getYears = ({ minYear, maxYear }) => {
    let years = [];
    if (minYear && maxYear && maxYear.includes('CURRENT_YEAR')) {
        const d = new Date();
        maxYear = d.getFullYear();
        let i = 0;
        while (minYear <= maxYear) {
            years.push({ id: minYear, name: `${minYear}` });
            minYear++;
            i++;
        }
    } else if (minYear && maxYear) {
        let i = 0;
        while (minYear <= maxYear) {
            years.push({ id: minYear, name: `${minYear}` });
            minYear++;
            i++;
        }
    } else {
        return getCurrentYear();
    }
    return years;
}



/**
 * Get dates
 */
const getDates = () => {
    const dates = [];
    for (let i = 1; i <= 31; i++) {
        dates.push({ id: i, name: ('0' + `${i}`).slice(-2) });
    }
    return dates;
}

/**
 * Get const months
 */
const getStaticMonths = () => {
    return [
        { id: 1, name: 'Jan' },
        { id: 2, name: 'Feb' },
        { id: 3, name: 'Mar' },
        { id: 4, name: 'Apr' },
        { id: 5, name: 'May' },
        { id: 6, name: 'Jun' },
        { id: 7, name: 'Jul' },
        { id: 8, name: 'Aug' },
        { id: 9, name: 'Sep' },
        { id: 10, name: 'Oct' },
        { id: 11, name: 'Nov' },
        { id: 12, name: 'Dec' },
    ];
}

/**
 * Get age
 * @param {*} birthday
 */
const getAge = (birthday) => {
    const birthDate = dayJs(birthday, TIME_FORMAT1, true);
    if (!birthDate.isValid()) {
        return 0;
    }
    const age = dayJs().diff(birthDate, 'years');
    return age;
}

const getUrl = (url) => {
    if (url.indexOf('?') > -1) {
        url = url.slice(0, url.indexOf('?'))
    }
    let fileName = url.slice(url.indexOf('/') + 1).replace(new RegExp(/\//, 'g'), '-');
    if (fileName.lastIndexOf('-') > -1 && fileName.lastIndexOf('-') === fileName.length - 1) {
        fileName = fileName.slice(0, fileName.lastIndexOf('-'))
    }
    return fileName
}

const getCacheData = () => {
    let parsedCache = {};
    let cache = StorageUtils.getDataFromStorage('cache');
    if (checkValueExists(cache)) {
        cache = typeof cache === 'string' ? JSON.parse(cache) : cache;
        for (let key in cache) {
            if (cache.hasOwnProperty(key)) {
                parsedCache[key] = cache[key];
            }
        }
    }
    return parsedCache
};

const getUniqueObjects = (arrayOfObj, key) => {

    if (!Array.isArray(arrayOfObj) || !arrayOfObj.length) {
        return []
    }
    const visitedObject = []
    const uniqueObjects = arrayOfObj.filter(object => {
        const found = visitedObject.find(obj => obj[key] === object[key]);
        if (found) {
            return false;
        } else {
            visitedObject.push(object);
            return true
        }

    })

    return uniqueObjects;
}

/* Lalit Yadav 22-01-2022
It is a helper function used to get specific cookie by name
*/
const getCookie = (cname) => {
    try {
        if (typeof document !== "undefined") {
            const name = cname + "=";
            const decodedCookie = decodeURIComponent(document.cookie);
            const ca = decodedCookie.split(";");
            for (let i = 0; i < ca.length; i++) {
                let c = ca[i];
                while (c.charAt(0) == " ") {
                    c = c.substring(1);
                }
                if (c.indexOf(name) == 0) {
                    return c.substring(name.length, c.length);
                }
            }
            return "";
        }
    } catch (error) {
        console.log("[getCookie] Error: ", error);
        return;
    }
};

/* Lalit Yadav 22-01-2022
It is a helper function used to add new cookie
*/
const createCookie = (name, value, days, isLocalHost = false) => {
    try {
        let date, expires;
        if (days) {
            date = new Date();
            date.setTime(date.getTime() + days * 24 * 60 * 60 * 1000);
            expires = "; expires=" + date.toGMTString();
        } else expires = "";

        /**
         * handled localhost case
         */
        if (isLocalHost) document.cookie = name + "=" + value + expires + "; secure; path=/;";
        else document.cookie = name + "=" + value + expires + "; secure; path=/; domain=.policybazaar.ae;";

    } catch (error) {
        console.log("[createCookie] Error: ", error);
    }
};


/**
 * Remove dash
 * @param {*} value
 */
const removeDashFromEmiratesId = (value) => {
    if (value) {
        return value.toString().replace(/-/g, '');
    }
    return value;
}

/**
 * Add dash
 * @param {*} value
 */
const addDashForEmiratesId = (value) => {
    if (value) {
        value = value.toString();

        value = value.replace(new RegExp('[^0-9]', 'gm'), '');
        if (value.length > 0 && value.length <= 3) {
            value = value.substring(0, 3) + '-';
        } else if (value.length > 3 && value.length <= 7) {
            value = value.substring(0, 3) + '-' + value.substring(3) + '-';
        } else if (value.length > 7 && value.length <= 14) {
            value =
                value.substring(0, 3) +
                '-' +
                value.substring(3, 7) +
                '-' +
                value.substring(7);
        } else if (value.length > 14) {
            value =
                value.substring(0, 3) +
                '-' +
                value.substring(3, 7) +
                '-' +
                value.substring(7, 14) +
                '-' +
                value.substring(14);
        }
    }
    return value;
}


/**
 * Add dash
 * @param {*} value
 */
const addDashForVariableEmiratesId = (value) => {
    if (value) {
        value = value.toString();

        value = value.replace(new RegExp('[^0-9]', 'gm'), '');
        if (value.length > 0 && value.length <= 7) {
            value = value;
        } else if (value.length > 7 && value.length <= 9) {
            value =
                value.substring(0, 7) +
                '-' +
                value.substring(7, 8);
        }
    }
    return value;
}

const resetAllCache = () => {
    let cache = StorageUtils.getDataFromStorage('cache');
    if (cache) {
        let isDeleted = false;
        cache = typeof cache === 'string' ? JSON.parse(cache) : cache;
        for (let key in cache) {
            if (cache.hasOwnProperty(key)) {
                if (key !== "mobileSubmitted") {
                    isDeleted = true;
                    delete cache[key];
                }
            }
        }
        StorageUtils.saveDataToStorage('cache', cache, 10); // 10 minutes expiry
        return isDeleted;
    }
}

const resetLeadDetails = (sourceId = 2) => {
    let tempCache = StorageUtils.getDataFromStorage("cache");
    const isIframe = isInIframe();
    if (tempCache) {
        tempCache = typeof tempCache === 'string' ? JSON.parse(tempCache) : tempCache;
        if (sourceId != 14 && !isIframe) {
            delete tempCache.altMobileNumber;
            delete tempCache.mobileNumber;
            delete tempCache.email;
        }
        delete tempCache.enquiryId;
        tempCache = { ...tempCache };
        StorageUtils.saveDataToStorage("cache", tempCache, 10); // 10 minutes expiry
        const storageChangeEvent = new CustomEvent("storageChange", {
            detail: { isModified: true },
        });
        document.dispatchEvent(storageChangeEvent);
    }
}

const isInIframe = () => {
    return window && typeof window !== 'undefined' && window.self !== window.top;
}

const formatNumber = (amount) => {
    if (!amount) return;
    amount = Number(amount.replace(/,/g, '').split(/ (.*)/)?.[1]);
    if (amount >= 1000000) {
        return (amount / 1000000).toFixed(1).replace(/\.0$/, '') + ' Millions';
    }
    return (amount / 1000).toFixed(1).replace(/\.0$/, '') + " Thousands";
}

const saveCacheData = (formData) => {
    let cache = this.getCacheData();
    for (let key in formData) {
        if (formData.hasOwnProperty(key)) {
            if (!formData[key].error) {
                cache[key] = formData[key].value;
            }
        }
    }
    StorageUtils.saveDataToStorage('cache', cache, 10); // 10 minutes expiry
};
const getToken = () => {
    return getCookie('accountToken');
}

const formatTermResponse = (quotesData = {}) => {
    const quotes = quotesData?.quotes ? [...quotesData.quotes] : [];
    const formatedQuotes = [];
    const quoteTypeIndex = quotes.indexOf(quotes.find((item) => item.quoteType == "SIMILAR"));
    quotes.forEach((quote, index) => {
        let formatQuote = {
            imgUrl: quote.providerLogo || "",
            label: quote.planName || "",
            providerId: quote.providerId,
            planId: quote.planId,
            quoteIndex: index,
            quoteTypeIndex: quoteTypeIndex,
            button: {
                label:
                    quote.showPriceOnRequest == 0
                        ? `${quote.basicPremium?.unit} ${quote.basicPremium?.value}`
                        : "Check premium" || "Check premium",
                unit: quote.showPriceOnRequest == 0 ? quote.paymentFrequency?.unit || '' : ''
            }, //showPriceOnRequest == 0:AED 500 Monthly  showPriceOnRequest == 1:Check Premium
            planClaimSettlementRatio: quote.planClaimSettlementRatio
                ? `${quote.planClaimSettlementRatio}% Claim Settlement Ratio`
                : "",
            bgColor: quote.bgColor || ""
        };

        formatQuote.features = [];
        //    formatQuote.features.push({key:'Plan Name',value:quote.planName})
        formatQuote.coverInfo = quote.features?.map((feature) => {
            return {
                row1: feature.title,
                checked: feature.checked,
                strike: feature.strike,
            };
        });

        if (quote && quote.limits && quote.limits.length > 0) {
            for (const item of quote.limits) {
                if (formatQuote.features.length < 3)
                    formatQuote.features.push({ key: item.name, value: item.value });
            }
        }
        formatedQuotes.push(formatQuote);
    });
    return formatedQuotes;
};

const formatInvestmentResponse = (quotesData = {}) => {
    let FEATURE_LIMIT = 2
    const quotes = quotesData?.quotes ? [...quotesData.quotes] : [];
    const formatedQuotes = [];
    const quoteTypeIndex = quotes.indexOf(quotes.find((item) => item.quoteType == "SIMILAR"));
    quotes.forEach((quote, index) => {
        let formatQuote = {
            imgUrl: quote.providerLogo || "",
            label: quote.planName || "",
            providerId: quote.providerId,
            planId: quote.planId,
            quoteIndex: index,
            quoteTypeIndex: quoteTypeIndex,
            button: {
                label: 'Invest Now'
                // quote.showPriceOnRequest == 0
                //    ? `${quote.basicPremium?.unit} ${quote.basicPremium?.value} ${quote.paymentFrequency?.unit}`
                //    : "Check premium" || "Check premium",
            }, //showPriceOnRequest == 0:AED 500 Monthly  showPriceOnRequest == 1:Check Premium
            planClaimSettlementRatio: quote.planClaimSettlementRatio
                ? `${quote.planClaimSettlementRatio}% Claim Settlement Ratio`
                : "",
            bgColor: quote.bgColor || ""
        };

        formatQuote.features = [];
        formatQuote.coverInfo = []
        formatQuote.features.push({ key: 'Past 10 Yrs Returns', value: `${quote.maturityValue.last10yearGrowthRate}%` });
        formatQuote.features.push({ key: 'Lump Sum Payout', value: `AED ${quote.maturityValue.value}` });

        if (quote && quote.limits && quote.limits.length > 0) {
            for (const item of quote.limits) {
                if (formatQuote.features.length < FEATURE_LIMIT) { }
                // formatQuote.features.push({ key: item.name, value: item.value });
            }
        }
        formatedQuotes.push(formatQuote);
    });
    return formatedQuotes;
};
const formatHealthResponse = (quotesData = {}) => {
    const quotes = quotesData.quotes ? [...quotesData.quotes] : [];
    const formatedQuotes = [];

    quotes.forEach((quote, index) => {
        let formatQuote = {
            imgUrl: quote.providerLogo || "",
            label: quote.providerName || "",
            providerId: quote.providerId,
            planId: quote.planId,
            coverageType: quote.coverageType,
            network: quote.features[0] || null
        };

        formatQuote.features = [{ key: "Plan Name", value: quote.planName }];

        if (quote && quote.limits && quote.limits.length > 0) {
            for (const item of quote.limits) {
                if (formatQuote.features.length < FEATURE_LIMIT)
                    formatQuote.features.push({ key: item.name, value: item.value });
            }
        }
        // add startingForm field in features - NEW FEATURE_LIMIT : 3
        // ref : DUB-5667
        if (quote.basicPremium?.value)
            formatQuote.features.push({
                key: "Starting From",
                value: `${quote.basicPremium.unit} ${quote.basicPremium.value}/Yearly`,
            });

        formatedQuotes.push(formatQuote);
    });
    return formatedQuotes;
};

/**
 * format group-health quotes
 *
 * @param {Object} quotes
 * @returns {Object[]}  formated quotes
 */
const formatGroupHealthResponse = (responseObj = {}) => {
    const { quotes } = responseObj;
    if (quotes.length == 0) return quotes;
    const grpQuotes = JSON.parse(JSON.stringify(quotes)) || []; // deep copy

    for (let [idx, grpObj = []] of grpQuotes.entries()) {
        grpQuotes[idx].quotes = grpObj.quotes.map((quote) => {
            let formatQuote = {
                imgUrl: quote.providerLogo || "",
                label: quote.providerName || "",
                providerId: quote.providerId,
                planId: quote.planId,
                coverageType: quote.coverageType,
                network: quote.features[0] || null
            };
            formatQuote.features = [{ key: "Plan Name", value: quote.planName }];
            if (quote && quote.limits && quote.limits.length > 0) {
                for (const item of quote.limits) {
                    if (formatQuote.features.length < FEATURE_LIMIT)
                        formatQuote.features.push({ key: item.name, value: item.value });
                }
            }
            // add startingForm field in features - NEW FEATURE_LIMIT : 3
            // ref : DUB-5667
            if (quote.basicPremium?.value)
                formatQuote.features.push({
                    key: "Starting From",
                    value: `${quote.basicPremium.unit} ${quote.basicPremium.value}/Yearly`,
                });

            return formatQuote;
        });
    }
    return grpQuotes || [];
};

function queryStringToObject(query) {
    // Handle null/undefined/empty string
    if (!query || query === null || query === undefined) {
        return {};
    }
    // Convert to string if it's not already
    query = String(query);
    // Remove leading '?' if present
    if (query.startsWith('?')) {
        query = query.slice(1);
    }
    // Return empty object if query is empty after trimming
    if (!query.trim()) return {};
    
    return query.split('&').reduce((acc, pair) => {
        const [key, value = ''] = pair.split('=');
        if (key) {
            acc[decodeURIComponent(key)] = decodeURIComponent(value);
        }
        return acc;
    }, {});
}
/* 
  {a:1,b:"lalit"} -> a=1&b:lalit
*/
const objectToQueryString = (obj) => {
    const urlString = new URLSearchParams(obj).toString();
    return decodeURIComponent(urlString);
}

const getJourneyType = (productId, isMarketing, isNRIPage, isNewUiJourney, pageTypeId, productSubTypeId) => {
    const types = {
        1: {
            type: pageTypeId && parseInt(pageTypeId) === PAGE_TYPE_IDS.VINTAGE_CARS
                ? 17
                : [
                    PAGE_TYPE_IDS.PROVIDER,
                    PAGE_TYPE_IDS.CATEGORY,
                    PAGE_TYPE_IDS.CAR_BRANDS,
                    PAGE_TYPE_IDS.CAR_GARAGE,
                    PAGE_TYPE_IDS.GARAGE_LIST,
                    PAGE_TYPE_IDS.CAR_MODEL,
                    PAGE_TYPE_IDS.PROVIDER_PLAN,
                ].includes(parseInt(pageTypeId))
                    ? 16
                    : 14,
            typeForMarketing: pageTypeId && [PAGE_TYPE_IDS.VINTAGE_CARS].includes(parseInt(pageTypeId)) ? 17 : 14
        },
        2: {
            type: 8, // Enabled New UserForm_v2
            typeForMarketing: 8 // Enabled New UserForm_v2
        },
        3: {
            type: pageTypeId == PAGE_TYPE_IDS.HOME_VISIT ? 12 : 10,
            // type: isNewUiJourney ? 9 : 10, //  Health-SEO : For SEO-BannerType 9, fetch userForm type-7
            typeForMarketing: isNRIPage ? 2 : 6
        },
        4: { // INVESTMENT v2
            type: [PAGE_TYPE_IDS.BU, PAGE_TYPE_IDS.TYPE].includes(parseInt(pageTypeId)) ? 9 : 7, // Enabled New UserForm_v2
            typeForMarketing: 7 // Enabled New UserForm_v2
        },
        5: { //TERM
            type: pageTypeId == PAGE_TYPE_IDS.HOME_VISIT ? 11 : 7,  // Enabled New UserForm_v2
            typeForMarketing: 7 // Enabled New UserForm_v2
        },
        6: { // TW v2
            type: 2,
            typeForMarketing: 2
        },
        7: { // V2
            // type: pageTypeId == PAGE_TYPE_IDS.CREDIT_CARD_DETAILS_PAGE ? 8 : 9, // Enabled New UserForm_v2
            type: 9, // Enabled New UserForm_v2
            typeForMarketing: 6
        },
        8: { // V2
            type: 5, // Enabled New UserForm_v2
            typeForMarketing: 5 // Enabled New UserForm_v2
        },
        11: { // v2
            type: 4, // Enabled New UserForm_v2
            typeForMarketing: 1
        },
        12: { // v2
            type: 5,
            typeForMarketing: 5 // Enabled New UserForm_v2
        },
        13: {
            type: 4,
            typeForMarketing: 4
        },
        14: {
            type: 3,
            typeForMarketing: 3
        },
        18: { // v2 
            type: 3,
            typeForMarketing: 2
        },
        22: { // GROUP HEALTH v2
            type: 3,
            typeForMarketing: 3
        },
        29: { // MOTOR FLEET v2
            type: 3,
            typeForMarketing: 3
        },
        30: { // MOTOR WARRANTY v2
            type: 2,
            typeForMarketing: 2
        },
        31: { // v2  - type 4
            type: 2,
            typeForMarketing: 2
        },
        33: { // D&O
            type: 3,
            typeForMarketing: 3
        },
        34: { // MEDICAL MALPRACTICE
            type: 3,
            typeForMarketing: 3
        },
        35: { // COMMERCIAL GENERAL LIABILITY
            type: 3,
            typeForMarketing: 3
        },
        36: { // PRODUCT LIABILITY
            type: 3,
            typeForMarketing: 3
        },
        37: { // PROFESSIONAL INDEMNITY OMISSIONS
            type: 3,
            typeForMarketing: 3
        },
        38: { // COMMERCIAL CRIME INSURANCE
            type: 3,
            typeForMarketing: 3
        },
        39: { // PUBLIC LIABILITY
            type: 3,
            typeForMarketing: 3
        },
        40: { // CYBER RISK INSURANCE
            type: 3,
            typeForMarketing: 3
        },
        41: { // WORKERS COMPENSATION
            type: 4,
            typeForMarketing: 4
        },
        42: { // CONSTRUCTION ALL RISK  ??
            type: 3,
            typeForMarketing: 3
        },
        43: { // ERECTION ALL RISK
            type: 3,
            typeForMarketing: 3
        },
        44: { // MACHINERY BREAKDOWN
            type: 3,
            typeForMarketing: 3
        },
        45: { // CONTRACTORS PLANT MACHINERY
            type: 3,
            typeForMarketing: 3
        },
        46: { // FIRE ALLIED PERILS
            type: 3,
            typeForMarketing: 3
        },
        47: { // BUSINESS INTERRUPTION INSURANCE
            type: 3,
            typeForMarketing: 3
        },
        48: { // MARINE INSURANCE
            type: 3,
            typeForMarketing: 3
        },
        49: { // EVENT INSURANCE
            type: 3,
            typeForMarketing: 3
        },
        54: { // YACHT INSURANCE
            type: 2,
            typeForMarketing: 2
        },
        55: { // GROUP_LIFE
            type: 2,
            typeForMarketing: 2
        },
        56: { // CRITICAL ILLNESS
            type: 3,
            typeForMarketing: 3
        },
        57: { // TRADE_CREDIT_INSURANCE
            type: 1,
            typeForMarketing: 1
        },
    }
    const type = types[productId] ? isMarketing ? types[productId].typeForMarketing : types[productId].type : 1;
    return type
}

function getHealthSubCategory(value) {
    if (typeof value === 'object' && value !== null) {
        return value?.id;
    }
    return value;
}

const flattenInsuranceListing = (insuranceList, maxLength) => {
    const insuranceItems = []
    insuranceList.some(item => {
        insuranceItems.push(...item.content);
        if (maxLength && insuranceItems.length >= maxLength) {
            insuranceItems.length = maxLength;
            return true;
        }
    });
    return insuranceItems
}

const isDarkModeEnabled = (productId, pageTypeId, isMarketingPage = false, url = '', journey) => {

    let flag = true
    const journeyType = journey ? parseInt(journey) : getJourneyType(productId, isMarketingPage, null, null, pageTypeId)
    const conditions = DARK_MODE_CONDITIONS[productId]

    if (!conditions) return false

    if (conditions.urls.length != 0) {
        flag = flag && conditions.urls.includes(url)
    }
    if (conditions.enableForMarketingOnly) {
        flag = flag && isMarketingPage == true
    }
    if (journeyType) {
        flag = flag && conditions.enabledForJourneyTypes.includes(journeyType)
    }
    if (conditions.urlToExclude.length != 0) {
        flag = flag && !conditions.urlToExclude.includes(url)
    }
    if (conditions.enabledForPageTypes.length != 0) {
        flag = flag && conditions.enabledForPageTypes.includes(pageTypeId)
    }
    return flag
}

function formatReviewCount(review) {
    if (typeof review === 'string') {
        return review;
    } else if (typeof review === 'number') {
        return review.toLocaleString();
    }
    return review || "";
}

const parsePodcasts = (podcasts) => {
    const rslt = {}
    podcasts.data.forEach(item => rslt[item._id] = {
        data: item.podcasts.map(podcast => ({
            ...podcast,
            updatedOn: new Date(podcast.updatedOn).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })
        })),
        totalCount: item.totalCount
    })
    return rslt
}

const generateShareUrl = (platform, baseUrl, title = '', description = '', source = '') => {
    const encodedUrl = encodeURIComponent(baseUrl);
    const encodedTitle = encodeURIComponent(title);
    const encodedDescription = encodeURIComponent(description);
    const encodedSource = encodeURIComponent(source);

    switch (platform) {
        case PODCAST_SOCIAL_PLATFORM.X:
            return `https://twitter.com/intent/tweet?text=${encodedDescription}%20${encodedUrl}`;

        case PODCAST_SOCIAL_PLATFORM.FACEBOOK:
            return `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`;

        case PODCAST_SOCIAL_PLATFORM.LINKED_IN:
            return `https://www.linkedin.com/shareArticle?mini=true&url=${encodedUrl}&title=${encodedTitle}&summary=${encodedDescription}&source=${encodedSource}`;

        default:
            throw new Error('Unsupported platform');
    }
}

const disableFooterPopup = (productId, pageTypeId, isMobile, url) => {
    const config = DISABLE_FOOTER_POPUP[productId];

    if (!config) return false;

    // const isPageTypeMatched = config.pageTypes.includes(pageTypeId);
    const shouldDisableForMSite = config.disableOnlyForMSite ? isMobile : true;
    const isUrlContained = config.urls.includes(url);

    return isUrlContained && shouldDisableForMSite;
}

const isMarketing = (url) => {
    if (!url) return false;
    return url && (url.includes("/buy-insurance") || url.includes("/apply/")) ? true : false;
}

const isHome = (url) => {
    if (!url) return false;
    return url && url == '/' ? true : false;
}

const handleWhatsapp = (url, redirect = true, customEvent = {}) => {
    const { enableCustomEvent = false, productId } = customEvent;
    // const isMarketingPage = isMarketing(url)
    // const isHomepage = isHome(url);
    const queryString = StorageUtils.getDataFromStorage('utmParams') || ''
    const fullUrl = `${config.BASE_PATH}${url}${queryString}` || ''
    const encodedUrl = encodeURIComponent(fullUrl)
    let text = WHATSAPP_MESSAGE.homepage;
    let encodedText = encodeURI(text)
    const modifiedUrl = `${URL_CONSTANT.WHATSAPP_BASEURL}${config.whatsappNumber}?text=${encodedText}%20${encodedUrl}`
    if (enableCustomEvent) {
        pushCustomEvent({
            'event': EventPositions.WHATSAPP_ICON,
            'iconName': 'Whatsapp Icon',
            'iconPosition': EventPositions.WHATSAPP_ICON,
            'productId': productId
        })
    }
    if (redirect) {
        window.open(modifiedUrl, "_blank");
        return
    }
    return modifiedUrl
}

const isTimeInRange = (startHour, startMinute, endHour, endMinute) => {
    // Get current time in IST
    const now = new Date();
    const currentTimeIST = new Date(now.toLocaleString("en-US", { timeZone: "Asia/Kolkata" }));

    const startTime = new Date(currentTimeIST);
    startTime.setHours(startHour, startMinute, 0, 0);

    const endTime = new Date(currentTimeIST);
    endTime.setHours(endHour, endMinute, 0, 0);

    // If endHour is less than startHour, it means the range crosses midnight, so move endTime to the next day
    if (endHour < startHour || (endHour === startHour && endMinute < startMinute)) {
        endTime.setDate(endTime.getDate() + 1);
    }
    return currentTimeIST >= startTime && currentTimeIST <= endTime;
};

//function to check if a URL is relative or absolute
const isAbsoluteUrl = (url) => {
    return /^(?:[a-z]+:)?\/\//i.test(url);
}

const shouldSkipRecentSearchApiCall = (urlPath) => {
    const searchString = StorageUtils.getDataFromStorage(StorageKeys.PREQUOTE_SEARCH);
    const searchParams = queryStringToObject(searchString);

    return DISABLE_RECENT_SEARCH_RULES.some(({ path, queryParams }) => {
        const isPathMatch = urlPath === path;
        if (!isPathMatch) return false;

        if (!queryParams) return true;

        return Object.entries(queryParams).every(
            ([key, value]) => searchParams[key] === value
        );
    });
}
const flattenHeaderWithLabeledSeparators = (data) => {
    return data.map(section => {
        const newContent = [];
        section.content.forEach(block => {
            if (block.contentType === 'heading' && Array.isArray(block.content)) {
                newContent.push({
                    contentType: 'separator',
                    key: block.label
                });
                block.content.forEach(item => {
                    if (item.contentType === 'item') {
                        newContent.push(item);
                    }
                });
            }
        });
        return {
            ...section,
            content: newContent
        };
    });
}

const getBmsMatrixToken = () => getCookie("mUserId") || getCookie("bmsAuthToken");

module.exports = {
    IsMobile,
    getPageTitle,
    getProductIdFromArticleUrl,
    getActualNameFromUrl,
    getPageNameFallbackTitle,
    getPageDescription,
    checkValueExists,
    openUrl,
    // decryptAES,
    capitalizeFirstLetter,
    getProductJourneyUrlFromProductId,
    getProductJourneyArticleUrlFromProductId,
    // checkValueExists,
    getYears,
    getDates,
    getStaticMonths,
    getAge,
    getUrl,
    getCacheData,
    getUniqueObjects,
    removeDashFromEmiratesId,
    addDashForEmiratesId,
    addDashForVariableEmiratesId,
    getCookie,
    createCookie,
    resetAllCache,
    resetLeadDetails,
    formatNumber,
    saveCacheData,
    getToken,
    dateFormatHandler,
    convertToType,
    formatTermResponse,
    formatInvestmentResponse,
    formatHealthResponse,
    formatGroupHealthResponse,
    objectToQueryString,
    queryStringToObject,
    getJourneyType,
    getHealthSubCategory,
    isDarkModeEnabled,
    flattenInsuranceListing,
    formatReviewCount,
    parsePodcasts,
    generateShareUrl,
    disableFooterPopup,
    isMarketing,
    handleWhatsapp,
    isTimeInRange,
    getBmsMatrixToken,
    isHome,
    isAbsoluteUrl,
    shouldSkipRecentSearchApiCall,
    flattenHeaderWithLabeledSeparators
}