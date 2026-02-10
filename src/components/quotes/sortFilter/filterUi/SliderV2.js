import React, { useEffect, useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Vibration, Platform } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { styles } from './SliderV2Style';
import ErrorMsg from '../../popups/landingPopupV2/ui/ErrorMsg';
import FormatUtils from '../../../../utilities/FormatUtils';

const SliderV2 = (props) => {
    const [errorMsg, setErrorMsg] = useState(null);
    const { filter, value=[], enqFilters, onChange, viewedOn, setDisableApply } = props;

    const [currentValue, setCurrentValue] = useState(value?.[0]?.id);
    const min = value?.[0]?.id;
    const max = value?.[value.length - 1]?.id;
    const step = value?.[1]?.id - value?.[0]?.id;
    const stepText = filter?.filterSortMasterDisplayName == 'Policy Term' ? 'Years': 'AED';

    // Haptic feedback function
    const triggerHaptic = () => {
        if (Platform.OS === 'ios') {
            Vibration.vibrate(10);
        } else {
            Vibration.vibrate(50);
        }
    };

    useEffect(() => {
        let prefillValObj = value?.[0]?.id;
        if (!!enqFilters?.length) {
            enqFilters.map((v, i) => {
                if (v.filterSortMasterId === filter.filterSortMasterId) {
                    return prefillValObj = v?.values?.[0];
                }
            })
        }
        setCurrentValue(prefillValObj);
    }, [enqFilters, filter]);

    useEffect(() => {
        if(value?.length && !currentValue){
            setCurrentValue(value?.[0]?.id);
        }
    }, [value])

    useEffect(()=>{
        if (currentValue > max) {
            setErrorMsg(null);
            setDisableApply(false)
        } else if(currentValue < min) {
            setErrorMsg('Value not in range');
            setDisableApply(true);
        } else {
            setErrorMsg(null);
            setDisableApply(false)
        }
    }, [currentValue])

    const handleInputChange = (text) => {
        let newValue = text.replace(/,/g, '');
        newValue = newValue === '' ? 0 : parseInt(newValue, 10);
        if (newValue > max) {
            newValue = max
        }
        setCurrentValue(newValue);
        onChange(newValue);
    };

    const handleRangeChange = (value) => {
        const numericValue = parseInt(value, 10);
        setCurrentValue(numericValue);
        onChange(numericValue);
    };

    const updateCurrentValue = (newValue) => {
        triggerHaptic();
        setCurrentValue((prevValue) => {
            const updatedValue = Math.min(Math.max(parseInt(prevValue) + parseInt(newValue), min), max);
            onChange(updatedValue);
            return updatedValue;
        });
    };

    const roundToNearestMax = () => {
        let adjustedValue = Number(currentValue);
        if (!!min && !!max && !!step) {
            if (currentValue < min) {
                adjustedValue = min;
            } else if (currentValue > max) {
                adjustedValue = max;
            } else {
                const remainder = adjustedValue % step;
                if (remainder !== 0) {
                    adjustedValue += step - remainder;
                }
            }
        }
        setCurrentValue(adjustedValue);
        onChange(adjustedValue);
    }
    if (!value.length) return null
    
    const percentage = Math.max(0, Math.min((currentValue - min) / (max - min), 1)) * 100;
    const isMinDisabled = currentValue <= min;
    const isMaxDisabled = currentValue >= max;

    return (
        <View style={styles.emiProgress}>
            {/* Value Display Section */}
            <View style={styles.valueDisplayContainer}>
                <Text style={styles.valueDisplayLabel}>Selected Value</Text>
                <View style={styles.valueDisplayBox}>
                    <Text style={styles.valueDisplayCurrency}>{stepText}</Text>
                    <TextInput
                        style={styles.sliderInput}
                        placeholder="Enter value"
                        placeholderTextColor="#999999"
                        value={FormatUtils.formatNumber(currentValue)}
                        onChangeText={handleInputChange}
                        keyboardType="numeric"
                        autoCapitalize="none"
                        autoCorrect={false}
                    />
                </View>
                {errorMsg && <ErrorMsg error={errorMsg}/>}
            </View>

            {/* Range Labels */}
            <View style={styles.progressTitle}>
                <View style={styles.rangeLabelContainer}>
                    <Text style={styles.rangeLabelTitle}>Min</Text>
                    <Text style={styles.progressLabel}>{FormatUtils.formatNumber(min)}</Text>
                </View>
                <View style={[styles.rangeLabelContainer, styles.rangeLabelRight]}>
                    <Text style={styles.rangeLabelTitle}>Max</Text>
                    <Text style={styles.progressLabel}>{FormatUtils.formatNumber(max)}</Text>
                </View>
            </View>

            {/* Slider Section */}
            <View style={styles.sliderProgMain}>
                <View style={styles.sliderProgSection}>
                    {/* Decrease Button */}
                    <TouchableOpacity
                        style={[styles.btnInn, isMinDisabled && styles.btnDisabled]}
                        onPress={() => updateCurrentValue(-step)}
                        activeOpacity={0.7}
                        disabled={isMinDisabled}
                    >
                        <Icon 
                            name="remove" 
                            size={24} 
                            color={isMinDisabled ? '#CCCCCC' : '#FFFFFF'}
                        />
                    </TouchableOpacity>

                    {/* Slider Track */}
                    <View style={styles.sliderProgField}>
                        {/* Background Track */}
                        <View style={styles.sliderTrack} />
                        
                        {/* Active Fill */}
                        <View
                            style={[
                                styles.fillSlider,
                                { width: `${percentage}%` }
                            ]}
                        />
                        
                        {/* Thumb/Handle */}
                        <View 
                            style={[
                                styles.sliderThumb,
                                { left: `${percentage}%` }
                            ]}
                        >
                            <View style={styles.thumbInner} />
                        </View>

                        {/* Hidden Input for manual entry */}
                        <TextInput
                            style={styles.fillProgress}
                            value={currentValue.toString()}
                            onChangeText={handleRangeChange}
                            keyboardType="numeric"
                            autoCapitalize="none"
                            autoCorrect={false}
                        />
                    </View>

                    {/* Increase Button */}
                    <TouchableOpacity
                        style={[styles.btnInn, isMaxDisabled && styles.btnDisabled]}
                        onPress={() => updateCurrentValue(step)}
                        activeOpacity={0.7}
                        disabled={isMaxDisabled}
                    >
                        <Icon 
                            name="add" 
                            size={24} 
                            color={isMaxDisabled ? '#CCCCCC' : '#FFFFFF'}
                        />
                    </TouchableOpacity>
                </View>
            </View>

            {/* Step Info */}
            <View style={styles.stepInfoContainer}>
                <Icon name="info-outline" size={16} color="#666666" />
                <Text style={styles.stepInfoText}>
                    Adjust in steps of {stepText} {FormatUtils.formatNumber(step)}
                </Text>
            </View>
        </View>
    );
};

export default SliderV2;
