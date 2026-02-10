import React, { useRef } from 'react';
import { View, TouchableOpacity, Text, Image } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import createStyles from './CarSubheaderStyle';
import { saveFiltersSort } from '../../actions/filterPopupActions';
import { useQuotesAndEnquiriesContext } from '../../withQuotesInitPage';
import { setAddOns, setEnquiries, togglerCarValue } from '../../actions/QuoteActions';
import SortFilterProvider from '../../sortFilter/SortFilterProvider';
import useToggle from '../../../../hooks/useToggle.hook';
import SortFilterModal from '../../sortFilter/SortFilterModal';
import CarValue from './CarValue';
import QuickFilterDropDown from '../../sortFilter/filterModal/QuickFilterDropDown';

const CAR_VALUE = 5;

const CarSubHeader = (props) => {
    const dispatch = useDispatch();
    const carQuestionVisible = useRef(true);
    const styles = createStyles();

    const { enquiryId, enquiries, countryProductId, ipData } = useSelector((state) => state.quotesReducer);
    const { filtersData, filters, sorts } = useSelector((state) => state.filterpopupReducer);

    const { enquiry, getQuotesData } = useQuotesAndEnquiriesContext();

    const toggleCarValue = (data) => dispatch(togglerCarValue(data));

    const [showFilter, toggleFilter] = useToggle();

    const carValueData = filtersData?.find((item) => item?.filterSortMasterId === CAR_VALUE);

    const { isIndianIp } = ipData || {};
    const filterLength = (filters?.length || 0) + (sorts?.length || 0);

    const onToggleFilter = () => {
        toggleFilter();
        if (carQuestionVisible.current) {
            carQuestionVisible.current = false;
        }
    };

    return (
        <>
            <View style={styles.stickyFilter}>
                <View style={styles.mainContainer}>
                    <View style={styles.carValueContainer}>
                        <CarValue enquiry={enquiry} filtersData={filtersData} togglerCarValue={toggleCarValue} />
                    </View>
                    <View style={styles.rightSection}>
                        {/* {carQuestionVisible.current && enquiries?.[0]?.userSelections?.length === 0 && (
                            <View style={styles.companyCarQuestionContainer}>
                                <View style={styles.newLabel}>
                                    <Text style={styles.newLabelText}>NEW</Text>
                                </View>
                                <View style={styles.questionBubble}>
                                    <Text style={styles.questionText}>Do you have a Company car?</Text>
                                    <View style={styles.questionBubbleTail} />
                                </View>
                            </View>
                        )} */}
                        <TouchableOpacity
                            style={styles.healthBtnFilter}
                            onPress={onToggleFilter}
                            activeOpacity={0.8}
                        >
                            <Image
                                source={require('../../../../assets/v2/filter.png')}
                                style={styles.filterIcon}
                                resizeMode="contain"
                            />

                            {filterLength > 0 && (
                                <View style={styles.countFilter}>
                                    <Text style={styles.countFilterText}>{filterLength}</Text>
                                </View>
                            )}
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
            {showFilter && (
                <SortFilterProvider closeFilter={toggleFilter} getQuotes={getQuotesData}>
                    <SortFilterModal />
                </SortFilterProvider>
            )}
             <QuickFilterDropDown
                item={carValueData}
                filtersData={filtersData}
                enquiryId={enquiryId}
                enquiries={enquiries}
                saveFiltersSort={(filters, sorts) => dispatch(saveFiltersSort(filters, sorts))}
                setEnquiries={(data) => dispatch(setEnquiries(data))}
                getQuotesData={getQuotesData}
                countryProductId={countryProductId}
                isIndianIp={isIndianIp}
                setAddOns={(data) => dispatch(setAddOns(data))}
            />
        </>
    );
};

export default CarSubHeader;
