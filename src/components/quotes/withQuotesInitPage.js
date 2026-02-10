import React, { createContext, useCallback, useContext, useEffect, useRef, useState, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { cloneDeep } from 'lodash';
import { getFilterList, saveFiltersSort, setFiltersData, submitAddOnsAPI } from './actions/filterPopupActions';
import { getCopaymentsGroups, getCoverageData, getEnquiries, getQuotes } from '../v2/quotesV2/api/quoteApiCall.js';
import {
    getBannerDetails,
    setAddOns,
    setEnquiries,
    setQuestionPopupStatus,
    setQuoteFilter,
    setQuotes,
    setQuotesCount,
    setShowUserDetails,
    setPageDetails,
    clearQuotesPage,
    setHealthCopaymentData,
    getHealthMasters,
    setHealthCoverageType,
} from './actions/QuoteActions';

import StorageUtils from '../../utilities/StorageUtils.js';
import StorageKeys from '../../utilities/keys/StorageKeys.js';
import { WebEngageManager } from '../../config/analytics/WebEngageManager.js';
import { QuotesAPIDelay, REDIRECT, constantsKeys, OTP_REQUIRED_ON_QUOTES, COUNTRY_PRODUCT_IDS } from '../../utilities/Constants.js';
import getFiltersData from './filters/FiltersHelper.js';
import useToggle from '../../hooks/useToggle.hook.js';
import { isCarRenewalCase, findEnquiry, stackQuotesByProvider } from '../../utilities/QuoteUtils';
import { shouldRenderLandingQuePopup } from './popups/landingPopupV2/QuePopupHelper.js';
import ValidationUtils from '../../utilities/ValidationUtils.js';
import FormPrefillUtils from '../../utilities/FormPrefillUtils.js';
import { lazyLoadJson } from './popups/landingPopupV2/LoadJson.js';
import URLUtils from '../../utilities/URLUtils.js';
import { useRoute, useFocusEffect } from '@react-navigation/native';

const QuotesDataContext = createContext();

const withQuotesInitPage = (WrappedComponent) => {
    const WithQuotesInitPage = (props) => {
        const {
            enquiries,
            enquiryId,
            quotes,
            ipData,
            showUserDetails,
            addOns,
            selectedTab,
            bannerData,
            quotesCount,
            healthOffers,
            healthFeatures,
            healthNetworkHospitals,
        } = useSelector(state => state.quotesReducer);

        const { filters, sorts, filtersData } = useSelector(state => state.filterpopupReducer);
        const enquiry = findEnquiry(enquiries, enquiryId);

        const dispatch = useDispatch();

        const route = useRoute();

        const sortFilterLength = (filters?.filter(
            ({ filterSortMasterId }) =>
                ![25, 27].includes(filterSortMasterId)
        )?.length || 0) + (sorts?.length || 0);

        const [isLoading, setIsLoading] = useState(false);
        const [payTerm, setPayTerm] = useState('');
        const [fallbackPopup, setFallbackPopup] = useState({
            isFallbackPlanPopupVisible: false,
            ResponseFallback: null,
        });
        const [showOtpModal, setShowOtpModal] = useState(false);
        const [isWhatsappEnabledPopup, setWhatsappEnabledPopup] = useToggle(false);
        const [searchText, setSearchText] = useState('');

        const retryTimeoutId = useRef(null);
        const quotesCountRef = useRef(quotesCount);
        const newQuotesRefresh = useRef(null);
        const retryIntervalRef = useRef(2);

        const pageDetailsData = {
            enquiryId: props?.route?.params?.enquiryId,
            refUrl: props?.route?.params?.url,
            countryProductId: props?.route?.params?.countryProductId,
        };

        useEffect(() => {
            // Skip initialization if skipInit prop is true
            if (props?.route?.params?.skipInit) {
                return;
            }
            activateEvent();
            onRefresh();
        }, []);

        // Cleanup effect to clear quotes page when component unmounts
        useEffect(() => {
            return () => {
                // Skip cleanup if skipInit prop is true
                if (!props?.route?.params?.skipInit) {
                    cleanUp();
                }
            };
        }, [props?.route?.params?.skipInit]);

        // Clear retry timeout when screen loses focus (user navigates away)
        useFocusEffect(
            useCallback(() => {
                // This runs when screen gains focus
                return () => {
                    // This runs when screen loses focus
                    if (retryTimeoutId.current) {
                        clearTimeout(retryTimeoutId.current);
                        retryTimeoutId.current = null;
                    }
                };
            }, [])
        );

        const onRefresh = () => {
            cleanUp();
            dispatch(setPageDetails(pageDetailsData));
            initEnquiriesAndQuotes();
        }

        const cleanUp = () => {
            // Clear any pending retry timeouts
            if (retryTimeoutId.current) {
                clearTimeout(retryTimeoutId.current);
                retryTimeoutId.current = null;
            }
            StorageUtils.removeDataFromStorage(StorageKeys.SESSION_ID);
            StorageUtils.removeDataFromStorage(StorageKeys.RETRY);
            dispatch(clearQuotesPage());
        }

        const activateEvent = () => {
            try {
                const res = WebEngageManager();
                res?.QuotesViewed({ page_url: props?.route?.params?.url });
            } catch (err) {
                console.log(err);
            }
        };
        const getEnquiriesData = async (enquiryId) => {
            if ((quotes?.length > 0) || pageDetailsData?.countryProductId !== COUNTRY_PRODUCT_IDS.PRODUCT_ID_1) {
                setIsLoading(true);
            }
            try {
                const response = await getEnquiries(
                    { enquiryIds: [pageDetailsData?.enquiryId] },
                    pageDetailsData?.refUrl,
                    pageDetailsData?.countryProductId,
                );
                if (response.fallback && response.type === REDIRECT) {
                    handleFallback(response.fallback);
                    return;
                } else if (response?.data) {
                    dispatch(setEnquiries(response?.data));
                }
                return response;
            } catch (err) {
                console.error(err);
            } finally {
                // setIsLoading(false);
            }
        };

        const handleFallback = (fallback, countryProductId) => {
            if (fallback?.subType === constantsKeys.PREQUOTES) {
                setFallbackPopup(({ isFallbackQuestionPopupVisible, questionPopupJson, ...prevState }) => ({
                    ...prevState,
                    isFallbackPlanPopupVisible: true,
                    ResponseFallback: fallback
                }));
            } else {
                URLUtils.goToNext(navigator, fallback);
            }
        }

        const handleQuotesResponse = async ({ response, enquiry, callIdv = false, filtersData, retryDelay }) => {

            let updatedQuotes = response;
            if (enquiry.countryProductId == COUNTRY_PRODUCT_IDS.PRODUCT_ID_1 && updatedQuotes && !Array.isArray(updatedQuotes) && updatedQuotes.plans) {
                updatedQuotes = updatedQuotes.plans;
            }

            // Create a new array to avoid mutations
            let newQuotes = updatedQuotes ? [...updatedQuotes] : [];
            let retryInterval;
            if (retryDelay >= 0) {
                retryInterval = QuotesAPIDelay.find((i) => i > retryDelay);
            }

            if (pageDetailsData?.countryProductId === COUNTRY_PRODUCT_IDS.PRODUCT_ID_1 || pageDetailsData?.countryProductId === COUNTRY_PRODUCT_IDS.PRODUCT_ID_3) {
                const carValueFilter = filtersData?.find(({ filterSortMasterId }) => filterSortMasterId == 5);
                newQuotes = updatedQuotes?.map((data) => ({
                    ...data,
                    quotes: data.quotes?.map((quote) => ({ ...quote, title: data.title }))
                }));

                // Apply stacking logic for health insurance quotes
                if (pageDetailsData?.countryProductId === COUNTRY_PRODUCT_IDS.PRODUCT_ID_3) {
                    newQuotes = newQuotes?.map((data) => ({
                        ...data,
                        quotes: stackQuotesByProvider(data.quotes || [])
                    }));
                }

                if (callIdv && (
                    StorageUtils.getDataFromStorage(StorageKeys.RETRY) === 'false' || StorageUtils.getDataFromStorage(StorageKeys.RETRY) === null
                    || !retryInterval || !ValidationUtils.checkValueExists(carValueFilter?.values)
                )) {
                    filtersData = await callIdv(enquiry, newQuotes, filtersData, pageDetailsData?.refUrl);
                }
                const retry = StorageUtils.getDataFromStorage(StorageKeys.RETRY);
                if (retry == "true" && retryInterval) {
                    retryIntervalRef.current = retryInterval;
                    retryTimeoutId.current = setTimeout(() => getQuotesData(enquiry, filtersData, retryInterval), retryInterval * 1000);
                } else {
                    retryTimeoutId.current = null;
                }
                if (retry === 'false' || retryDelay === 0 || retryInterval === undefined) {
                    let newQuotesCount = 0;
                    newQuotes?.forEach(item => {
                        newQuotesCount += item.quotes?.length || 0;
                    });
                    if (newQuotesCount > quotesCountRef.current && quotesCountRef.current !== 0) {
                        newQuotesRefresh.current = {
                            noOfNewcards: newQuotesCount - quotesCountRef.current,
                            refreshQuotes: () => dispatch(setQuotes(cloneDeep(newQuotes))), // Create deep copy
                            isNewQuotesAvailable: true,
                        };
                    } 
                    dispatch(setQuotesCount(newQuotesCount));
                    dispatch(setQuotes(cloneDeep(newQuotes))); // Create deep copy to avoid mutations
                    quotesCountRef.current = newQuotesCount;
                    newQuotesRefresh.current = null;
                }
            } else {
                dispatch(setQuotes(cloneDeep(newQuotes))); // Create deep copy to avoid mutations
            }
        }

        const callIdv = async (enquiry, quotes, filtersData, refUrl) => {
            if (pageDetailsData?.countryProductId !== COUNTRY_PRODUCT_IDS.PRODUCT_ID_1 || !ValidationUtils.checkValueExists(enquiry?.modelYear?.id) || !ValidationUtils.checkValueExists(enquiry?.variantId?.id)) return filtersData;

            const item = filtersData?.find(({ filterSortMasterId }) => filterSortMasterId == 5);

            if (!item) return filtersData;

            const quotesArr = [];

            if (quotes) {
                quotes.forEach((quote) => {
                    if (Array.isArray(quote.quotes)) {
                        // Use spread operator instead of splice to avoid mutations
                        quotesArr.push(...quote.quotes);
                    } else {
                        quotesArr.push(quote);
                    }
                });
            }

            const { path, countryProductId, params } = item;
            const response = await getFilterList(path, countryProductId, enquiry.enquiryId, params, enquiry, quotesArr, refUrl);

            const updatedFilters = filtersData.map((obj) => {
                if (obj.filterSortMasterId === 5) {
                    return { ...obj, values: response };
                }
                return obj;
            });

            dispatch(setFiltersData(updatedFilters));
            return updatedFilters;
        }

        const getQuotesData = useCallback(async (enquiry, filtersData, retryDelay = 0) => {
            if (!enquiry) return;

            if (retryDelay === 0 && retryTimeoutId.current !== null) {
                clearTimeout(retryTimeoutId.current);
                retryTimeoutId.current = null;
            }

            if (Array.isArray(enquiry)) {
                enquiry = enquiry?.[0]
            }

            const { filters, enquiryId, quotesUrl } = enquiry || {};
            let tempPayFilter = filters?.filter(obj => obj?.filterSortMasterId == 25), tempPayTerm

            if (tempPayFilter?.length > 0 && tempPayFilter?.[0]?.values?.length > 0 && tempPayFilter?.[0]?.values?.[0]) {
                tempPayTerm = parseInt(tempPayFilter?.[0]?.values?.[0])
            }
            if (tempPayTerm) {
                setPayTerm(tempPayTerm);
            }
            try {
                if (quotesUrl) {
                    if ((retryDelay === 0 && quotes?.length > 0) || pageDetailsData?.countryProductId !== COUNTRY_PRODUCT_IDS.PRODUCT_ID_1) {
                        setIsLoading(true);
                    }
                    let quotesData = await getQuotes({ enquiryId, enquiry, url: quotesUrl, payTerm: tempPayTerm, isRenewalExists: isCarRenewalCase(enquiry), refUrl: pageDetailsData?.refUrl, countryProductId: pageDetailsData?.countryProductId });
                    if (quotesData?.data) {
                        quotesData = quotesData?.data;
                    }
                    handleQuotesResponse({ response: quotesData, enquiry: enquiry, callIdv, filtersData, retryDelay });

                    // Fetch copayment data for health insurance quotes
                    if (enquiry.countryProductId === COUNTRY_PRODUCT_IDS.PRODUCT_ID_3 && enquiryId) {
                        try {
                            const copaymentResponse = await getCopaymentsGroups(enquiryId, pageDetailsData?.refUrl);
                            dispatch(setHealthCopaymentData(copaymentResponse));
                        } catch (error) {
                            console.error(`HOC: Error fetching copayment data:`, error);
                            dispatch(setHealthCopaymentData(null));
                        }
                    }

                    // Fetch health masters data (offers, features, network hospitals) for health insurance
                    if (enquiry.countryProductId === COUNTRY_PRODUCT_IDS.PRODUCT_ID_3 &&
                        enquiry?.city?.id &&
                        !pageDetailsData?.refUrl.includes("comparison") &&
                        (healthOffers?.length <= 0 || healthFeatures?.length <= 0 || healthNetworkHospitals?.length <= 0)) {
                        dispatch(getHealthMasters({
                            cityId: enquiry.city.id
                        }, pageDetailsData?.refUrl));
                    }

                    // Fetch coverage data for health insurance
                    if (enquiry.countryProductId === COUNTRY_PRODUCT_IDS.PRODUCT_ID_3 &&
                        !pageDetailsData?.refUrl.includes("comparison")) {
                        try {
                            const coverageId = 39;
                            let filterCoverageType = filtersData?.filter(item => item.filterSortMasterId === coverageId)?.[0];
                            let url = filterCoverageType?.path?.replaceAll('$enquiryId', enquiryId);

                            if (url) {
                                const coverageResponse = await getCoverageData(url, pageDetailsData?.refUrl);
                                if (coverageResponse) {
                                    const coverageData = coverageResponse.map(item => ({ ...item, isChecked: false }));
                                    dispatch(setHealthCoverageType(coverageData));
                                }
                            }
                        } catch (error) {
                            console.error('Error fetching coverage data:', error);
                        }
                    }
                }
            } catch (err) {
                console.error(err, 'error');
                dispatch(setQuotes([]));
            } finally {
                setIsLoading(false);
            }
        }, [enquiry]);

        const handleAddonChange = async (item) => {
            // Create a new array instead of mutating the existing one
            const filteredAddOns = [...addOns];
            if (!Array.isArray(item)) {
                item = [item];
            }
            item.forEach((item) => {
                if (item.is_selected) {
                    const index = filteredAddOns.findIndex(({ addOnId }) => addOnId == item.id);
                    if (index !== -1) {
                        filteredAddOns.splice(index, 1);
                    }
                } else {
                    filteredAddOns.push({ addOnId: item?.id });
                }
            });

            await submitAddOnsAPI(enquiryId, { addOns: filteredAddOns });
            dispatch(setAddOns(filteredAddOns));
            StorageUtils.removeDataFromStorage(StorageKeys.SESSION_ID);
            getQuotesData(enquiry, filtersData);
        }

        const handleWhatsAppPopup = (enquiry) => {
            const isWhatsappEnabled = enquiry?.isWhatsappEnabled;
            if (isWhatsappEnabled == 1) return;

            const prevTimestamp = StorageUtils.getDataFromStorage(StorageKeys.WHATSAPP_TIME_STAMP);
            const currentTimestamp = Date.now();
            const diffTimestamp = currentTimestamp - prevTimestamp;
            const diffInHours = Math.floor(diffTimestamp / 1000 / 60 / 60);
            if ((!prevTimestamp || diffInHours >= 24)) {
                setTimeout(() => {
                    setWhatsappEnabledPopup(true);
                }, 15000);
                StorageUtils.saveDataToStorage(StorageKeys.WHATSAPP_TIME_STAMP, Date.now());
            }
        }

        const initEnquiriesAndQuotes = async () => {
            const { enquiryId, countryProductId } = pageDetailsData;
            StorageUtils.removeDataFromStorage(StorageKeys.RETRY);
            // setIsLoading(true);

            try {
                const enquiriesRes = await getEnquiriesData(enquiryId);
                const enquiriesData = enquiriesRes?.data;
                const enquiry = findEnquiry(enquiriesData, enquiryId);

                if (enquiriesRes?.fallback) {
                    handleFallback(enquiriesRes.fallback, countryProductId);
                    return;
                } else {
                    setFallbackPopup({
                        isFallbackPlanPopupVisible: false,
                        ResponseFallback: null,
                    });
                }

                let id = countryProductId;
                if (countryProductId == 4) {
                    if (enquiry?.income) {
                        id = `${countryProductId}_income`; //if income then render this json
                    }
                }
                const json = await lazyLoadJson(id);
                const showLandingQuePopup = shouldRenderLandingQuePopup({ countryProductId, enquiry: FormPrefillUtils.getUserDataFromEnquiry(enquiriesData), fields: json?.fields });
                dispatch(setQuestionPopupStatus(showLandingQuePopup));

                const isShowOtpModal = enquiry?.enquiryOtpVerificationStatus?.id == OTP_REQUIRED_ON_QUOTES;
                setShowOtpModal(isShowOtpModal)
                const filtersData = await getFiltersData(enquiry, countryProductId, quotes, pageDetailsData?.refUrl);
                dispatch(setFiltersData(filtersData));
                dispatch(setQuoteFilter(enquiry?.filters));
                dispatch(saveFiltersSort(enquiry?.filters, enquiry?.sorts));
                if ([1].includes(countryProductId) && !bannerData) {
                    dispatch(getBannerDetails(countryProductId, pageDetailsData?.refUrl));
                }
                if (!showLandingQuePopup) {
                    await getQuotesData(enquiry, filtersData);
                    handleWhatsAppPopup(enquiry);
                }

            } catch (error) {
                console.error(error);
            } finally {
                setIsLoading(false);
            }
        };

        const handleSearchText = (text) => {
            setSearchText(text);
        }

        const setUserDetails = (status) => {
            dispatch(setShowUserDetails(status))
        }
        
        // Memoize contextValue to prevent unnecessary re-renders
        // Only include primitive values and refs in dependencies to avoid recreation on every render
        const contextValue = useMemo(() => ({
            getQuotesData,
            getEnquiriesData,
            initEnquiriesAndQuotes,
            onRefresh,
            quotes,
            enquiry,
            showUserDetails,
            setUserDetails,
            sortFilterLength,
            handleSearchText,
            searchText,
            selectedTab,
            handleAddonChange,
            retryInterval: retryIntervalRef.current,
        }), [quotes, enquiry, showUserDetails, sortFilterLength, searchText, selectedTab, retryIntervalRef.current])

        return (
            <QuotesDataContext.Provider value={contextValue}>
                <WrappedComponent
                    {...props}
                    newQuotesRefresh={newQuotesRefresh.current}
                    isLoading={isLoading}
                    fallbackPopup={fallbackPopup}
                    handleFallback={handleFallback}
                    showWhatsappPopup={isWhatsappEnabledPopup}
                    toggleWhatsappPopup={setWhatsappEnabledPopup}
                    showOtpModal={showOtpModal}
                    setShowOtpModal={setShowOtpModal}
                />
            </QuotesDataContext.Provider>
        );
    };

    return WithQuotesInitPage;
};

export default withQuotesInitPage;

export const useQuotesAndEnquiriesContext = () => {
    const context = useContext(QuotesDataContext);
    if (!context) {
        throw new Error('useQuotesAndEnquiriesContext must be used within a QuotesDataContext Provider');
    }
    return context;
};
