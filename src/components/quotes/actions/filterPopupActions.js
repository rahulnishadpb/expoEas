import Configs from '../../../api/Configs.js';
import { getRequestHeaders } from '../../../api/MobileDeviceService.js';
import Service from '../../../api/Services.js';
import { COUNTRY_PRODUCT_IDS } from '../../../utilities/Constants.js';
import { GET_FILTERS, SAVE_FILTERS_SORTS } from './actionConstants.js';

export function getFilters(countryProductId, url, refUrl) {
    let headers = {...(getRequestHeaders())};
    if (refUrl && headers) {
      headers.refererUrl = refUrl;
    }
    headers.countryProductId = countryProductId;
    return Service.getInstance.get(url, { headers: headers }).then((response) => {
        return response
    }).catch(err => console.log(err))
}

export function getFilterList(path, countryProductId, eId, params, enquiry, quotes, refUrl) {
    let headers = {...(getRequestHeaders())};
    if (refUrl && headers) {
      headers.refererUrl = refUrl;
    }
    headers.countryProductId = countryProductId;
    if (path) {
        path = path.replace('$enquiryId', eId);
        if (params && params.length) {
            let data = {};
            let insurerIds = null;
            if (quotes?.length) {
                insurerIds = Array.from(new Set(quotes.filter(quote => quote.selection?.cover ? true : false).map(quote => quote.providerId)));
            }
            for (let param = 0; param < params.length ; param++) {
                let key = params[param];
                if (key == 'insurerIds') {
                    if (insurerIds?.length) {
                        data[key] = insurerIds;
                    }
                } else {
                    data[key] = enquiry?.[key] &&  Object.prototype.toString.call(enquiry[key]) === '[object Object]' ? enquiry?.[key].id: enquiry?.[key];
                }
            }
            return Service.getInstance.post(`${path}`, data, { headers: headers }).then((response) => {
                let idvSlider = [];
                if (response?.exactMinValue) {
                    let idvSliderMin = response?.idvSlider?.[0];
                    if (response?.exactMinValue < idvSliderMin?.id) {
                        idvSlider.push({
                            id: response?.exactMinValue, 
                            name: `AED ${(response?.exactMinValue).toString().replace(/(\d)(?=(\d\d\d)+(?!\d))/g, "$1,")}`,
                            insurersCount: idvSliderMin?.insurersCount,
                        });
                    }
                }
                if (response?.idvSlider) {
                    idvSlider.push(...response?.idvSlider);
                }
                if (response?.exactMaxValue) {
                    let idvSliderMax = response?.idvSlider?.[response?.idvSlider?.length - 1];
                    if (response?.exactMaxValue > idvSliderMax?.id) {
                        idvSlider.push({
                            id: response?.exactMaxValue, 
                            name: `AED ${(response?.exactMaxValue).toString().replace(/(\d)(?=(\d\d\d)+(?!\d))/g, "$1,")}`,
                            insurersCount: idvSliderMax?.insurersCount,
                        });
                    }
                }
                let data = response;
                if (idvSlider?.length) {
                    data = {
                        ...data,
                        idvSlider: idvSlider,
                    }
                }

                return data;
            }).catch(err =>{
                console.log(err, 'filter errror1')
            })
        }
        return Service.getInstance.get(`${path}`, { headers: headers }).then((response) => {
            return response;
        }).catch(err =>{
            console.log(err, 'filter errror2')
        })
    }
   
}

export function applyFilters(enquiryId, filters, sorts, previousPolicy, enquiry, refUrl) {
    let headers = {...(getRequestHeaders())};
    if (refUrl && headers) {
      headers.refererUrl = refUrl;
    }
    let path = Configs.BASE_URL + '/user/filters';

    if (enquiry.countryProductId == COUNTRY_PRODUCT_IDS.PRODUCT_ID_1 && enquiry && filters?.length && !previousPolicy) {
        //filterSortMasterId 5 is of Car Value
        let enquiryFilter = enquiry?.filters?.find(filter => filter.filterSortMasterId == 5);
        let userAppliedFilter = filters?.find(filter => filter.filterSortMasterId == 5);
        let isSameIDv = enquiryFilter?.filterSortMasterValue == 'SUM_ASSURED' ? enquiryFilter?.values?.[0] == userAppliedFilter?.values?.[0] : false;
        if (isSameIDv) {
            filters = filters.filter(filterObj => filterObj.filterSortMasterId != 5)
        }
    }
    let data = {
        "enquiryId": enquiryId,
        "filters": filters,
        "sorts": sorts
    }
    if (enquiry.countryProductId == COUNTRY_PRODUCT_IDS.PRODUCT_ID_1) {
        data['previousPolicyIdvDD'] = previousPolicy ? Number(Math.floor(previousPolicy)) : 0;
    }

    return Service.getInstance.post(`${path}`, data, { headers: headers }).then((response) => {
        return response
    }).catch(err => console.log(err))
}

/**
 * Save filters and sorts
 * @param {*} filters
 * @param {*} sorts
 */
export function saveFiltersSort(filters, sorts) {
    return {
        type: SAVE_FILTERS_SORTS,
        payload: {
            filters,
            sorts,
        },
    };
};

/**
 * Save filters list data to store
 * @param {data} filtersData 
 */
export function setFiltersData(filtersData) {
    return {
        type: GET_FILTERS,
        payload: filtersData
    }
}

/**
 * Get add ons master data
 * @param {*} path 
 * @param {*} countryproductid 
 */
export function getAddOns(path, countryProductId, refUrl) {
    let headers = {...(getRequestHeaders())};
    if (refUrl && headers) {
      headers.refererUrl = refUrl;
    }
    headers.countryProductId = countryProductId;
    return Service.getInstance.get(`${path}`, { headers: headers }).then((response) => {
        return response;
    }).catch(err => console.log(err))
}

/**
 * submitAddOnsAPI master data
 * @param {*} path 
 * @param {*} countryproductid 
 */
export function submitAddOnsAPI(enquiryId, addOns, countryProductId, refUrl) {
    let headers = {...(getRequestHeaders())};
    if (refUrl && headers) {
      headers.refererUrl = refUrl;
    }
    headers.countryProductId = countryProductId;
    let path = Configs.BASE_URL + '/user/addons';
    const data = {
        enquiryId: enquiryId,
        ...addOns,
    };
    return Service.getInstance.post(`${path}`, data, { headers: headers }).then((response) => {
        return response;
    }).catch(err => console.log(err))
}

// export function addRemovePlans(params) {
//     let path =  config.api.base_url+'user/shortlist_plan';
//     let headers = getRequestHeaders();
//     return Service.getInstance.post(`${path}`,params,{headers: headers}).then((response)=>{
//         return response.data
//     }).catch(err =>console.log(err))
// }


// export function getShortlistedPlans(params) {
//     let path =  config.api.base_url+'user/get_shortlist_plan';
//     let headers = getRequestHeaders();
//     return Service.getInstance.post(`${path}`,params,{headers: headers}).then((response)=>{
//         return response.data
//     }).catch(err =>console.log(err))
// }
