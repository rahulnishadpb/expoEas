import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { COUNTRY_PRODUCT_IDS } from '../../../../utilities/Constants';
import { findEnquiry, searchIsPayTermAvailable } from '../../../../utilities/QuoteUtils';
import useToggle from '../../../../hooks/useToggle.hook.js';
import { useQuotesAndEnquiriesContext } from '../../withQuotesInitPage';
import { getFilterList } from '../../actions/filterPopupActions';
import ValidationUtils from '../../../../utilities/ValidationUtils';
import { setReturnSelectPopupStatus } from '../../actions/QuoteActions';
import { getFilterJson } from '../../../../utilities/QuoteUtils';
import SortFilterProvider from '../../sortFilter/SortFilterProvider';
import FilterModal from '../../sortFilter/filterModal/FilterModal';
import SearchBar from '../../search/SearchBar';
import styles from './DetailsTabStyle';
import QuickFilterV2 from '../../sortFilter/filterModal/QuickFilterV2.js';
import LimitedPayTermPopup from '../limitedPayTermPopup/LimitedPayTermPopup.js';

function TermDetailsTab(props) {
    const { enquiries, enquiryId, quotes, returnSelectPopupStatus, countryProductId, showShortlistedPlans, refUrl } = useSelector(state => state.quotesReducer);
    const { filtersData, filters, sorts } = useSelector(state => state.filterpopupReducer);
    const [deselectLimitedPopup, setDeselectLimitedPopup] = useState(null)

    const sortFilterLength = filters?.filter(obj => {
        if (obj?.filterSortMasterId == 25 || obj?.filterSortMasterId == 27) {
            return false;
        } else {
            return true;
        }
    })?.length + sorts?.length;
    const enquiry = findEnquiry(enquiries, enquiryId);
    const [termFrequencyPopup, setTermFrequencyPopup] = useToggle(false);
    const [currentValue, setToggleValue] = useToggle(false);
    const [filterValues, setFilterValues] = useState([]);
    const [index, setIndex] = useState(0);
    const dispatch = useDispatch();

    const { getQuotesData } = useQuotesAndEnquiriesContext();

    const isEnable = {
        SORT_FILTER: filtersData?.length > 0,
        SAVE_UPTO: searchIsPayTermAvailable(quotes) && countryProductId !== COUNTRY_PRODUCT_IDS.PRODUCT_ID_5,
        RETURN_SELECTION_POPUP: countryProductId === COUNTRY_PRODUCT_IDS.PRODUCT_ID_4 && returnSelectPopupStatus,
        SAVE_UPTO_V2: searchIsPayTermAvailable(quotes) && countryProductId === COUNTRY_PRODUCT_IDS.PRODUCT_ID_5,
    };

    const filterJson = enquiry ? getFilterJson(enquiry) : [];

    const handlePopup = () => {
        dispatch(setReturnSelectPopupStatus(true));
    };


    const getFilterValue = async (itemFilter) => {
        const filterItem = filtersData?.filter((item) => itemFilter?.filterSortMasterId === item?.filterSortMasterId)?.[0];
        let findIndex = filtersData?.findIndex((item) => itemFilter?.filterSortMasterId === item?.filterSortMasterId);
        if (findIndex != -1) {
            let filterValue = enquiry?.filters?.filter((item) => itemFilter?.filterSortMasterId === item?.filterSortMasterId)?.[0]?.values?.[0];
            if (filterValue && ValidationUtils.checkValueExists(filterValue)) {
                filterValue = ValidationUtils.addCommaInString(filterValue);
            }
            if (itemFilter?.url) {
                const res = await getFilterList(filterItem?.path, countryProductId, enquiryId, filterItem?.params, enquiry, quotes, refUrl);
                filterValue = res?.filter((item) => filterValue == item?.id)?.[0]?.name;
            }
            if (itemFilter?.prefix && itemFilter?.postfix && filterValue) {
                filterValue = itemFilter.prefix + filterValue + itemFilter.postfix;
            } else if (itemFilter?.prefix && filterValue) {
                filterValue = itemFilter.prefix + ' ' + filterValue;
            } else if (itemFilter?.postfix && filterValue) {
                filterValue = filterValue + ' ' + itemFilter.postfix;
            }
            const filterValueData = {
                title: itemFilter?.title || filterItem?.displayName,
                value: filterValue ? filterValue : itemFilter?.default,
                filterSortMasterId: filterItem?.filterSortMasterId,
                index: findIndex != -1 ? findIndex : ''
            };
            return filterValueData;
        }
        return;
    };

    useEffect(() => {
        const fetchFilterValues = async () => {
            let values = await Promise.all(filterJson?.[countryProductId]?.map(async (item) => {
                return await getFilterValue(item);
            }));
            if (values?.length) {
                values = values.filter(item => item !== null);
            }
            setFilterValues(values);
        };
        fetchFilterValues();
    }, [countryProductId, filtersData, enquiry?.filters]);

    return (
        <View style={styles.singleBoxContainer}>
            <View style={styles.filtersContainer}>
                {(() => {
                    // First, filter out the items that will actually render TermDetailItem components
                    const validTermItems = filterValues?.filter((item, valueIndex) => {
                        return !(filterJson?.[countryProductId]?.[valueIndex]?.fieldType === 'search') &&
                            !((filterJson?.[countryProductId]?.[valueIndex]?.filterSortMasterId == 0 && isEnable.SAVE_UPTO) ||
                                (filterJson?.[countryProductId]?.[valueIndex]?.filterSortMasterId == 0) || !item) &&
                            countryProductId !== COUNTRY_PRODUCT_IDS.PRODUCT_ID_4;
                    }) || [];

                    return filterValues?.map((item, valueIndex) => {
                        // Find the index of this item in the validTermItems array
                        const validIndex = validTermItems.findIndex(validItem => validItem === item);
                        const isLastTermItem = validIndex === validTermItems.length - 1;

                        return filterJson?.[countryProductId]?.[valueIndex]?.fieldType === 'search' ?
                            <SearchBar
                                key={valueIndex}
                                inputFieldClass="searchbar-input round-6px outline-none c-pointer font-s-14 w-100 h-100"
                                classBlock="search-bar-input"
                            /> :
                            (filterJson?.[countryProductId]?.[valueIndex]?.filterSortMasterId == 0 && isEnable.SAVE_UPTO)
                                || (filterJson?.[countryProductId]?.[valueIndex]?.filterSortMasterId == 0) || !item ? null
                                : countryProductId === COUNTRY_PRODUCT_IDS.PRODUCT_ID_4 ? (
                                    <InvestmentDetailItem
                                        key={valueIndex}
                                        title={item?.title}
                                        value={filterJson?.[countryProductId]?.[valueIndex]?.filterSortMasterId == 0
                                            ? filterJson?.[countryProductId]?.[valueIndex]?.values?.filter((ele) =>
                                                ele?.filterSortMasterId == enquiry?.sorts?.[0]?.filterSortMasterId)?.[0]?.name
                                            : item?.value}
                                        setShowPopup={filterJson?.[countryProductId]?.[valueIndex]?.filterSortMasterId == 41 ? handlePopup : setTermFrequencyPopup}
                                        index={item?.index}
                                        setIndex={setIndex}
                                    />
                                ) : (
                                    <TermDetailItem
                                        key={valueIndex}
                                        title={item?.title}
                                        value={filterJson?.[countryProductId]?.[valueIndex]?.filterSortMasterId == 0
                                            ? filterJson?.[countryProductId]?.[valueIndex]?.values?.filter((ele) =>
                                                ele?.filterSortMasterId == enquiry?.sorts?.[0]?.filterSortMasterId)?.[0]?.name
                                            : item?.value}
                                        setShowPopup={setTermFrequencyPopup}
                                        index={item?.index}
                                        setIndex={setIndex}
                                        isLast={isLastTermItem}
                                    />
                                );
                    });
                })()}

                {/* <View style={styles.tciRight}>  
                        <AllFilter 
                            filterTitle='All Filters' 
                            iconSection={cdnImage.FILTERS}
                            handleClick={setToggleValue}
                            sortFilterLength={sortFilterLength}
                            className="filter--component"
                        />
                    </View> */}
            </View>

            {isEnable.SORT_FILTER && currentValue && (
                <View style={styles.mb20}>
                    <SortFilterProvider closeFilter={setToggleValue} getQuotes={getQuotesData}>
                        <FilterModal />
                    </SortFilterProvider>
                </View>
            )}


            {termFrequencyPopup ?
                <SortFilterProvider closeFilter={setTermFrequencyPopup} getQuotes={getQuotesData} filterIndex={index}>
                    <QuickFilterV2 setDeselectLimitedPopup={setDeselectLimitedPopup} />
                </SortFilterProvider>
                : null
            }
            {deselectLimitedPopup?.isVisible ?
                <LimitedPayTermPopup
                    isOpen={deselectLimitedPopup?.isVisible}
                    deselectLimitedPopup={deselectLimitedPopup}
                    onYes={() => setDeselectLimitedPopup(null)}
                    onNo={() => setDeselectLimitedPopup(null)}
                /> : null
            }
        </View>
    )
}

export default TermDetailsTab;

const TermDetailItem = React.memo(({ title, value, setShowPopup, index, setIndex, isLast }) => (
    <TouchableOpacity
        style={isLast ? styles.colItemLast : styles.colItem}
        onPress={() => {
            setShowPopup?.(true);
            setIndex(index);
        }}
        disabled={!setShowPopup}
    >
        <Text style={styles.titleTerm}>{title}</Text>
        <Text style={styles.valueTerm}>{value}</Text>
    </TouchableOpacity>
));

const InvestmentDetailItem = React.memo(({ title, value, setShowPopup, index, setIndex }) => (
    <TouchableOpacity
        style={styles.returnBasisValue}
        onPress={() => {
            setShowPopup(true);
            setIndex(index);
        }}
    >
        <Text style={styles.investmentText}>
            {title} <Text style={styles.investmentValue}>{value}</Text>
        </Text>
        <View style={styles.arrowDown} />
    </TouchableOpacity>
));

