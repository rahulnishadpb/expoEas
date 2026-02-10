import { getAllActivePlanDetails, getAllFeatures, getAllNetworkHospitals, getBannerDetailsApi, getHealthPremiumIncrease, getPlanOffers } from "../../v2/quotesV2/api/quoteApiCall";
import { 
    SET_ENQUIRIES,
    SET_QUOTES,
    UPDATE_QUOTES,
    SHOW_HIDE_DETAILS,
    SET_ADD_ONS,
    TOGGLER_CARVALUE,
    SET_FILTERS,
    SET_HEALTH_PLAN_OFFERS,
    SET_HEALTH_FEATURES,
    SET_HEALTH_NETWORK_HOSPITALS,
    SET_HEALTH_COVERAGE_TYPE,
    SET_HEALTH_PREMIUM_INCREASE,
    SET_HEALTH_ACTIVE_PLAN_DETAILS,
    SET_SELECTED_TAB,
    SET_QUOTES_COUNT,
    SET_IP_DATA,
    SET_HOSPITAL_SELECTED_DATA,
    SET_QUE_POPUP_STATUS,
    SET_SHOW_USD,
    SET_SHOW_USER_DETAILS,
    SET_SHOW_COMPARE_POPUP,
    SET_COMPARE_PLANS,
    SET_SHOW_CLICKED_DETAILS,
    SET_SHORTLISTED_PLANS,
    SET_SHOW_SHORTLIST,
    SET_SHOW_RETURN_SELECTION_POPUP,
    SET_VERIFY_DEVICE_DATA,
    SET_BANNER_DETAILS,
    SET_PAGE_DETAILS,
    CLEAR_QUOTES_PAGE,
    SET_HEALTH_COPAYMENT_DATA
} from "./actionConstants";


export function setEnquiries(enquiries) {
    return {
        type: SET_ENQUIRIES,
        enquiries: enquiries
    }
}

export function setQuotes(quotes) {
    return {
        type: SET_QUOTES,
        quotes: quotes
    }
}

export function updateQuotesData(updatedQuotes, callback, planData) {
    return {
        type: UPDATE_QUOTES,
        updatedQuotes,
        callback,
        planData
    }
}

export function showHideDetails(planId, index, isRenewal = '') {
    return {
        type: SHOW_HIDE_DETAILS,
        planId: planId,
        index: index,
        isRenewal: isRenewal
    }
}

export function setAddOns(addOns) {
    return {
        type: SET_ADD_ONS,
        payload: addOns
    }
}

export function togglerCarValue(toggleCarValue) {
    return {
        type: TOGGLER_CARVALUE,
        payload: toggleCarValue
    }
}

export function setQuoteFilter(filter, filterSortMasterId) {
    return {
        type: SET_FILTERS,
        payload: {
            filter: filter,
            filterSortMasterId: filterSortMasterId,
        }
    }
}

export function getHealthMasters(body, refUrl) {
    return dispatch => {
        getPlanOffers(body, refUrl).then((response) => {
            if (response) {
                dispatch(setHealthMasters(SET_HEALTH_PLAN_OFFERS, response));
            }
        });
        getAllFeatures(body, refUrl).then((response) => {
            if (response) {
                dispatch(setHealthMasters(SET_HEALTH_FEATURES, response));
            }
        });

        getAllNetworkHospitals(body, refUrl).then((response) => {
            if (response) {
                dispatch(setHealthMasters(SET_HEALTH_NETWORK_HOSPITALS, response));
            }
        });
        getHealthPremiumIncrease(refUrl).then((response) => {
            if (response) {
                dispatch(setHealthMasters(SET_HEALTH_PREMIUM_INCREASE, response));
            }
        });
        getAllActivePlanDetails(body, refUrl).then((response) => {
            if(response) {
                dispatch(setHealthMasters(SET_HEALTH_ACTIVE_PLAN_DETAILS, response));
            }
        })
    }
}

export function setHealthCoverageType(coverageTypeData) {
    const type = SET_HEALTH_COVERAGE_TYPE;
    return setHealthMasters(type, coverageTypeData);
}

function setHealthMasters(type, value) {
    return {
        type: type,
        payload: value
    }
}

export function setSelectedTab(selectedTab) {
    return {
        type: SET_SELECTED_TAB,
        payload: selectedTab
    }
}

export function setQuotesCount(quotesCount) {
    return {
        type: SET_QUOTES_COUNT,
        payload: quotesCount
    }
}
export function setIpData(ipData) {
    return {
        type: SET_IP_DATA,
        payload: ipData
    }
}

export function setHospitalSelectedData(hospitalSelectedData) {
    return {
        type: SET_HOSPITAL_SELECTED_DATA,
        payload: hospitalSelectedData
    }
}

export function setQuestionPopupStatus(status) {
    return {
        type: SET_QUE_POPUP_STATUS,
        payload: status
    }
}

export function setUsdStatus(status) {
    return {
        type: SET_SHOW_USD,
        payload: status
    }
}

export function setShowUserDetails(status) {
    return {
        type: SET_SHOW_USER_DETAILS,
        payload: status
    }
}

export function setShowComparePopup(status) {
    return {
        type: SET_SHOW_COMPARE_POPUP,
        payload: status
    }
}

export function setComparePlans(plans) {
    return {
        type: SET_COMPARE_PLANS,
        payload: plans
    }
}
export function setShowClickedDetails(status) {
    return {
        type: SET_SHOW_CLICKED_DETAILS,
        payload: status
    }
}

export function setShortlistedPlans(plans) {
    return {
        type: SET_SHORTLISTED_PLANS,
        payload: plans
    }
}

export function setShowShortlistedPlans() {
    return {
        type: SET_SHOW_SHORTLIST
    }
}

export function setReturnSelectPopupStatus(status) {
    return {
        type: SET_SHOW_RETURN_SELECTION_POPUP,
        payload: status
    }
}

export function setVerifyDeviceData(data) {
    return {
        type: SET_VERIFY_DEVICE_DATA,
        payload: data
    }
}

function setBannerDetails(value) {
    return {
        type: SET_BANNER_DETAILS,
        payload: value
    }
}
export function getBannerDetails(body, refUrl) {
    return dispatch => {
        getBannerDetailsApi(body, refUrl).then((response) => {
            if (response) {
                dispatch(setBannerDetails(response));
            }
        });
    }
}

export function setPageDetails(pageDetails) { 
    return {
        type: SET_PAGE_DETAILS,
        payload: pageDetails
    }
}

export function clearQuotesPage() {
    return {
        type: CLEAR_QUOTES_PAGE
    }
}

export function setHealthCopaymentData(copaymentData) {
    return {
        type: SET_HEALTH_COPAYMENT_DATA,
        payload: copaymentData
    }
}
