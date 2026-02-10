import { cloneDeep } from 'lodash';
import { updateQuote } from '../../../utilities/QuoteUtils';
import {
  SET_ENQUIRY_ID,
  SET_COUNTRY_PRODUCT_ID,
  SET_ENQUIRIES,
  SET_QUOTES,
  UPDATE_QUOTES,
  SHOW_HIDE_DETAILS,
  SELECT_PLANS,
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
  SET_HEADER_DATA,
  SET_VERIFY_DEVICE_DATA,
  SET_BANNER_DETAILS,
  SET_PAGE_DETAILS,
  CLEAR_QUOTES_PAGE,
  SET_HEALTH_COPAYMENT_DATA,
} from '../actions/actionConstants'

const initialState = {
  enquiries: null,
  quotes: null,
  enquiryId: null,
  countryProductId: null,
  refUrl: null,
  detail: null,
  selectedPlans: null,
  addOns: [],
  toggleCarValue: false,
  quoteFilter: null,
  healthOffers: [],
  healthFeatures: [],
  healthNetworkHospitals: [],
  healthCoverageType: [],
  selectedTab: null,
  quotesCount: 0,
  ipData: [],
  hospitalSelectedData: [],
  healthPremiumIncrease: [],
  quePopupStatus: false,
  showInUsd: true,
  showUserDetails: false,
  clickedDetails: null,
  showComparePopup: false,
  comparePlans: [],
  isComparePopupVisible: false,
  shortlistPlans: new Map(),
  showShortlistedPlans: false,
  returnSelectPopupStatus: false,
  headerData: null,
  verifyDeviceData: null,
  bannerData: null,
  recommendationPlans: null,
  healthCopaymentData: null,
  pageDetails: null,
};

const quotesReducer = (state = initialState, action) => {
  switch (action.type) {
    case SET_ENQUIRY_ID:
      return {
        ...state,
        enquiryId: action.payload,
      };

    case SET_COUNTRY_PRODUCT_ID:
      return {
        ...state,
        countryProductId: action.payload,
      };

    case SET_ENQUIRIES:
      const { enquiries } = action;
      return {
        ...state,
        enquiries: enquiries ? cloneDeep(enquiries) : null
      }

    case SET_QUOTES:
      const { quotes } = action
      return {
        ...state,
        quotes: quotes ? cloneDeep(quotes) : []
      }

    case SHOW_HIDE_DETAILS:
      const { planId, index, isRenewal } = action
      return {
        ...state,
        detail: planId,
        index: index,
        isRenewal: isRenewal
      }

    case SELECT_PLANS:
      const { quote } = action
      return {
        ...state,
        selectedPlans: quote
      }

    case SET_ADD_ONS:
      return {
        ...state,
        addOns: action.payload,
      }

    case TOGGLER_CARVALUE:
      return {
        ...state,
        // toggleCarValue: !state.toggleCarValue
        toggleCarValue: action.payload,
      }

    case SET_FILTERS:
      const {
        filter,
        filterSortMasterId,
      } = action.payload;
      return {
        ...state,
        quoteFilter: filterSortMasterId ? {
          ...state.quoteFilter,
          [filterSortMasterId]: filter,
        } : null,
      }

    case SET_HEALTH_PLAN_OFFERS:
      return {
        ...state,
        healthOffers: action.payload,
      }

    case SET_HEALTH_FEATURES:
      return {
        ...state,
        healthFeatures: action.payload,
      }

    case SET_HEALTH_NETWORK_HOSPITALS:
      return {
        ...state,
        healthNetworkHospitals: action.payload,
      }

    case SET_HEALTH_PREMIUM_INCREASE:
      return {
        ...state,
        healthPremiumIncrease: action.payload,
      }

    case SET_HEALTH_COVERAGE_TYPE:
      return {
        ...state,
        healthCoverageType: action.payload
      }

    case SET_SELECTED_TAB:
      return {
        ...state,
        selectedTab: action.payload
      }

    case SET_QUOTES_COUNT:
      return {
        ...state,
        quotesCount: action.payload
      }

    case SET_IP_DATA:
      return {
        ...state,
        ipData: action.payload
      }

    case SET_HOSPITAL_SELECTED_DATA:
      return {
        ...state,
        hospitalSelectedData: action.payload
      }

    case SET_QUE_POPUP_STATUS:
      return {
        ...state,
        quePopupStatus: action.payload
      }

    case SET_SHOW_USD:
      return {
        ...state,
        showInUsd: action.payload
      }

    case SET_SHOW_USER_DETAILS:
      return {
        ...state,
        showUserDetails: action.payload
      }

    case SET_SHOW_CLICKED_DETAILS:
      return {
        ...state,
        clickedDetails: action.payload
      }

    case UPDATE_QUOTES:
      const { updatedQuotes, callback, planData } = action;
      // Create a deep copy of the quotes array to avoid mutations
      const currentQuotes = state.quotes ? cloneDeep(state.quotes) : [];
      const updatedQuotesData = currentQuotes?.[0]?.quotes?.map(quoteData =>
        updateQuote(quoteData, updatedQuotes, callback, planData)
      );

      return {
        ...state,
        quotes: cloneDeep([{ quotes: updatedQuotesData }]),
      }

    case SET_HEALTH_ACTIVE_PLAN_DETAILS:
      return {
        ...state,
        healthActivePlanDetails: action.payload,
      }

    case SET_SHOW_COMPARE_POPUP:
      return {
        ...state,
        showComparePopup: action.payload
      }

    case SET_COMPARE_PLANS:
      return {
        ...state,
        comparePlans: action.payload?.data ? [...action.payload.data] : [...state.comparePlans],
        isComparePopupVisible: action.payload?.isOpenPopup || false,
      }
    case SET_SHORTLISTED_PLANS:
      return {
        ...state,
        shortlistPlans: action.payload,
      }
    case SET_SHOW_SHORTLIST:
      return {
        ...state,
        showShortlistedPlans: action.payload !== undefined ? action.payload : !state.showShortlistedPlans,
      }

    case SET_SHOW_RETURN_SELECTION_POPUP:
      return {
        ...state,
        returnSelectPopupStatus: action.payload
      }
    case SET_HEADER_DATA:
      return {
        ...state,
        headerData: action.payload
      }
    case SET_VERIFY_DEVICE_DATA:
      return {
        ...state,
        verifyDeviceData: action.payload
      }
    case SET_BANNER_DETAILS:
      return {
        ...state,
        bannerData: action.payload
      }
    case SET_PAGE_DETAILS:
      return {
        ...state,
        enquiryId: action.payload?.enquiryId,
        countryProductId: action.payload?.countryProductId,
        refUrl: action.payload?.refUrl,
        pageDetails: action.payload
      }
    case SET_HEALTH_COPAYMENT_DATA:
      return {
        ...state,
        healthCopaymentData: action.payload
      }
    case CLEAR_QUOTES_PAGE:
      return {
        ...initialState,
      }

    default:
      return {
        ...state
      };
  }
};

export default quotesReducer;
