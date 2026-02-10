import React, { useEffect, useState, useCallback, useRef } from 'react';
import { View, Text, TouchableOpacity, Image, ScrollView } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';

import CarValueSlider from './CarValueSlider.js';
import CarValueRadioSection from './CarValueRadioSection.js';

import styles from './CarValuePopupStyle';
import { findEnquiry, getQuotesList } from '../../../../utilities/QuoteUtils.js';
import { getFilterList, setFiltersData } from '../../actions/filterPopupActions.js';
import { CAR_VALUE_NOTE, CAR_VALUE_TOOLTIP } from '../../../../utilities/Constants.js';
import CustomTooltip from '../../../../common/tooltip/CustomTooltip.js';
import Icons from '../../../../utilities/IconsV2.js';
import ValidationUtils from '../../../../utilities/ValidationUtils.js';
import Loader from '../../../../common/v2/loader/Loader.js';

const CarValuePopup = (props) => {
    const { filter, updateFilters, toggleDropdown } = props;
    const [currentValue, setCurrentValue] = useState();
    const [insurersCount, setInsurersCount] = useState();
    const [IdvError, setIdvError] = useState(true);
    const [IdvErrorMsg, setIdvErrorMsg] = useState('');
    const [labelVal, setLabelVal] = useState();
    const [idvFilterIndex, setIdvFilterIndex] = useState(0);

    const {
        quotes: quotesArray,
        countryProductId,
        enquiries,
        enquiryId,
    } = useSelector((state) => state.quotesReducer);

    const quotes = getQuotesList(quotesArray);

    const dispatch = useDispatch();

    const { filtersData } = useSelector((state) => state.filterpopupReducer);

    const enquiry = findEnquiry(enquiries, enquiryId);
    let idvData = filtersData.find((item) => item.filterSortMasterId == 5);

    const min = idvData?.values?.idvSlider?.[0];
    const max =
        idvData?.values?.idvSlider?.[idvData?.values?.idvSlider?.length - 1];
    let maxLength = max?.id?.toString()?.length;

    useEffect(() => {
        const filterIndex = filter.findIndex(item => item?.filterSortMasterId == 5);
        setIdvFilterIndex(filterIndex >= 0 ? filterIndex : 0);
    }, [filter]);

    useEffect(() => {
        if (currentValue && currentValue <= min?.id) {
            setLabelVal(
                'AED ' +
                Math.floor(min?.id)
                    .toString()
                    .replace(/(\d)(?=(\d\d\d)+(?!\d))/g, '$1,')
            );
        } else if (currentValue && currentValue >= max?.id) {
            setLabelVal(
                'AED ' +
                Math.floor(max?.id)
                    .toString()
                    .replace(/(\d)(?=(\d\d\d)+(?!\d))/g, '$1,')
            );
        } else if (currentValue) {
            setLabelVal(
                'AED ' +
                Math.floor(currentValue)
                    .toString()
                    .replace(/(\d)(?=(\d\d\d)+(?!\d))/g, '$1,')
            );
        }
    }, [currentValue, min, max]);

    useEffect(() => {
        if (min?.id && currentValue && currentValue <= min?.id && currentValue !== min?.id) {
            setCurrentValue(min?.id);
        } else if (max?.id && currentValue && currentValue >= max?.id && currentValue !== max?.id) {
            setCurrentValue(max?.id);
        }
    }, [min?.id, max?.id]);

    useEffect(() => {
        const { path, params, values } = idvData || {};
        const fetchData = async () => {
            try {
                const res = await getFilterList(
                    path,
                    countryProductId,
                    enquiryId,
                    params,
                    enquiry,
                    quotes
                );
                handlePopup(res);
            } catch (error) {
                console.error('Error fetching filter list:', error);
            }
        };
        if (path && params && !values) {
            fetchData();
        }
        if (filter?.length) {
            const filterCarValue =
                filter.find((item) => item.filterSortMasterId == 5) || {};
            if (filterCarValue?.values?.[0] <= min?.id) {
                setCurrentValue(min?.id);
            } else if (filterCarValue?.values?.[0] >= max?.id) {
                setCurrentValue(max?.id);
            } else if (filterCarValue?.values?.[0]) {
                setCurrentValue(filterCarValue?.values?.[0]);
            }
        }
        return () => {
            const { filters } = enquiry;

            updateFilters({
                filter: filters,
            });
        };
    }, []);

    useEffect(() => {
        if (idvData?.values) {
            const insurerCount = findInsurersCount();
            setInsurersCount(insurerCount);
        }
    }, [idvData?.values, currentValue]);

    function findInsurersCount() {
        const idvArray = idvData?.values?.idvSlider;
        const matchingObject = idvArray?.length
            ? idvArray?.find((item) => {
                return (
                    Number(currentValue) - item.id === 0 ||
                    Number(currentValue) - item.id <= 99
                );
            })
            : null;
        return matchingObject?.insurersCount || 0;
    }

    const handlePopup = (updatedFilter) => {
        if (!updatedFilter) {return;}
        const newFiltersData = filtersData?.map((item) =>
            item?.filterSortMasterId == 5 ? { ...item, values: updatedFilter } : item
        );
        dispatch(setFiltersData(newFiltersData)); // Dispatch updated data
    };

    function validateValues(value) {
        let error = false;
        let idvErrorMsg = '';
        if (!ValidationUtils.checkValueExists(value)) {
            error = true;
            idvErrorMsg = 'IDV value required';
        } else {
            if ((value > max?.id || value < min?.id)) {
                error = true;
                idvErrorMsg = 'IDV value not in range';
            } else if (error) {
                error = false;
                idvErrorMsg = '';
            }
        }

        setIdvError(error);
        setIdvErrorMsg(idvErrorMsg);
        return error;
    }

    // Use ref to track last value to prevent duplicate updates
    const lastValueRef = useRef(null);

    const onChange = useCallback((item, eventName) => {
        // Prevent duplicate updates for the same value
        const numericValue = Number(item);
        if (lastValueRef.current === numericValue) {
            return;
        }
        lastValueRef.current = numericValue;

        const newFilters = [...filter];
        let error = validateValues(item);
        let finalValue = numericValue;

        if (item >= max?.id) {
            if (eventName === 'idvNumber') {
                error = validateValues(max?.id);
            }
            finalValue = max?.id;
            newFilters[idvFilterIndex] = { ...filter[idvFilterIndex], values: [max?.id?.toString()] };
        } else if (item <= min?.id) {
            finalValue = item;
            newFilters[idvFilterIndex] = { ...filter[idvFilterIndex], values: [item?.toString()] };
        } else {
            finalValue = item;
            newFilters[idvFilterIndex] = { ...filter[idvFilterIndex], values: [item?.toString()] };
        }

        setCurrentValue(finalValue);
        updateFilters(
            {
                filter: newFilters,
            },
            error
        );
    }, [filter, idvFilterIndex, min?.id, max?.id, updateFilters]);
    const count = findInsurersCount(currentValue);

    if (!idvData?.values) {
        return <Loader />;
    }

    return (
        <>
            {toggleDropdown ? (
                <View style={styles.header}>
                    <View style={styles.headerTitleContainer}>
                        <Text style={styles.headerTitleText}>{idvData?.displayName}</Text>
                        {idvData?.displayName && (
                            <View style={styles.tooltipContainer}>
                                <CustomTooltip text={CAR_VALUE_TOOLTIP}>
                                    <Image
                                        style={[styles.tooltipIcon]}
                                        resizeMode="contain"
                                        source={Icons.IC_INFORMATION}
                                    />
                                </CustomTooltip>
                            </View>
                        )}
                    </View>
                    <TouchableOpacity
                        onPress={() => toggleDropdown()}
                        style={styles.closeButton}
                        activeOpacity={0.7}
                    >
                        <Text style={styles.closeButtonText}>×</Text>
                    </TouchableOpacity>
                </View>
            ) : null}
            <View style={styles.container}>
                <ScrollView
                    style={styles.scrollView}
                    contentContainerStyle={styles.scrollContent}
                    showsVerticalScrollIndicator={true}
                    bounces={false}
                    keyboardShouldPersistTaps="handled"
                >
                    <View style={styles.contentWrapper}>
                        <View style={styles.sliderLabels}>
                            <Text style={styles.labelText}>{labelVal}</Text>
                        </View>
                        <View style={styles.offerIdvContainer}>
                            <View style={styles.offerIdvContent}>
                                <View style={styles.countInsurer}>
                                    <Text style={styles.countInsurerText}>
                                    {`${count > 0 ? count : insurersCount > 0 ? insurersCount : 0
                                        } insurer`}
                                    </Text>
                                </View>
                                <Text style={styles.offerText}>Offer this car value</Text>
                            </View>
                        </View>

                        {idvData?.values ? (
                            <>
                                <CarValueSlider
                                    filter={filter}
                                    idvValue={idvData?.values}
                                    updateFilters={updateFilters}
                                    onChange={onChange}
                                    maxLength={maxLength}
                                />
                                <>
                                    <View style={styles.separator}>
                                        <View style={styles.separatorLine} />
                                        <Text style={styles.separatorText}>OR</Text>
                                    </View>
                                    <CarValueRadioSection
                                        filter={filter}
                                        idvValue={idvData?.values}
                                        updateFilters={updateFilters}
                                        onChange={onChange}
                                        currentValue={currentValue}
                                        IdvError={IdvError}
                                        IdvErrorMsg={IdvErrorMsg}
                                        setIdvError={setIdvError}
                                        setIdvErrorMsg={setIdvErrorMsg}
                                        maxLength={maxLength}
                                    />
                                </>
                            </>
                        ) : null}
                    </View>
                    <View style={styles.infoContent}>
                        {CAR_VALUE_NOTE?.map((note, index) => (
                            <Text key={index} style={styles.noteText}>{note}</Text>
                        ))}
                    </View>
                </ScrollView>
            </View>
        </>
    );
};

export default CarValuePopup;
