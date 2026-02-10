import React, { useEffect, useMemo, useState, useRef, Suspense } from 'react';
import { View, Text, ScrollView } from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { createStyles } from './QuotesInitPageStyle';
import withQuotesInitPage, { useQuotesAndEnquiriesContext } from './withQuotesInitPage';

import { setQuestionPopupStatus } from './actions/QuoteActions';
import { getRenewalQuotes, isCarRenewalCase } from '../../utilities/QuoteUtils';
import UtmParamsUtils from '../../utilities/UtmParamsUtils';
import { COUNTRY_PRODUCT_IDS } from '../../utilities/Constants';
import useToggle from '../../hooks/useToggle.hook.js';
import FallbackPlanPopup from './popups/fallBackPopup/FallbackPlanPopup';
import WhatsappPopup from './popups/whatsappPopup/WhatsappPopup.js';
import HeaderContainer from './header/HeaderContainer.js';
import URLUtils from '../../utilities/URLUtils.js';
import { useNavigation } from '@react-navigation/native';
import TopBanner from './topBanner/TopBanner.js';
import SkeletonComponent from './skeletonComponent/SkeletonComponent';
import QuotesPlansContainer from './plans/QuotesPlansContainer';
import SearchBarTop from './search/SearchBarTop';
import TermDetailsTab from './term/detailsTab/DetailsTab';
import CommonComponent from './common/CommonComponent.js';
import CarTabsSection from './car/tabs/CarTabsSection.js';
import TravelStartDayPopup from './travel/travelStartDayPopup/TravelStartDayPopup.js';
import TabsHOC from '../v2/quotesV2/HOC/ProductWise_Json/TabsHOC.js';
import FormDetail from '../v2/quotesV2/HOC/form/FormDetail.js';
import CarSubHeader from './car/common/CarSubHeader.js';
import RefreshQuotes from './car/common/RefreshQuotes.js';
import LandingQuePopup from './popups/landingPopupV2/PopupContainer_v2.js';
import { SafeAreaView } from 'react-native-safe-area-context';
import HealthTopElementContainer from './health/HealthTopElementContainer.js';

const product = [2, 4, 5, 56, 7, 8];

const QuotesInitPage = (props) => {
    const {
        isLoading,
        fallbackPopup,
        showWhatsappPopup,
        toggleWhatsappPopup,
        firstTime,
        showOtpModal,
        setShowOtpModal,
        newQuotesRefresh,
    } = props;

    const navigator = useNavigation();

    const { enquiries, quePopupStatus, quotes, comparePlans, returnSelectPopupStatus, clickedDetails, bannerData, showShortlistedPlans, pageDetails } = useSelector(state => state.quotesReducer);
    const { enquiryId, countryProductId, refUrl } = pageDetails || {};

    // Memoize enquiry to avoid recalculating on every render
    const enquiry = useMemo(() => {
        return enquiries?.find((enquiry) => enquiry.enquiryId === enquiryId);
    }, [enquiries, enquiryId]);

    const { initEnquiriesAndQuotes, scheduleCallBack, handleSchedulerCallBack, initJourney, getQuotesData } = useQuotesAndEnquiriesContext();

    const [isTripStartDateExpired, setIsTripDateExpired] = useState(false);
    const { verifyDeviceData } = useSelector(state => state.quotesReducer) || {};
    const dispatch = useDispatch();
    const styles = useMemo(() => createStyles(), []);


    const showComponent = useMemo(() => ({
        LOADER: !firstTime && isLoading,
        TERM_LOADER: countryProductId === COUNTRY_PRODUCT_IDS.PRODUCT_ID_5 && isLoading && firstTime,
        FALLBACK_POPUP: fallbackPopup?.isFallbackPlanPopupVisible,
        FALLBACK_QUESTION_POPUP: fallbackPopup?.isFallbackQuestionPopupVisible,
        WHATSAPP_POPUP: !isLoading && showWhatsappPopup,
        LANDING_QUE_POPUP: enquiry && quePopupStatus && !showOtpModal && !fallbackPopup?.isFallbackQuestionPopupVisible,
        LEFT_SECTION: enquiry && [4].includes(countryProductId),
        RIGHT_SECTION: !!(enquiry && countryProductId),
        QUOTES_SECTION: quotes,
        COMMON_COMP: !!(enquiry && countryProductId),
        TERM_DETAILS: enquiry && (countryProductId === COUNTRY_PRODUCT_IDS.PRODUCT_ID_5),
        CUSTOM_SCROLL: countryProductId === COUNTRY_PRODUCT_IDS.PRODUCT_ID_4,
        SHOW_OTP_MODAL: showOtpModal,
        FILTER_WITH_SEARCHBAR: countryProductId === COUNTRY_PRODUCT_IDS.PRODUCT_ID_2 || countryProductId === COUNTRY_PRODUCT_IDS.PRODUCT_ID_6,
        TOP_BANNER: (countryProductId === COUNTRY_PRODUCT_IDS.PRODUCT_ID_2 || countryProductId === COUNTRY_PRODUCT_IDS.PRODUCT_ID_1) && bannerData,
        MWEB_SEARCH_BAR: [2].includes(countryProductId) && quotes,
        CAR_HEADER_TABS: enquiry && countryProductId === COUNTRY_PRODUCT_IDS.PRODUCT_ID_1,
        CAR_SUBHEADER_MWEB: enquiry && countryProductId === COUNTRY_PRODUCT_IDS.PRODUCT_ID_1,
    }), [isLoading, fallbackPopup, showWhatsappPopup, enquiry, quePopupStatus, quotes, countryProductId, showOtpModal, returnSelectPopupStatus, bannerData]);

    const [showOfferPopup, setShowOfferPopup] = useToggle(false);
    const hasPopupShown = useRef(false);


    useEffect(
        () => {
            if (countryProductId === COUNTRY_PRODUCT_IDS.PRODUCT_ID_2) {
                if (UtmParamsUtils.compareDateFromCurrentDate(enquiry?.travelStartDate)) {
                    setIsTripDateExpired(true);
                }
            }
        },
        [enquiry]
    );

    const updateQuePopupDataInEnquiry = (status, type, enquiry) => {
        if (type === 'callQuotesApi') {
            getQuotesData(enquiry);
        } else if (type === 'callEnquiryAndQuotesApi') {
            initEnquiriesAndQuotes();
        }
        dispatch(setQuestionPopupStatus(status));
    };

    const triggerPopup = () => {
        if (!hasPopupShown.current && !isCarRenewalCase(enquiry)) {
            hasPopupShown.current = true;
            setShowOfferPopup(true);
        }
    };

    const isCarJourney = countryProductId === COUNTRY_PRODUCT_IDS.PRODUCT_ID_1;

    const mainContent = (
        <>
            {/* Main Content Container */}
            <View style={styles.mainContentContainer}>
                {/* Main Content Area */}
                <View style={[
                    styles.mainContentArea,
                    product.includes(countryProductId) ? styles.productMain :
                        styles.otherMain,
                ]}>
                    {/* Top Banner */}
                    {showComponent.TOP_BANNER ? (
                        <TopBanner bannerData={bannerData} />
                    ) : null}

                    {/* Term Details */}
                    {showComponent.TERM_DETAILS || showShortlistedPlans ? <TermDetailsTab /> : null}

                    {/* Filter with Search Bar */}
                    {/* {showComponent.FILTER_WITH_SEARCHBAR && <FilterWithSearchBar />} */}

                    {/* Mobile Search Bar */}
                    {showComponent.MWEB_SEARCH_BAR && (
                        <SearchBarTop
                            inputFieldClass="searchbar-input round-6px outline-none c-pointer font-s-14 w-100 h-100"
                            classBlock="search-bar-input mb-20"
                        />
                    )}

                    {/* Car Header Tabs */}
                    {showComponent.CAR_HEADER_TABS && (
                        <CarTabsSection />
                    )}
                    {/* Quotes Section */}
                    {showComponent.QUOTES_SECTION ? (
                        <QuotesPlansContainer />
                    ) : (
                        <View style={styles.skeletonContainer}>
                            <SkeletonComponent />
                        </View>
                    )}
                </View>
            </View>
        </>
    );

    const mainSection = (
        <View style={styles.mainContainer}>
            {/* Car Subheader - Sticky (only for Car journey) */}
            {showComponent.CAR_SUBHEADER_MWEB ? (
                <View style={styles.stickyHeaderContainer}>
                    <Suspense fallback={null}>
                        <CarSubHeader />
                    </Suspense>
                </View>
            ) : null}

             {countryProductId == 3 && getRenewalQuotes(quotes, countryProductId).length === 0 && <HealthTopElementContainer />}

            {/* Scrollable Content - Only for Car journey */}
            {isCarJourney ? (
                <View
                    style={styles.scrollableContent}
                    contentContainerStyle={styles.scrollableContentContainer}
                    showsVerticalScrollIndicator={false}
                >
                    {mainContent}
                </View>
            ) : (
                <View style={styles.scrollableContent}>
                    {mainContent}
                </View>
            )}
        </View>
    );

    const gotToNext = (response) => {
        URLUtils.goToNext(navigator, response);
    };

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: 'white' }}>
            {/* {showComponent.LOADER ? <Text>Loading</Text>: null} */}

            {showComponent.FALLBACK_POPUP ? (
                <FallbackPlanPopup
                    handleFallback={gotToNext}
                    countryProductId={countryProductId}
                    fallbackPopupUrl={fallbackPopup?.ResponseFallback}
                />
            ) : null}

            {showComponent.FALLBACK_QUESTION_POPUP ? (
                <TabsHOC
                    countryProductId={countryProductId}
                    allowScroll={true}
                    enquiryId={enquiryId}
                    questionPopupJson={fallbackPopup?.questionPopupJson}
                    setQuestionPopupStatus={() => { }}
                    initEnquiriesAndQuotes={initEnquiriesAndQuotes}
                >
                    <FormDetail />
                </TabsHOC>
            ) : null}

            {showComponent.WHATSAPP_POPUP ? (
                <WhatsappPopup
                    toggleWhatsappPopup={toggleWhatsappPopup}
                    showWhatsappPopup={showWhatsappPopup}
                    enquiryId={enquiryId}
                    refUrl={refUrl}
                    countryProductId={countryProductId}
                />
            ) : null}

            {showComponent.LANDING_QUE_POPUP ? (
                <LandingQuePopup setQuestionPopupStatus={updateQuePopupDataInEnquiry} />
            ) : null}
            {enquiryId ? <HeaderContainer enquiry={props.enquiry} /> : null}
            {mainSection}

            {showComponent.COMMON_COMP ? (
                <CommonComponent />
            ) : null}
            {
                isTripStartDateExpired
                && <TravelStartDayPopup
                    showPopup={isTripStartDateExpired}
                    togglePop={() => setIsTripDateExpired(false)}
                />
            }
            {newQuotesRefresh && <RefreshQuotes {...newQuotesRefresh} />}
            {/* {showComponent.SHOW_OTP_MODAL && <OtpModal setOtpStatus={setShowOtpModal} />}

             */}
        </SafeAreaView>
    );
};

export default withQuotesInitPage(QuotesInitPage);
