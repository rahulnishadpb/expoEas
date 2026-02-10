import React, { useEffect } from 'react';
import { View, Text, TouchableOpacity, Image, ScrollView } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { useQuotesAndEnquiriesContext } from '../../withQuotesInitPage.js';
import { COUNTRY_PRODUCT_IDS } from '../../../../utilities/Constants.js';
import Icons from '../../../../utilities/IconsV2.js';
import SortFilterProvider from '../../sortFilter/SortFilterProvider.js';
import QuickFilterV2 from '../../sortFilter/filterModal/QuickFilterV2.js';
import { setSelectedTab } from '../../actions/QuoteActions.js';
import { styles } from './CarTabsSectionStyle.js';
import useToggle from '../../../../hooks/useToggle.hook.js';
import { findEnquiry } from '../../../../utilities/QuoteUtils.js';
import SortFilterModal from '../../sortFilter/SortFilterModal.js';

const CAR_FILTER_TABS = [
    { tabNumber: 1, name: 'Third party liability' },
    { tabNumber: 2, name: 'Comprehensive' },
    { tabNumber: 3, name: 'All Plans' },
];

const CAR_VALUE = 5, SORT = 0;

const CarTabsSectionV2 = () => {
    const dispatch = useDispatch();
    const setActiveTab = (data) => dispatch(setSelectedTab(data));
    const { selectedTab, quotes, isInternalPospUser, getQuotesData } = useQuotesAndEnquiriesContext();

    const { filtersData, filters, sorts } = useSelector((state) => state.filterpopupReducer);
    const { enquiryId, enquiries, countryProductId } = useSelector((state) => state.quotesReducer);
    const enquiry = findEnquiry(enquiries, enquiryId) || {};

    const [showFilter, toggleFilter] = useToggle();
    const [showSort, toggleSort] = useToggle();

    const sortFilterIndex = filtersData?.findIndex((item) => item?.filterSortMasterId == SORT);
    const carValueData = filtersData?.find(({ filterSortMasterId }) => filterSortMasterId === CAR_VALUE);

    useEffect(() => {
        if (countryProductId !== COUNTRY_PRODUCT_IDS.PRODUCT_ID_1) {return;}

        const { maxIdv, modelYear } = enquiry;
        const carAge = new Date().getFullYear() - parseInt(modelYear?.id, 10);

        if (selectedTab === null) {
            let newTab = 2;
            if (maxIdv >= 0 && maxIdv <= 20000) {
                newTab = 1;
            } else if (maxIdv >= 20001 && maxIdv <= 100000) {
                newTab = carAge > 13 ? 1 : carAge >= 7 ? 3 : 2;
            }
            setActiveTab(newTab);
        }
    }, [quotes]);

    const handleTabSwitch = (tabNumber, name) => {
        setActiveTab(tabNumber);
    };

    return (
        <>
            <View style={styles.tabsContainer}>
                <TabItems activeTab={selectedTab} isPosp={false} handleTabSwitch={handleTabSwitch} />
                {/* <View style={styles.tabsRight}>
                    <TouchableOpacity
                        style={styles.filterButton}
                        onPress={toggleSort}
                        activeOpacity={0.7}
                    >
                        <Image
                            source={Icons.IC_FILTER}
                            style={styles.filterIcon}
                            resizeMode="contain"
                        />
                        <Text style={styles.filterText}>Sort</Text>
                    </TouchableOpacity>
                </View> */}
            </View>
            {showFilter && (
                <SortFilterProvider closeFilter={toggleFilter} getQuotes={getQuotesData}>
                     <SortFilterModal />
                </SortFilterProvider>
            )}
            {showSort && (
                <SortFilterProvider
                    closeFilter={toggleSort}
                    getQuotes={getQuotesData}
                    filterMasterID={sortFilterIndex}
                >
                    <QuickFilterV2 />
                </SortFilterProvider>
            )}
        </>
    );
};

const TabItems = ({ activeTab, isPosp, handleTabSwitch }) => (
    <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.tabsList}
        contentContainerStyle={styles.tabsListContent}
    >
        {CAR_FILTER_TABS.map((tab) => {
            const isActive = activeTab === tab.tabNumber;
            const isDisabled = isPosp && tab.tabNumber !== 3;

            return (
                <TouchableOpacity
                    key={tab.tabNumber}
                    style={[
                        styles.tabItem,
                        isActive && styles.tabItemActive,
                        isDisabled && { opacity: 0.5 },
                    ]}
                    onPress={() => !isDisabled && handleTabSwitch(tab.tabNumber, tab.name)}
                    activeOpacity={isDisabled ? 1 : 0.7}
                    disabled={isDisabled}
                >
                    <Text style={[styles.tabText, isActive && styles.tabTextActive]}>
                        {tab.name}
                    </Text>
                </TouchableOpacity>
            );
        })}
    </ScrollView>
);

export default CarTabsSectionV2;
