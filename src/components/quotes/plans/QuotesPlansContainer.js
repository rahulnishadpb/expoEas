import React, { useMemo, useCallback, useState, useEffect } from 'react';
import { View, Text, FlatList, ActivityIndicator } from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { styles } from './QuotesPlansContainerStyle';
import { findEnquiry, getBannerData, getRenewalQuotes } from '../../../utilities/QuoteUtils';
import { useQuotesAndEnquiriesContext } from '../withQuotesInitPage.js';
import useQuotesProcessing from '../../../hooks/useQuotesProcessing.hook.js';
// import { setShowShortlistedPlans } from "../actions/QuoteActions.js";
import ImageBanner from '../imageBanner/ImageBanner';
import TermBanner from '../term/banner/TermBanner';
import StorageUtils from '../../../utilities/StorageUtils';
import StorageKeys from '../../../utilities/keys/StorageKeys';
import TermQuotesCard from '../term/TermQuotesCard';
import TravelQuote from '../travel/TravelQuote.js';
import SepratorComponent from '../sepratorComponent/SepratorComponent.js';
import InvestmentQuoteCard from '../investment/InvestmentQuoteCard.js';
import HealthQuotesCard from '../health/HealthQuotesCard.js';
import CarQuotesCard from '../car/CarQuotesCard.js';
import HomeQuotesCard from '../home/HomeQuotesCard.js';
import NoQuote from '../noQuote/NoQuotes.js';
import PBAdvantageBanner from '../pbAdvantageBanner/PBAdvantageBanner.js';
import { COUNTRY_PRODUCT_IDS } from '../../../utilities/Constants.js';
import LaunchCard from '../health/launchCard/LaunchCard.js';

// import RenderNoShortListedPlan from "../../health/quickFilter/RenderNoShortListedPlan"; //TODO - will not do this for now.



const QuotesPlansContainer = (props) => {
    // Add refreshing state for pull-to-refresh
    const [refreshing, setRefreshing] = useState(false);

    // Consolidate all useSelector calls into one to reduce re-renders
    const {
        quotes,
        countryProductId,
        shortlistPlans,
        showShortlistedPlans,
        enquiries,
        enquiryId,
        ipData,
        bannerData,
        addOns,
    } = useSelector(state => state.quotesReducer);

    // Computed values
    const bannerDataMemo = useMemo(() => ({
        showPBAdvantage: bannerData,
        pbAdvantageUrl: bannerData?.pbAdvantageUrl,
    }), [bannerData]);

    const { filters } = useSelector(state => state.filterpopupReducer);

    const dispatch = useDispatch();
    const { searchText, selectedTab, retryInterval, onRefresh } = useQuotesAndEnquiriesContext();

    // Memoize component mapping to prevent recreation
    const componentMap = useMemo(() => ({
        '1': CarQuotesCard,
        '3' : HealthQuotesCard,
        '4': InvestmentQuoteCard,
        '5': TermQuotesCard,
        '2': TravelQuote,
        '14': HomeQuotesCard,
        '6': TermQuotesCard,
    }), []);

    // Memoize enquiry to prevent recalculation
    const enquiry = useMemo(() => findEnquiry(enquiries, enquiryId), [enquiries, enquiryId]);


    // Memoize mapped component
    const MappedComponent = useMemo(() => {
        if (componentMap?.[countryProductId]) {
            return componentMap?.[countryProductId];
        } else {
            return null;
        }
    }, [componentMap, countryProductId]);

    // // Memoize setShowShortlistedPlan function
    // const setShowShortlistedPlan = useCallback((status) => {
    //     dispatch(setShowShortlistedPlans(status));
    // }, [dispatch]);

    // Handle pull-to-refresh
    const onPullToRefresh = useCallback(async () => {
        setRefreshing(true);
        try {
            await onRefresh();
        } catch (error) {
            console.error('Error refreshing quotes:', error);
        } finally {
            setRefreshing(false);
        }
    }, [onRefresh]);

    // Search function to filter quotes based on search text
    const searchingQuotes = useCallback((quote, searchText) => {
        if (!searchText || !quote) {return true;}

        const searchLower = searchText.toLowerCase();

        // Search in common quote properties
        const searchableFields = [
            quote.planName,
            quote.companyName,
            quote.insurerName,
            quote.productName,
        ].filter(Boolean);

        return searchableFields.some(field =>
            field?.toString().toLowerCase().includes(searchLower)
        );
    }, []);

    // Use custom hook for quotes processing
    const {
        processedQuotesData,
        quotesLength,
        hasNoQuotes,
        hasNoSearchResults,
    } = useQuotesProcessing({
        quotes,
        showShortlistedPlans,
        shortlistPlans,
        countryProductId,
        selectedTab,
        filters,
        enquiry,
        addOns,
        searchText,
        searchingQuotes,
    });

        // Find renewal quotes to display at the top
        const renewalQuotes = useMemo(() => {
            return getRenewalQuotes(quotes, countryProductId);
        }, [quotes, countryProductId]);

    // Flatten data for FlatList
    const flatListData = useMemo(() => {
        const flattenedData = [];
        let offset = 0;
        const retry = StorageUtils.getDataFromStorage(StorageKeys.RETRY);

        if (countryProductId == COUNTRY_PRODUCT_IDS.PRODUCT_ID_3 && renewalQuotes?.length == 0)  {
            flattenedData.push({
                id: `launch-card-${countryProductId}`,
                type: 'launch-card',
                countryProductId: countryProductId,
            });
           }


        // Add PB Advantage Banner at the beginning if needed
        if (bannerDataMemo.showPBAdvantage) {
            flattenedData.push({
                id: `pb-advantage-banner-${countryProductId}`,
                type: 'pb-advantage-banner',
                cdnUrl: bannerDataMemo.pbAdvantageUrl,
                countryProductId: countryProductId,
            });
        }

        if (!processedQuotesData || processedQuotesData.length === 0) {
            // Add no quotes item if needed (after banner)
            if ((hasNoQuotes || processedQuotesData?.length === 0) || hasNoSearchResults) {
                flattenedData.push({
                    id: `no-quotes-${countryProductId}-empty`,
                    type: 'no-quotes',
                });
            }
            return flattenedData;
        }

        processedQuotesData.forEach((allQuotes, groupIndex) => {
            const isSimilarQuotesAvailable = allQuotes?.quotes?.length && allQuotes?.title && processedQuotesData?.length > 1;
            if (isSimilarQuotesAvailable) {
                flattenedData.push({
                    id: `separator-${countryProductId}-${groupIndex}-${allQuotes.title || 'group'}`,
                    type: 'separator',
                    title: allQuotes.title,
                });
            }
            if (allQuotes?._quotes) {
                allQuotes._quotes.forEach((quote, quoteIndex) => {
                    const { showClaimsBanner, showCrossSellBanner, showTermBanner, showFrequentlyAskedQue, showChassisDetails, showCarBanner } =
                        getBannerData(quotesLength, offset, showShortlistedPlans, countryProductId, enquiry, quoteIndex);
                    offset++;

                    flattenedData.push({
                        id: `quote-${countryProductId}-${groupIndex}-${quote.planId}-${quoteIndex}`,
                        type: 'quote',
                        quote,
                        groupIndex,
                        quoteIndex,
                        showClaimsBanner,
                        showCrossSellBanner,
                        showTermBanner,
                        showFrequentlyAskedQue,
                        showChassisDetails,
                        showCarBanner,
                        countryProductId,
                        selectedTab,
                    });
                });
            }
        });

        // Add no quotes item if needed
        if ((hasNoQuotes || processedQuotesData?.length === 0) || hasNoSearchResults) {
            flattenedData.push({
                id: `no-quotes-${countryProductId}-${hasNoSearchResults ? 'search' : 'general'}`,
                type: 'no-quotes',
            });
        }
        return flattenedData;
    }, [processedQuotesData, quotesLength, showShortlistedPlans, countryProductId, enquiry, ipData, retryInterval, hasNoQuotes, hasNoSearchResults, selectedTab, props.enquiry?.utmSource, bannerDataMemo]);

    // Render item for FlatList
    const renderItem = useCallback(({ item }) => {
        if (item.type === 'no-quotes') {
            return (
                <View style={styles.noSearch}>
                    <NoQuote />
                </View>
            );
        }
        if (item.type === 'launch-card') {
            return (
                <LaunchCard />
            );
        }
        if (item.type === 'pb-advantage-banner') {
            return (
                <PBAdvantageBanner
                    cdnUrl={item.cdnUrl}
                    countryProductId={item.countryProductId}
                />
            );
        }
        if (item.type === 'separator') {
            return (
                <SepratorComponent title={item.title} />
            );
        }
        if (item.type === 'quote') {
            return (
                <View>
                    <MappedComponent
                        quote={item.quote}
                        countryProductId={item.countryProductId}
                    />
                    {item.showTermBanner ? <TermBanner /> : null}
                    {/* {item.showFrequentlyAskedQue && <FrequentlyAskedQue />} */}
                    {/* {item.showChassisDetails && <ChassisDetails initEnquiriesAndQuotes={initEnquiriesAndQuotes} isMobile={isMobile} />} */}
                    {/* {item.showCarBanner && item.selectedTab != 1 && <ImageBanner />} */}
                </View>
            );
        }

        return null;
    }, [MappedComponent, bannerDataMemo]);

    // Key extractor for FlatList
    const keyExtractor = useCallback((item, index) => `${item.type}-${item.id || index}`, []);

    // Get item layout for better performance
    const getItemLayout = useCallback((data, index) => {
        // More accurate height estimation based on content type
        const item = data?.[index];
        let itemHeight = 200; // Default height

        if (item?.type === 'quote') {
            itemHeight = 300; // Quote cards are typically taller
        } else if (item?.type === 'pb-advantage-banner') {
            itemHeight = 250; // PB Advantage Banner height
        } else if (item?.type === 'no-quotes') {
            itemHeight = 100; // No quotes message is shorter
        }

        return {
            length: itemHeight,
            offset: itemHeight * index,
            index,
        };
    }, []);

    // Early return for no component
    if (!MappedComponent) {
        return <View style={styles.errorContainer}><Text style={styles.errorText}>No component found.</Text></View>;
    }

    const [visibleData, setVisibleData] = useState(flatListData.slice(0, 5));
    const [loading, setLoading] = useState(false);


    useEffect(() => {
        setVisibleData(flatListData.slice(0, 5));
    }, [flatListData]);

    const loadMore = useCallback(() => {
        if (loading) {return;}

        setLoading(true);

        setTimeout(() => {
        const newLength = visibleData.length + 10;
        const newData = flatListData.slice(0, newLength);

        setVisibleData(newData);
        setLoading(false);
        }, 60); // mimic API delay (optional)
    }, [visibleData, loading, flatListData]);
    // Early return for no shortlisted plans
    // if (hasNoQuotes && showShortlistedPlans) { //TODO - will not do this for now
    //     return <RenderNoShortListedPlan handleViewPlans={setShowShortlistedPlan} />;
    // }

    return (
        <FlatList
            data={visibleData}
            renderItem={renderItem}
            keyExtractor={keyExtractor}
            style={styles.container}
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
            getItemLayout={getItemLayout}
            removeClippedSubviews={true}
            maxToRenderPerBatch={5}
            updateCellsBatchingPeriod={100}
            initialNumToRender={3}
            windowSize={5}
            legacyImplementation={false}
            disableVirtualization={false}
            // onRefresh={onPullToRefresh}
            // refreshing={refreshing}
            onEndReached={loadMore}
            onEndReachedThreshold={0.3}
        />
    );
};

export default React.memo(QuotesPlansContainer);
