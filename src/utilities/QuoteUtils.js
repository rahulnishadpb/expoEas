import Configs from "../api/Configs";
import { COUNTRY_PRODUCT_IDS, RENEWAL_CASE } from "./Constants";
import Icons from "./IconsV2";
import ValidationUtils from "./ValidationUtils";

export const cdnImage = {
  FILTERS: Icons.IC_DOWNLOAD,
  PHONE: Icons.IC_PHONE,
  WHATSAPP: Icons.IC_WHATSAPP,
  SLIDERS: `${Configs.CDN_URL}/pbuae/images/slidders-icon.svg`,
  CLAIM_BANNER: `${Configs.CDN_URL}/pbuae/images/claim-banner-icon.png`,
  LOWEST_PRICE: `${Configs.CDN_URL}/pbuae/images/pb-adv-lowest-price.png`,
  EXPERT_ADVICE: `${Configs.CDN_URL}/pbuae/images/pb-adv-expert-advice.png`,
  CLAIMS_ASSISTANCE: `${Configs.CDN_URL}/pbuae/images/pb-adv-claims-assistance.png`,
  EASY_REFUNDS: `${Configs.CDN_URL}/pbuae/images/pb-adv-easy-refunds.png`,
  EXCITING_REWARDS: `${Configs.CDN_URL}/pbuae/images/pb-adv-exiting-rewards.png`,
}

export const investmentAmountvalidationRules = {
  12: {
      min: 100,
      max: 5000000,
      errorMessage: 'Amount between AED 100 to AED 5,000,000',
  },
  1: {
      min: 1000,
      max: 5000000,
      errorMessage: 'Amount between AED 1,000 to AED 5,000,000',
  },
  2: {
      min: 500,
      max: 5000000,
      errorMessage: 'Amount between AED 500 to AED 5,000,000',
  },
  4: {
      min: 250,
      max: 5000000,
      errorMessage: 'Amount between AED 250 to AED 5,000,000',
  },
  20: {
      min: 1000,
      max: 5000000,
      errorMessage: 'Amount between AED 1,000 to AED 5,000,000',
  },
};

export const frequencyOptions = [
  { name: "Year", label: "Yearly", id: 1 },
  { name: "Month", label: "Monthly", id: 12 },
  { name: "Half-Year", label: "Half Yearly", id: 2 },
  { name: "Quater", label: "Quaterly", id: 4 },
  { name: "One-Time", label: "One Time", id: 20 },
]

export const getFilterJson = (enquiry)  => {
  return {
  5: [
      {
          filterSortMasterId: 5,
          filterIndex: 1,
          prefix: 'AED',
          default: "AED 2000000"
      },
      {
          filterSortMasterId: 4,
          filterIndex: 2,
          postfix: 'Years',
          default: "15 Years"
      }, 
      {
          filterSortMasterId: 9,
          filterIndex: 3,
          url: `${Configs.BASE_URL}/term/payment_mode/$enquiryId`,
          default: "Annually"
      },
      {
          filterSortMasterId: 0,
          filterIndex: 0,
          values: [
              {
                  filterSortMasterId: 7,
                  name: "Premium High to Low"
              },
              {
                  filterSortMasterId: 8,
                  name: "Premium Low to High"
              },
              {
                  filterSortMasterId: 24,
                  name: "Relevance"
              }
          ],
      },
  ],
  4: [
      {
          filterSortMasterId: 41,
          filterIndex: 0,
          prefix: "@",
          postfix: "%",
          default: "@8%"
      },
      {
          filterSortMasterId: 2,
          filterIndex: 1,
          url: `${Configs.BASE_URL}/investment/planTypes/$enquiryId`,
          default: "All"
      },
      {
          filterSortMasterId: 1,
          filterIndex: 3,
          url: `${Configs.BASE_URL}/investment/insurers/$enquiryId`,
          default: "All"
      },
  ],
  56: [
      {
          filterSortMasterId: 5,
          filterIndex: 1,
          prefix: 'AED',
          default: "AED 2000000"

      },
      {
          filterSortMasterId: 4,
          filterIndex: 2,
          postfix: 'Years',
          default: "15 Years"
      }, 
      {
          filterSortMasterId: 9,
          filterIndex: 3,
          url: `${Configs.BASE_URL}/term/payment_mode/$enquiryId`,
          default: "Annually"
      },
  ],
  58: [
      {
          filterSortMasterId: 5,
          filterIndex: 1,
          prefix: 'AED',
          default: `AED ${ValidationUtils.addCommaInString(enquiry?.basicIncome)}`,
          title: 'Basic Income'
      },
      {
          filterSortMasterId: 4,
          filterIndex: 2,
          postfix: 'Year',
          default: "1 Year"
      }, 
      {
          filterSortMasterId: 9,
          filterIndex: 3,
          url: `${Configs.BASE_URL}/term/payment_mode/$enquiryId`,
          default: "Annually"
      },
  ]
  };
}

export const filterDefaultData = {5: [
  {
      "filterSortMasterId": 4,
      "values": [
          "15"
      ]
  },
  {
      "filterSortMasterId": 5,
      "values": [
          "2000000"
      ]
  },
  {
      "filterSortMasterId": 9,
      "values": [
          "1"
      ]
  },
],
4: [
  {
      "filterSortMasterId": 41,
      "values": [
          "8"
      ]
  },
],
56: [
  {
      "filterSortMasterId": 4,
      "values": [
          "15"
      ]
  },
  {
      "filterSortMasterId": 5,
      "values": [
          "2000000"
      ]
  },
  {
      "filterSortMasterId": 9,
      "values": [
          "1"
      ]
  },
],
1: [
  {
      "filterSortMasterId": 5,
      "values": [
          "141000"
      ]
  },
],
  
58: [
  {
      "filterSortMasterId": 4,
      "values": [
          "1"
      ]
  },
  {
      "filterSortMasterId": 5,
      "values": [
          "10000"
      ]
  },
  {
      "filterSortMasterId": 9,
      "values": [
          "1"
      ]
  },
],
}

export const sortDefaultData = {
  5: [
      {
          "filterSortMasterId": 24,
          "value": ""
      },
  ],
  
}

export const COMPARE_PLANS_LIMIT_CONFIG = {
  [COUNTRY_PRODUCT_IDS.PRODUCT_ID_2]: 3,
  BANKING_PRODUCT: 3,
  DEFAULT: 5,
  get: function(productId) {
      return this[productId] || this.DEFAULT
  }
}

export const toolTipText = {
    HAYAH_TOOLTIP_TEXT: "Investment strategy is the strategic allocation of the investement amount among funds basis on user's risk appetite.",
    OTHER_TOOLTIP_TEXT2: "This is as per the regulated growth however historical performance may vary.",
}

export const CAR_BANNER_IMAGE = {
    mwebImg: 'https://cdn.policybazaar.ae/tnc/common/Group-1321328738_1758793788997.png',
    link: 'https://cdn.policybazaar.ae/tnc/term/Accident_Free_PDF_Cover_v3_(3)_1759227053421.jpg',
    img: 'https://cdn.policybazaar.ae/tnc/common/Group-1321328854_1758793798560.png'
}

export const CAR_BANNER_MAKE_MODEL_ID = {
  makeId: [35, 89, 101, 46, 60, 68, 40],
  modelId: [1213, 84, 265, 266, 267, 268, 269, 270, 222, 258],
};

export const getAdvantageList = {
    [COUNTRY_PRODUCT_IDS.PRODUCT_ID_1] : [
    { title: '12+ FREE Car Washes' },
    { title: 'Up to AED 1000 waiver on excess amount' },
    { title: 'Up to 20% OFF Car Repairs' },
    { title: 'Up to 50% OFF Car Servicing' },
    { title: '40% OFF Car Registration Readiness Package' },
    { 
      title: 'AED 5000+ in dining, shopping, and travel benefits across the UAE', 
      subtitle: 'Drive worry-free with exclusive perks!' 
    }
  ],
  carRenewal: [
    { title: 'Get 12 Free Car washes' },
    { title: 'Up to AED 1000 waiver on excess amount' },
    { title: 'Up to 20% OFF Car Repairs' },
    { title: 'Up to 50% OFF Car Servicing' },
    { title: 'AED 5000+ in dining, shopping, and travel benefits across the UAE' },
    { title: 'Up to 20% off on car repairs' }
  ]
}

export const getPBAdvantageHeader =  {
   [COUNTRY_PRODUCT_IDS.PRODUCT_ID_1]: 'Get More with Your <br /> Car Insurance! With Every Policy, Enjoy:',
   carRenewal: 'Renew today to get PB advantage offers'
}

export const UTM_SOURCE_NOT_SHOW_BANNER = ['pbcars24', 'OfflineAffiliate', 'Renewal_CJ', 'Renewal_Cars24', 'PBFintech'];

export const CAR_SIDE_BANNER_COUNTRIES = [123, 52, 14, 158, 53, 84, 153, 92, 112, 78, 25];
export const isCarRenewalCase = (enquiry) => {
    if (enquiry && enquiry.countryProductId !== COUNTRY_PRODUCT_IDS.PRODUCT_ID_1) {
        return false;
    }

    if (enquiry && (enquiry.renewalCase === RENEWAL_CASE.GREEN || enquiry.renewalCase === RENEWAL_CASE.AMBER)) {
        return true;
    }

    return false;
}

export const findEnquiry = (enquiriesData, enquiryId) => {
    return enquiriesData?.find((enquiry) => enquiry?.enquiryId === enquiryId);
}

export const roundOff = (value) => {
    return Math.round(value);
}

export const isPremiumSame = (updatedPremium, quote) => {

    const updatedDiscountedPremium = updatedPremium?.discountedPremium?.id || 0;
    const updatedTax = updatedPremium?.tax?.id || 0;
    const quoteDiscountedPremium = quote?.discountedPremium?.id || 0;
    const quoteTax = quote?.tax?.id || 0;

    const updatedPremiumTotal = roundOff(updatedDiscountedPremium + updatedTax);
    const quoteTotal = roundOff(quoteDiscountedPremium + quoteTax);

    return updatedPremiumTotal === quoteTotal;
};

export const updateQuote = (quoteData, updatedPremium, callback, planData) => {
    if (quoteData?.planId === planData?.planId) {
        const isSame = isPremiumSame(updatedPremium, planData);
        if (callback && typeof callback === 'function') {
            callback({
                isSame,
                newRate: roundOff(planData?.discountedPremium?.id + planData?.tax?.id)?.toFixed(0),
                unit: planData?.discountedPremium?.unit,
                updatedIdv: updatedPremium?.updateIdv || updatedPremium?.updatedIdv
            });
        }
        return {
            ...quoteData,
            basicPremium: updatedPremium?.basicPremium,
            discountedPremium: updatedPremium?.discountedPremium,
            payableAmount: updatedPremium?.payableAmount,
            tax: updatedPremium?.tax,
            // addons: updatedPremium?.addons
        };
    } else {
        return quoteData;
    }
};

export const removeNonWordCharacter = (value) => {
    return value?.replaceAll(/\W/g, "");
  }
  export const isPriceOnRequest = (enquiry, quote) =>{
    const previousInsurerQuote =
      enquiry?.previousInsurer?.id === quote?.providerId;
    if (
      enquiry &&
      (enquiry?.isIllnessMedicalCondition?.id === 1 || previousInsurerQuote)
    ) {
      return true;
    }
  }

export const formatIncome = (value, saparator = ',', regex = /\B(?=(\d{3})+(?!\d))/g) => {
    return value?.toString()?.replace(regex, saparator);
}

export const isReferralCase = (
    showPriceOnRequest,
    isExternalIp,
    quote,
    oman_provider
) => {
    return (
        ((showPriceOnRequest && !isExternalIp) || !showPriceOnRequest) &&
        !quote.isPaymentEnabled &&
        quote.providerId !== oman_provider
    );
}
/**
 * @desc searchingForMemberPremium searched when typed MemberPremium at searchbar..
 * @param {object} data
 * @param {RegExp} regex
 * @param {string}  searchText
 * @return {boolean}
 */
export const searchingForMemberPremium = (data, regex, searchText) => {
    let memberPremiumText = removeNonWordCharacter(searchText);
    if (memberPremiumText.match(regex) && data?.membersBreakup?.length > 1)
        return true;
}

/**
 * @desc searchInReferralCase searched when typed referralCase.
 * @param {object} data
 * @param {RegExp} regex
 * @param {string}  searchText
 * @param {boolean} isExternalIp
 * @param {object} enquiries
 * @return {boolean}
 */
export const searchInReferralCase = (
    data,
    regex,
    searchText,
    isExternalIp,
    enquiries
) => {
    let showPriceOnRequest = isPriceOnRequest(enquiries, data);
    const showReferralMsg = isReferralCase(showPriceOnRequest, isExternalIp, data, OMAN_PROVIDER);
    let referralText = removeNonWordCharacter(searchText);
    if (referralText.match(regex) && showReferralMsg) return true;
}
/**
 * @desc searchInFeaturesAndOffers searched in offer.
 * @param {Array} offers
 * @param {RegExp} regex
 * @param {string} searchText
 * @return {boolean}
 */
export const searchInFeaturesAndOffers = (offers, regex, searchText) => {
    return offers?.some((offer) => {
        let makingData = "";
        if (offer?.name && offer?.description) {
            makingData = offer.name + offer.description;
        }
        const searchInFeatures =
            makingData && removeNonWordCharacter(makingData);
        // checking if searchText is number
        if (/^\d+$/.test(searchText)) {
            let matchedNumbers = searchInFeatures.match(/\d+/g); // find all the number in string.
            if (matchedNumbers) {
                let matchFound = matchedNumbers.some(function (matchedNumber) {
                    return matchedNumber === searchText;
                });

                if (matchFound) {
                    return true;
                }
            }
        } else {
            if (searchInFeatures.match(regex)) {
                return true;
            }
        }
    });
}

export const searchInCompleteFeatures = (features, regex, searchText) => {
    return features?.some((feature) => {
        let makingData = "";
        if (feature?.title) {
            makingData = feature.title;
        }
        const searchInFeatures =
            makingData && removeNonWordCharacter(makingData);
        // checking if searchText is number
        if (/^\d+$/.test(searchText)) {
            let matchedNumbers = searchInFeatures.match(/\d+/g); // find all the number in string.
            if (matchedNumbers) {
                let matchFound = matchedNumbers.some(function (matchedNumber) {
                    return matchedNumber === searchText;
                });

                if (matchFound) {
                    return true;
                }
            }
        } else {
            if (searchInFeatures.match(regex)) {
                return true;
            }
        }
    });
}
/**
 * @desc searchInLimits here we looped over limits, and removed special-character from id value and  name
 * matches it with searchText.
 * @param {array} limits
 * @param {RegExp} regex
 * @param {string} searchText
 * @return {boolean} `
 */
export const searchInLimits = (limits, regex, searchText) => {
    return limits.some((limit) => {
        const limitName = removeNonWordCharacter(limit.name);
        if (limitName.match(regex)) {
            return true;
        }
        const limitId = removeNonWordCharacter(searchText);
        const limitValue = removeNonWordCharacter(limit.value);
        if (limitId === limit.id) {
            return true;
        }
        if (limitValue === searchText) {
            return true;
        }

        return false;
    });
}

/**
 * @desc searchingConstantText here we made array of constant text which is present in all quoteCards so here if search text is
 * present in array we are showing all quotes
 * @param {RegExp} regex
 */
export const searchingConstantText = (regex) => {
    let staticText = [
        "Network",
        "Network List",
        "Diagnosis",
        "Physician Consultation",
        "Pharmacy",
        "Physiotherapy",
        "Plan Details",
        "Add to Compare",
        "Shortlist",
    ];
    let searchingText = staticText.some(function (item) {
        return removeNonWordCharacter(item).match(regex) !== null;
    });
    return searchingText;
}
/**
 * @desc searchInCo_paymentValue searches in date coPaymentGroupName we get  in quote object.
 * @param {string} coPaymentGrpName
 * @param {string} searchText
 */
export const searchInCo_paymentValue = (coPaymentGrpName, searchText) => {
    return (
        coPaymentGrpName &&
        coPaymentGrpName
            .replace(/\s/g, "")
            .toLowerCase()
            .match(searchText.replace(/\s/g, "").toLowerCase())
    );
}
/**
 * @desc searchInNetworkFeatures searches network title  we get  in quote object.
 * @param {string} network
 * @param {RegExp} regex
 */
export const searchInNetworkFeatures = (network, regex) => {
    return network && removeNonWordCharacter(network).match(regex);
}

export const searchingInQuotes = (data, searchText, countryProductId, isExternalIp, enquiries) => {
    const SEARCH_REFERRAL_CASE = "Referral Case";
    const SEARCH_MEMBER_PREMIUM = "Member Premium";

    let updatedSearchText = removeNonWordCharacter(searchText);
    if (!updatedSearchText) return true;
    const regex = new RegExp(updatedSearchText, "gi");
    const isSearchInPlanName = removeNonWordCharacter(data.planName)?.match(regex);
    const isSearchInProviderName = removeNonWordCharacter(data.providerName)?.match(regex);
    if (isSearchInPlanName || isSearchInProviderName) return true;
    if (countryProductId === 3) {
        const searchPremium = removeNonWordCharacter(searchText) === Math.round(data?.basicPremium?.id).toString();
        if (searchPremium) return true;

        //if a search text is from array mentioned in given function, will show all quotes.
        if (searchingConstantText(regex)) return true;
        // searching limit ------------------------------------------------------------------------
        if (searchInLimits(data?.limits, regex, updatedSearchText)) return true;
        //searches like 10%,20% (CoPaymentGrpName)-------------------------------------------------------------------------
        if (searchInCo_paymentValue(data.coPaymentGroupName, searchText)) return true;
        // searching network ------------------------------------------------------------------------
        if (searchInNetworkFeatures(data?.features?.[0]?.title, regex)) return true;
        // searching in featuresAndOffers--------------------------------------------------
        if (searchInFeaturesAndOffers(data.offers, regex, updatedSearchText)) return true;
        // searching Referral--------------------------
        if (searchInReferralCase(data, regex, SEARCH_REFERRAL_CASE, isExternalIp, enquiries?.[0])) return true;
        //searching MemberPremium-----------------------------
        if (searchingForMemberPremium(data, regex, SEARCH_MEMBER_PREMIUM)) return true;

        return false;
    } else if (countryProductId === 7) {
        if (searchInCompleteFeatures(data?.features, regex)) return true;
    }
}

export const getBannerData = ( quotesLength, offset, showShortlistedPlans, productId, enquiry, index ) => {
    const isUtmSourcePresent = !UTM_SOURCE_NOT_SHOW_BANNER.includes(enquiry?.utmSource);
    const isMakeIdPresent =  CAR_BANNER_MAKE_MODEL_ID.makeId.includes(enquiry?.makeId?.id);
    const isModelIdPresent =  CAR_BANNER_MAKE_MODEL_ID.modelId.includes(enquiry?.modelId?.id);
    const showTermBanner = productId == 5 && !showShortlistedPlans && (
      quotesLength >= 3 && offset === 1
      || quotesLength === 2 && offset === 0
      || quotesLength === 1 && offset === 0
    );
  
    const showClaimsBanner = !showShortlistedPlans && [2, 5, 56].includes(productId) &&
      (
        quotesLength >= 3 && offset === 2
        || quotesLength === 2 && offset === 1
        || quotesLength === 1 && offset === 0
      );
    const showCrossSellBanner = !showShortlistedPlans && ( offset === 0 ) && (productId == COUNTRY_PRODUCT_IDS.PRODUCT_ID_5 || productId == COUNTRY_PRODUCT_IDS.PRODUCT_ID_4);
    const showFrequentlyAskedQue = productId == COUNTRY_PRODUCT_IDS.PRODUCT_ID_2 && !showShortlistedPlans && offset === 1;
    const showChassisDetails = productId === COUNTRY_PRODUCT_IDS.PRODUCT_ID_1 && !enquiry?.chassisNumber && index === 0;
    const showCarBanner = productId === COUNTRY_PRODUCT_IDS.PRODUCT_ID_1 && (isMakeIdPresent || isModelIdPresent) && isUtmSourcePresent && index == 0;  
    return { showTermBanner, showClaimsBanner, showCrossSellBanner, showFrequentlyAskedQue, showChassisDetails, showCarBanner }
  }


export const handleRecommendedPlans = (quotes, enquiry) => {
    let renewalCarQuote = [];
    let renewalCarQuotePlanId = [];
    let renewalCarQuoteBottom = [];
    let renewalCarQuoteBottomPlanId = [];
    if (quotes?.length) {
      const isNonGcc = enquiry?.isModified?.id === 1;
      quotes.forEach((item) => {
        if (item.isRenewal) {
          if ([21, 2, 4 ,7 , 5].includes(item.providerId)) {
            renewalCarQuote.unshift(item);
            renewalCarQuotePlanId.unshift(item.planId);
          } else {
            renewalCarQuoteBottom.unshift(item);
            renewalCarQuoteBottomPlanId.unshift(item.planId);
          }
        }
         if (
          ( !item.isRenewal &&
            item.providerId === 81 &&
            !( item.planId == 1155 || item.planId == 1154 || item.planId == 879 )
          ) ||
          ( isNonGcc &&
            item.providerId === 2 &&
            ( item.planId == 1228 || item.planId == 1286 || item.planId === 926 ) )
        ) {
          renewalCarQuotePlanId.push(item.planId);
          renewalCarQuote.push(item);
        }
      });
      renewalCarQuote.push(...renewalCarQuoteBottom);
      renewalCarQuotePlanId.push(...renewalCarQuoteBottomPlanId);
    }
    renewalCarQuote = [...new Set(renewalCarQuote)].map(renewalQuote => {
      return {
        ...renewalQuote,
        isRecommended: true,
      }
    });
    return { renewalCarQuote, renewalCarQuotePlanId };
};

export const checkIsRenwalCardPresent = (quotes) => {
    const renewalQuote = quotes?.find((quote) =>
      quote?.isRenewal
    );
    return renewalQuote;
  }

  export const checkIsRenewal = (offers) =>{
    const previousInsurerOffer = offers?.find((offer) =>
      offer?.description?.includes("Previous Insurer")
    );
    return previousInsurerOffer
      ? previousInsurerOffer.providerId !== 81
      : false;
  }

  export const flatData = (data) => {
    let _data =
      data?.length &&
      data.reduce((accumulator, current) => {
        return accumulator.concat(current.quotes);
      }, []);
    return _data;
  }

export const getDynamicQuotes = (initialActiveTab, quotesData) => {
    const TPL = "Third Party Only Plans";
    const COMP = "Comprehensive Plans";
    if (quotesData?.length == 0) {
      return [];
    }
    let titleToMatch;
    if (initialActiveTab === 1) {
      titleToMatch = TPL;
    } else if (initialActiveTab === 2) {
      titleToMatch = COMP;
    }
    if (initialActiveTab === 3) {
      quotesData.forEach(planGroup => {
        const normalizedTitle = planGroup?.title?.includes("Third Party")
          ? "Third Party" : planGroup?.title?.includes("Comprehensive") ?
          "Comprehensive" : null;

        planGroup?.quotes?.forEach(quote => {
          quote.title = normalizedTitle;
        });
      });
      let quotes = flatData(quotesData);
      // Sort the quotes array, moving items with referral to the end
      quotes?.length > 1 &&
        quotes.sort((a, b) => {
          const isAReferral =
            (a.referral &&
              (a.referral.isReferral || a.referral.isReferral === 1)) ||
            a?.showPriceOnRequest;
          const isBReferral =
            (b.referral &&
              (b.referral.isReferral || b.referral.isReferral === 1)) ||
            a?.showPriceOnRequest;

          if (isAReferral && !isBReferral) {
            return 1; // Move a to the end
          } else if (!isAReferral && isBReferral) {
            return -1; // Move b to the end
          } else {
            return 0;
          }
        });
      let isRenwalCardPresent = checkIsRenwalCardPresent(quotes);
      if (!isRenwalCardPresent) {
        quotes = quotes?.map((quote) => {
          return {
            ...quote,
            isRenewal: checkIsRenewal(quote?.offers),
          };
        }); 
      }
    
      const newQuotes = [{ quotes }];
      return newQuotes;
    }

    // Find the quotesData entry with the matching title
    const matchingData = quotesData?.find(
      (data) => data.title === titleToMatch
    );
    if (matchingData) {
      // Apply isRenewal logic to the quotes in matchingData
      let isRenwalCardPresent = checkIsRenwalCardPresent(matchingData.quotes);
      if (!isRenwalCardPresent) {
        matchingData.quotes = matchingData.quotes.map((quote) => {
          return { ...quote, isRenewal: checkIsRenewal(quote?.offers) };
        });
      }
     
      return [{ quotes: matchingData.quotes }];
    } else {
      return [];
    }
}

export const calculateToleranceBounds = (enquiry) =>{
    const targetValue = parseInt(enquiry?.filters?.[0]?.values?.[0]);
    const tolerancePercentage = 10;
    const lowerBound = targetValue * (1 - tolerancePercentage / 100);
    const upperBound = targetValue * (1 + tolerancePercentage / 100);
    return { lowerBound, upperBound };
}

  export const sortQuoteBasedOnBounds = (quote, enquiry, selectedTab) =>{
    const { lowerBound, upperBound } = calculateToleranceBounds(enquiry);
    const sortedValues = quote.slice().sort((a, b) => {
      const idvA = a.selection.cover;
      const idvB = b.selection.cover;
  
      const aHasPriority = selectedTab === 3 && a.priority !== null && a.priority !== undefined;
      const bHasPriority = selectedTab === 3 && b.priority !== null && b.priority !== undefined;
  
      const aIsWithinBounds = aHasPriority || (idvA >= lowerBound && idvA <= upperBound);
      const bIsWithinBounds = bHasPriority || (idvB >= lowerBound && idvB <= upperBound);
  
      a.isWithinBounds = aIsWithinBounds;
      b.isWithinBounds = bIsWithinBounds;

      const aPriority = aHasPriority ? a.priority : Infinity;
      const bPriority = bHasPriority ? b.priority : Infinity;
  
      // Step 1: Only check priority if selectedTab is 3
      if (selectedTab === 3 && aPriority !== bPriority) {
        return aPriority - bPriority;
      }
  
      // Step 2: Sort by bounds
      if (aIsWithinBounds && !bIsWithinBounds) return -1;
      if (!aIsWithinBounds && bIsWithinBounds) return 1;
  
      return 0;
    });
    
    return sortedValues;
  }

  export const addIdvTitlesToQuotes = (sortedValues) =>{
    // Add the 'isFirst' property to the first item and to the first 'false' isWithinBounds item
    let isFirstAdded = false; // first matched plan
    let isFirstFalseAdded = false; // first of not matched plan

    let keyToCheck = 'isWithinBounds';
    for (const value of sortedValues) {

      if (value.hasOwnProperty(keyToCheck) && !isFirstAdded && value.isWithinBounds) {
        value.isFirst = true;
        isFirstAdded = true;
      }
      if (value.hasOwnProperty(keyToCheck) && !isFirstFalseAdded && !value.isWithinBounds && !value.isRecommended) {
        value.isFirstFalse = true;
        isFirstFalseAdded = true;
      }

      if (isFirstAdded && isFirstFalseAdded) {
        break;
      }
    }

    return sortedValues;
 }

 export const countMatchesAndNotMatches = (sortedValues, enquiry) =>{
    const { lowerBound, upperBound } = calculateToleranceBounds(enquiry);
    let countMatchesToleranceBounds = 0;
    let countNotMatchesToleranceBounds = 0;

    sortedValues.forEach((value) => {
      const idvValue = value.selection.cover;
      if (idvValue >= lowerBound && idvValue <= upperBound) {
        countMatchesToleranceBounds++;
      } else {
        countNotMatchesToleranceBounds++;
      }
    });

    return { countMatchesToleranceBounds, countNotMatchesToleranceBounds };
  }

  export const mode = (array, idvSlider) =>{
    if (array?.length == 0) return null;
    array = array.map((arrayObj) => {
      return arrayObj?.selection.cover ? arrayObj?.selection.cover : null;
    });
    array = array.filter((arrayObj) => {
      return arrayObj ? true : false;
    });
    var modeMap = {};
    if (array?.length == 0) return null;

    var maxEl = array[0],
      maxCount = 1;
    for (var i = 0; i < array.length; i++) {
      var el = array[i];
      if (modeMap[el] == null) modeMap[el] = 1;
      else modeMap[el]++;
      if (modeMap[el] > maxCount) {
        maxEl = el;
        maxCount = modeMap[el];
      }
      if (modeMap[el] == maxCount && el > maxEl) {
        maxEl = el;
        maxCount = modeMap[el];
      }
    }
    let lastEle = idvSlider?.length ? idvSlider?.[idvSlider.length - 1] : null;
    if (lastEle && maxEl > lastEle?.id) {
      maxEl = lastEle.id;
    }
    return maxEl;
  }

  export const checkUtmCBDCrossSell = (source) => {
    return source?.indexOf("cross_sell") != -1 ? true : false;
  }

  export const updateQuotesBasedonAddons = (quotes, addonsLength, productId) =>{
    if (quotes?.length && productId === COUNTRY_PRODUCT_IDS.PRODUCT_ID_1 && addonsLength > 0) {
      // case of Plan(s) tailored to your search criteria
      // isWithinBounds = true
      // isFirst = true
  
      // case of Other exciting plan(s) similar to your search criteria
      // isWithinBounds = false
      // isFirstFalse = true
  
      const setWithinSelectedAddons = (quoteObj) => {
        let isWithinBounds = quoteObj.isWithinBounds;
        if (quoteObj.hasOwnProperty('isWithinBounds')) {
          isWithinBounds = quoteObj.isWithinBounds && (quoteObj.haveUserSelectedAddOns && quoteObj.numberOfUserSelectedAddons == addonsLength);
        } else {
          isWithinBounds = (quoteObj.haveUserSelectedAddOns && quoteObj.numberOfUserSelectedAddons == addonsLength);
        }
        return {
          ...quoteObj,
          isWithinBounds: isWithinBounds,
        }
      }
  
      const sortByWithinBounds = (a, b) => {
          const aIsWithinBounds = a.isWithinBounds;
          const bIsWithinBounds = b.isWithinBounds;
  
          if (aIsWithinBounds && !bIsWithinBounds) {
            return -1; // Move 'a' to the front
          } else if (!aIsWithinBounds && bIsWithinBounds) {
            return 1; // Move 'b' to the front
          } else {
            return 0; // No change in order
          }
        };
  
        let quo = quotes?.map(setWithinSelectedAddons);
        let sortedArray = quo?.slice().sort(sortByWithinBounds); 
        return sortedArray;
      }
      return quotes;
    }


export const calculateStrategy = (allocationStrategy, updatedYearWiseData) => {
    const SHOW_MORE_LENGTH = 2;
    if (updatedYearWiseData) {
        return updatedYearWiseData?.slice(0, SHOW_MORE_LENGTH);
    } else {
        return allocationStrategy?.slice(0, SHOW_MORE_LENGTH);
    }
};

export const getProductDetails = (isTermCriticalIllnessPlan) => {
  let countryProductId, utmTerm, utmCampaign;
  if (isTermCriticalIllnessPlan) {
    countryProductId = 56;
    utmTerm = 'Term';
    utmCampaign = 'critical_illness';
  } else {
    countryProductId = 53;
    utmTerm = 'Investment';
    utmCampaign = 'other_investment';
  }
  return { countryProductId, utmTerm, utmCampaign };
};

export const getCreateEnquiryParams = ( enquiry, userSelections, isInternalIp, utmTerm, utmCampaign, countryProductId ) => {
  const {
      name,
      mobileNumber,
      email,
      dateOfBirth,
      altMobileNumber,
      isWhatsappEnabled,
      enquiryId,
      sourceId,
      deviceId,
      visitId,
      gender,
      income,
      smoker,
      investmentAmount,
      investmentFrequency,
      investmentTerm,
      withdrawalTerm,
    } = enquiry;
    let params = {
      countryProductId: countryProductId,
      name: name,
      mobileNumber: mobileNumber,
      cachedEnquiryId: enquiryId,
      email: email,
      dateOfBirth: dateOfBirth,
      altMobileNumber: altMobileNumber,
      isWhatsappEnabled: isWhatsappEnabled,
      referenceId: enquiryId,
      sourceId: sourceId.id,
      deviceUuid: deviceId,
      utmSource: 'CrossSell',
      utmMedium: '',
      utmTerm: utmTerm,
      utmCampaign: utmCampaign,
      visitId: visitId,
      selections: userSelections,   
      income,
    };
    if (countryProductId == 56) {
      params = {
          ...params,
          gender: gender?.id,
          smoker: smoker?.id,
      }
    } else if (countryProductId == 54) {
      params = {
          ...params,
          investmentAmount: investmentAmount,
          investmentFrequency: investmentFrequency?.id,
          investmentTerm: investmentTerm?.id,
          withdrawalTerm: withdrawalTerm?.id,
      }
    }
    return params;
}

export const updateFilters = (filterSortMasterId, filters, updateFunc) => {
  let updatedGlobalFilter = [...filters];
  let filterExists = false;
  updatedGlobalFilter = updatedGlobalFilter.map(data => {
    if (data.filterSortMasterId === filterSortMasterId) {
      filterExists = true;
      return updateFunc(data);
    }
    return data;
  });
  if (!filterExists) {
    updatedGlobalFilter.push(updateFunc({ filterSortMasterId }));
  }
  return updatedGlobalFilter;
};

export const updateEnquiryFilters = (enquiries, enquiryId, updatedFilter, updateEnquiries) => {
  const updatedData = enquiries.map((enquiry) => {
    return enquiry.enquiryId === enquiryId
      ? {
          ...enquiry,
          filters: updatedFilter,
        }
      : enquiry;
  });
  updateEnquiries(updatedData);
};

export const getQuotesList = (quotesData) => {
  let quotes = [];
  if (quotesData) {
    quotesData.map((quote, index) => {
        if (quote.quotes) {
          quotes.push(...quote.quotes);
        } else {
          quotes.push(quote);
        }
    });
  }
  return quotes
}

export const searchIsPayTermAvailable = (quotesData) => {
  return quotesData?.[0]?.limitedPayDropDown?.length > 0 || false;
}


export const searchInsurer = (data, searchText) => {
  let updatedSearchText = removeNonWordCharacter(searchText);
  let updateData = removeNonWordCharacter(data?.name)
  if (!updatedSearchText) return true;
  const regex = new RegExp(updatedSearchText, "gi");
  if (updateData.match(regex)) return true;
  return false;
}

export const getAddonTextForDetail = (item, plan) => {
  let isIncluded = item?.is_included; 
  let addonItemText = "";
  if (
    item?.premium > 0 &&
    !isIncluded &&
    (item?.showPriceOnRequest || plan?.showPriceOnRequest)
  ) {
    addonItemText = `On Request`;
  } else if (!isIncluded && plan?.planId == "1641") {
    if (item?.is_selected) {
      addonItemText = "Included";
    } else {
      addonItemText = `On Request`;
    }
  } else if (isIncluded) {
    addonItemText = "Included";
  } else if (item?.premium == 0 && item?.showPriceOnRequest) {
    addonItemText = `On Request`;
  }
  return addonItemText;
}

export const isAdnicPlan = (quote) => {
  return (
    quote?.providerId == 70 &&
    (quote?.planId == 1601 ||
      quote?.planId == 1602 ||
      quote?.planId == 1603 ||
      quote?.planId == 1604)
  );
}

export const getIdv = (enquiry, filtersData) => {
  const CAR_VALUE = 5;

  const enquiryFilter = enquiry?.filters?.find(
    (item) => item?.filterSortMasterId === CAR_VALUE
  );

  function getValue(filtersDat) {
    const sortData = filtersDat?.find(
      (item) => item?.filterSortMasterId === CAR_VALUE
    );

    const idvfilterSortMasterValue = enquiryFilter?.filterSortMasterValue;
    if (idvfilterSortMasterValue == "SUM_ASSURED") {
      let currentYear = new Date().getFullYear();
      if (
        enquiry?.utmSource != "Renewal_CJ" &&
        enquiry?.modelYear?.id &&
        enquiry?.modelYear?.id <= currentYear - 3
      ) {
        const idvValue = enquiryFilter?.values?.[0];
        if (idvValue) {
          return Math.floor(idvValue)
            ?.toString()
            ?.replace(/(\d)(?=(\d\d\d)+(?!\d))/g, "$1,");
        }
      } else if (
        ValidationUtils.checkValueExists(sortData?.values?.recommendedIdv?.id)
      ) {
        return Math.floor(sortData?.values?.recommendedIdv?.id)
          ?.toString()
          ?.replace(/(\d)(?=(\d\d\d)+(?!\d))/g, "$1,");
      }
    } else {
      const idvValue = enquiryFilter?.values?.[0];
      if (idvValue) {
        return Math.floor(idvValue)
          ?.toString()
          ?.replace(/(\d)(?=(\d\d\d)+(?!\d))/g, "$1,");
      }
    }
  }
  let value = getValue(filtersData);
  return {
    carValue: value,
    uiValue: enquiryFilter?.values
      ? value
        ? `AED ${value}`
        : "Not Applicable"
      : "Fetching...",
  };
}

export const getRenewalQuotes = (quotes, countryProductId = 3) => {
  if (!quotes || countryProductId !== 3) return [];
  return quotes?.[0]?.renewalQuotes || [];
}

/**
 * Stack quotes by providerId
 * Groups quotes with the same providerId together, where:
 * - The first quote of each provider gets isStacked = true
 * - The first quote gets a stackQuotes array containing all other quotes from the same provider
 * - Only the first quote of each provider remains in the main array
 * 
 * @param {Array} quotesArray - Array of quote objects
 * @returns {Array} - Transformed array with stacked quotes
 */
export const stackQuotesByProvider = (quotesArray) => {
  if (!Array.isArray(quotesArray) || quotesArray.length === 0) {
    return quotesArray;
  }

  // Create a map to group quotes by providerId
  const providerMap = new Map();
  
  quotesArray.forEach((quote) => {
    const providerId = quote.providerId;
    
    if (!providerMap.has(providerId)) {
      providerMap.set(providerId, []);
    }
    
    providerMap.get(providerId).push(quote);
  });
  
  // Transform the grouped quotes
  const stackedQuotes = [];
  
  providerMap.forEach((quotes, providerId) => {
    if (quotes.length > 0) {
      // Take the first quote and add remaining quotes to stackQuotes
      const [firstQuote, ...remainingQuotes] = quotes;
      
      const transformedQuote = {
        ...firstQuote,
        isStacked: true,
        stackQuotes: remainingQuotes.length > 0 ? remainingQuotes : []
      };
      
      stackedQuotes.push(transformedQuote);
    }
  });
  
  return stackedQuotes;
}



  