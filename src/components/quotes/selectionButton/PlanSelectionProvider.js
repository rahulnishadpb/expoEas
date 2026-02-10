import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { useSelector } from 'react-redux';
import { Linking, Alert } from 'react-native';
import { carJourneyUserSelection } from './SelectionHelperMethods.js';
import useToggle from '../../../hooks/useToggle.hook';
import Configs from '../../../api/Configs';
import { COUNTRY_PRODUCT_IDS, REDIRECT, POPUP } from '../../../utilities/Constants.js';
import ValidationUtils from '../../../utilities/ValidationUtils.js';
import { findEnquiry, getCreateEnquiryParams, getProductDetails } from '../../../utilities/QuoteUtils.js';
import URLUtils from '../../../utilities/URLUtils.js';
import { useNavigation } from '@react-navigation/native';
import { createEnquiry, updateEnquiry, userSelection } from '../../v2/quotesV2/api/quoteApiCall.js';

const SelectionContext = createContext({});
export const useSelectionContext = () => useContext(SelectionContext);

const PlanSelectionProvider = ({ children, quote, isViewPremium = false }) => {
    const { enquiryId, enquiries, countryProductId, ipData, refUrl } = useSelector(state => state.quotesReducer);
    const { isInternalIp } = ipData;
    const enquiry = findEnquiry(enquiries, enquiryId);
    const navigator = useNavigation();

    const [showInvestmentPopup, setShowInvestmentPopup] = useState(false);
    const [showExitPopup, setShowExitPopup] = useState(false);
    const [showApplyPopup, setShowApplyPopup] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [pospUploadAlert, setPospUploadAlert] = useState(null);
    const [showCreditCardPopup, setShowCreditCardPopup] = useState({ isVisible: false, resData: null });
    const [showPaymentFrequencyPopup, setShowPaymentFrequencyPopup] = useState(false);

    const popupPlanIds = [2018, 1597];
    const [showBorPopup, toggleShowBorPopup] = useToggle(false);

    const cleanPlan = useCallback((plan) => {
        const { membersData, members, ...rest } = plan;
        if ((quote?.copaymentGroupId || quote?.subTpaId) && countryProductId == COUNTRY_PRODUCT_IDS.PRODUCT_ID_3) {
            rest.planVariantId = quote.copaymentGroupId;
            rest.planSubVariantId = quote.subTpaId;
        }
        return rest;
    }, [quote?.copaymentGroupId, quote?.subTpaId]);

    const handleOtherInvestment = useCallback(async (userSelections, isTermCritical) => {
        const { countryProductId, utmTerm, utmCampaign } = getProductDetails(isTermCritical);
        const apiParams = getCreateEnquiryParams(enquiry, userSelections, isInternalIp, utmTerm, utmCampaign, countryProductId);
        const headers = { countryProductId: countryProductId, refUrl: refUrl };

        const response = await createEnquiry(apiParams, { enquiryId, type: 1, prequoteStep: 1 }, headers);
        const _url = response?.data?.next?.config?.url || response?.data?.next?.config;
        if (_url) {
            // Use React Native Linking for URL opening
            try {
                const supported = await Linking.canOpenURL(_url);
                if (supported) {
                    await Linking.openURL(_url);
                } else {
                    Alert.alert('Error', 'Cannot open this URL');
                }
            } catch (error) {
                Alert.alert('Error', 'Failed to open URL');
            }
        }
    }, [countryProductId, enquiry, isInternalIp, quote?.isCriticalIllnessPlan]);

    // const handleCreditCard = useCallback((resData, userSelections) => {
    //     const { next } = resData.data || {};
    //     const redirectionUrl = userSelections?.[0]?.redirectionUrl;
    //     if (ValidationUtils.checkValueExists(redirectionUrl)) {
    //         setShowCreditCardPopup({ isVisible: true, resData: next });
    //     } else {
    //         handleRedirect(next);
    //     }
    // }, []);

    const handleRedirect = useCallback(async (next) => {
        const url = next?.config?.url;
        if (url && url.includes(Configs.DOMAIN_URL)) {
            // Use React Navigation for internal navigation
            URLUtils.goToNext(navigator, next);
        } else if (url) {
            // Use React Native Linking for external URLs
            try {
                const supported = await Linking.canOpenURL(url);
                if (supported) {
                    await Linking.openURL(url);
                } else {
                    Alert.alert('Error', 'Cannot open this URL');
                }
            } catch (error) {
                Alert.alert('Error', 'Failed to open URL');
            }
        }
    }, [navigator]);

    const togglePospUploadAlert = useCallback((msg = null) => {
        // Note: Utils.stopScroll is not available in React Native
        // You may need to implement scroll control differently
        // For now, we'll just set the alert message
        setPospUploadAlert(msg || null);
    }, []);

    const toggleApplyPopup = (data = false) => {
        setShowApplyPopup(data);
    }

    const handleFrequencySelect = useCallback(async (selectedFrequency) => {
        // Update the enquiry with the new frequency
        if (enquiry && selectedFrequency) {
            let reqParams = {enquiryId: enquiryId,
                investmentFrequency: enquiry?.investmentFrequency?.id,
                investmentTerm: enquiry?.investmentTerm?.id,
                withdrawalTerm: enquiry?.withdrawalTerm?.id,
            }
            if(enquiry?.investmentFrequency?.id == 20) {
                reqParams = {...reqParams, investmentFrequency: selectedFrequency?.id, investmentTerm: 10, withdrawalTerm: 10}
            } 
            if(selectedFrequency?.id == 20) {
                reqParams = {...reqParams, investmentFrequency: selectedFrequency?.id, investmentTerm: 1, withdrawalTerm: 10}
            }
            try {
                await updateEnquiry(reqParams, refUrl, countryProductId);
            } catch (error) {
                console.error('Error updating enquiry:', error);
            }
            
            // Close the popup
            setShowPaymentFrequencyPopup(false);
            
            // Call the proceed handler again with the new frequency
            setTimeout(() => {
                callUserSelectionApi(true);
            }, 100);
        }
    }, [enquiry, enquiryId, callUserSelectionApi]);

    const toggleExitPopup = async (data = false) => {
        setShowExitPopup(data);

        if (!data) callUserSelectionApi();
    }

    const callUserSelectionApi = useCallback(async (isRedirect = true) => {
        if (!quote || !quote.selection) return;

        const { enquiryId } = enquiry;
        const selectionsObj = quote.selection;

        const userSelections = Array.isArray(selectionsObj)
            ? selectionsObj.map(cleanPlan)
            : [cleanPlan(selectionsObj)];
        const requestData = { selections: userSelections, enquiryId };

        try {
            setIsLoading(true);
            const res = await userSelection(requestData, refUrl);
            // if (countryProductId == COUNTRY_PRODUCT_IDS.PRODUCT_ID_CREDIT_CARDS) {
            //     handleCreditCard(res, userSelections);
            //     return;
            // }
            const isTermCriticalIllnessPlan = quote?.isCriticalIllnessPlan && countryProductId == COUNTRY_PRODUCT_IDS.PRODUCT_ID_5;

            if (res && isRedirect && !quote?.isOtherInvestment && !isTermCriticalIllnessPlan) {
                const { next } = res || {};
                if (next?.type === REDIRECT) {
                    handleRedirect(next);
                } else if (next?.type === POPUP) {
                    togglePospUploadAlert(next?.config?.message)
                }
            } else if (quote?.isOtherInvestment || isTermCriticalIllnessPlan) {
                await handleOtherInvestment(userSelections, isTermCriticalIllnessPlan);
            }
        } catch (err) {
            console.error(err);
        } finally {
            setIsLoading(false);
        }
    }, [enquiry, quote]);

    const proceedHandler = useCallback(() => {
        // Note: addGAEvent function needs to be imported or implemented
        // addGAEvent('Premium', countryProductId, enquiryId);

        // Check if payment frequency is available for this quote
        if (countryProductId == COUNTRY_PRODUCT_IDS.PRODUCT_ID_INVESTMENT && enquiry?.investmentFrequency && quote?.availablePaymentFrequencies?.length) {
            const isFrequencyAvailable = quote.availablePaymentFrequencies.some(
                available => available.id === enquiry.investmentFrequency.id
            );
            if (!isFrequencyAvailable) {
                setShowPaymentFrequencyPopup(true);
                return;
            }
        }

        let isRedirect = true;

        if (popupPlanIds.includes(quote.planId) && !showInvestmentPopup) {
            setShowInvestmentPopup(true);
            return;
        }

        if (enquiry.countryProductId == COUNTRY_PRODUCT_IDS.PRODUCT_ID_1 && !carJourneyUserSelection(enquiry, contextData)) return;

        if (!ValidationUtils.checkValueExists(isRedirect)) return;

        callUserSelectionApi(isRedirect);
    }, [callUserSelectionApi, quote.planId, showInvestmentPopup, enquiry, quote.availablePaymentFrequencies]);

    const contextData = useMemo(() => ({
        proceedHandler,
        showInvestmentPopup,
        setShowInvestmentPopup,
        quote,
        countryProductId,
        isViewPremium,
        showExitPopup,
        toggleExitPopup,
        showApplyPopup,
        toggleApplyPopup,
        isInternalIp,
        showCreditCardPopup,
        setShowCreditCardPopup,
        isLoading,
        showPaymentFrequencyPopup,
        setShowPaymentFrequencyPopup,
        handleFrequencySelect,
        showBorPopup,
        toggleShowBorPopup,
        callUserSelectionApi,
        pospUploadAlert,
        togglePospUploadAlert,
    }), [proceedHandler, showInvestmentPopup, quote, showExitPopup, showApplyPopup, isInternalIp, showCreditCardPopup, isLoading, showPaymentFrequencyPopup, handleFrequencySelect, showBorPopup, toggleShowBorPopup, pospUploadAlert, togglePospUploadAlert]);

    return (
        <SelectionContext.Provider value={contextData}>
            {children}
        </SelectionContext.Provider>
    )
}

export default PlanSelectionProvider;
