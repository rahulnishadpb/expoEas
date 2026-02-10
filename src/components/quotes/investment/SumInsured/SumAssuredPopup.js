import React, { useState, useEffect, memo } from 'react';
import { View, Text, TouchableOpacity, TextInput, Modal, StyleSheet } from 'react-native';
import Slider from '@react-native-community/slider';
import { useDispatch, useSelector } from 'react-redux';
import { getEnquiries, getSumAssured } from '../../../v2/quotesV2/api/quoteApiCall.js';
import { applyFilters, saveFiltersSort } from '../../actions/filterPopupActions.js';
import { findEnquiry, updateFilters } from '../../../../utilities/QuoteUtils.js';
import { styles } from './SumAssuredPopupStyles';
import FormatUtils from '../../../../utilities/FormatUtils.js';

const SumAssuredPopup = memo(({ updatePopupState, basicSumInsured, planId, getQuotes }) => {
    const { enquiries, refUrl, countryProductId, enquiryId } = useSelector(state => state.quotesReducer);
    const {filters, sorts, } = useSelector(state => state.filterpopupReducer.filters);
    const enquiry = findEnquiry(enquiries, enquiryId);
    const dispatch = useDispatch();

    const [data, setData] = useState({
        sumAssured: basicSumInsured?.id / 3.68,
        min: 25000,
        max: 1000000,
        interval: 1000
    });
    const obj = {
        "countryProductId": 4,
        "filterSortMasterId": 5,
        "fieldTypeId": 8,
    }

    useEffect(() => {
        getSumAssured(planId, refUrl).then((response) => {
            if (response?.data) {
                setData(prevData => ({
                    ...prevData,
                    min: response.data?.min,
                    max: response.data?.max,
                    interval: response.data?.interval
                }));
            }
        });
    }, []);

    const handleValueChange = (value) => {
        const inputValue = value?.trim(); // Remove leading and trailing whitespace
        const numericValue = inputValue === '' ? 0 : parseInt(inputValue);

        setData(prevData => ({
            ...prevData,
            sumAssured: numericValue
        }));
    }

    const adjustValueInRange = () => {
        const sumAssured = data.sumAssured;
        let adjustedValue = sumAssured;

        if (sumAssured < data.min) {
            adjustedValue = data.min;
        } else if (sumAssured > data.max) {
            adjustedValue = data.max;
        } else {
            const remainder = adjustedValue % data.interval;
            if (remainder !== 0) {
                // Adjust to the next higher multiple of interval
                adjustedValue += data.interval - remainder;
            }
        }

        setData(prevData => ({
            ...prevData,
            sumAssured: adjustedValue
        }));
    };

    const handleSubmit = () => {
        const updatedFilter = updateFilters(obj.filterSortMasterId, filters, data => ({
            ...data,
            "values": [
                (data.sumAssured * 3.68).toString()
            ],
        }));
        if (enquiryId) {
            applyFilters(enquiryId, updatedFilter, sorts, null, enquiry, refUrl).then((response) => {
                if (response.success) {
                    getEnquiries(enquiryId, refUrl, countryProductId).then((res) => {
                        const { filters, sorts } = res?.data?.[0];
                        dispatch(saveFiltersSort(filters, sorts));
                        getQuotes(enquiries, enquiryId, obj.countryProductId);
                    });
                    updatePopupState(false);
                }
            }).catch((error) => {
                console.error(error);
            });
        }
    };

    return (
        <Modal
            visible={true}
            transparent={true}
            animationType="fade"
            onRequestClose={() => updatePopupState(false)}
        >
            <View style={styles.modalOverlay}>
                <TouchableOpacity 
                    style={styles.modalBackdrop} 
                    activeOpacity={1}
                    onPress={() => updatePopupState(false)}
                />
                <View style={styles.modalContainer}>
                    <View style={styles.header}>
                        <Text style={styles.headerTitle}>Basic Sum Assured</Text>
                        <TouchableOpacity
                            style={styles.closeButton}
                            onPress={() => updatePopupState(false)}
                            activeOpacity={0.7}
                        >
                            <Text style={styles.closeButtonText}>✕</Text>
                        </TouchableOpacity>
                    </View>
                    
                    <View style={styles.mainContent}>
                        <View style={styles.formContainer}>
                            <View style={styles.inputContainer}>
                                <Text style={styles.currencyLabel}>USD</Text>
                                <TextInput
                                    style={styles.numberInput}
                                    placeholder="Enter Sum Assured"
                                    value={Math.round(data.sumAssured).toString()}
                                    onChangeText={handleValueChange}
                                    keyboardType="numeric"
                                    onBlur={adjustValueInRange}
                                />
                            </View>
                            <View style={styles.conversionText}>
                                <Text style={styles.conversionLabel}>
                                    ≈ AED {FormatUtils.formatter.format(data.sumAssured * 3.68)}
                                </Text>
                            </View>
                        </View>

                        <View style={styles.sliderContainer}>
                            <View style={styles.sliderTrack}>
                                <View 
                                    style={[
                                        styles.sliderProgress,
                                        {
                                            width: `${Math.max(((isNaN(data.sumAssured) ? data.min : data.sumAssured) - data.min) / (data.max - data.min) * 100, 0)}%`
                                        }
                                    ]} 
                                />
                                <Slider
                                    style={styles.slider}
                                    value={data.sumAssured === '' ? 0 : data.sumAssured}
                                    onValueChange={handleValueChange}
                                    minimumValue={data.min}
                                    maximumValue={data.max}
                                    step={data.interval}
                                    minimumTrackTintColor="#007bff"
                                    maximumTrackTintColor="#e0e0e0"
                                    thumbStyle={styles.sliderThumb}
                                />
                            </View>
                            <View style={styles.rangeLabels}>
                                <Text style={styles.rangeLabel}>${FormatUtils.formatter.format(data.min)}</Text>
                                <Text style={styles.rangeLabel}>${FormatUtils.formatter.format(data.max)}</Text>
                            </View>
                        </View>
                    </View>
                    
                    <View style={styles.footer}>
                        <TouchableOpacity 
                            style={styles.submitButton}
                            onPress={handleSubmit}
                            activeOpacity={0.7}
                        >
                            <Text style={styles.submitButtonText}>Submit</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        </Modal>
    );
});

export default SumAssuredPopup;