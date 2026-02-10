
import React, { useEffect, useRef, useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  StyleSheet,
  Modal,
  ScrollView,
  Dimensions,
} from "react-native";
import moment from "moment";
// import CalendarView from "../../../shared/formElements/prequoteFormElements/calendarView/calendarView";
import { useDetailTab } from "../../../../v2/quotesV2/HOC/ProductWise_Json/TabsHOC.js";
import ValidationUtils from "../../../../../utilities/ValidationUtils.js";
import ErrorMsg from "./ErrorMsg.js";
import Icons from "../../../../../utilities/IconsV2.js";

function DateView({ field, onChange, setFocusOnField = () => {}, iconStart }) {
    const {
        label,
        info,
        value,
        fieldId,
        error,
        attributes: { disabled, placeholder, dynamicName = null, calendarName = null, width, showYear, calenderProps, allowManualInput = false, inputPlaceholder },
        img,
        custumInfo
    } = field;

    const { memoCache } = useDetailTab();

    const [isCalendarShowing, setIsCalendarShowing] = useState(false);
    
    const [age, setAge] = useState(null);

    const calendarRef = useRef(null);

	useEffect(() => {
        if (value) {
            let calAge = moment().diff(moment(value, "DD/MM/YYYY", true), 'years');
            setAge(Number.isNaN(calAge) ? null : calAge);
        }
	}, [value]);

    let calendarData = getMaxMin();
    let max = calendarData?.maxObj;
    let min = calendarData?.minObj;

    let dob = value;
    if (!dob) {
        dob = moment().subtract(30, 'years');
    }
    let year = moment(dob, 'DD/MM/YYYY').format('YYYY'); //The pre-selected DOB year in calendar for Father and Mother should be Main Member details minus 18 
    let actualYearObj = new Date();
    if (fieldId == 'spouseDateOfBirth' || fieldId == 'selfDateOfBirth') {
        actualYearObj = new Date();
        actualYearObj.setFullYear(year);
    } else if (fieldId == 'motherDateOfBirth' || fieldId == 'fatherDateOfBirth') {
        actualYearObj = new Date();
        actualYearObj.setFullYear(parseInt(year, 10) - 30);
        if (actualYearObj && max && actualYearObj.getTime() < min.getTime()) {
            actualYearObj = new Date();
            actualYearObj.setFullYear(min.getFullYear() + 1);
        }
    } else if (fieldId && (fieldId.includes('son') || fieldId.includes('daughter'))) {
        actualYearObj = new Date();
        actualYearObj.setFullYear(parseInt(year, 10) + 30);
        if (actualYearObj && max && actualYearObj.getTime() > max.getTime()) {               
            actualYearObj = new Date();
            actualYearObj.setFullYear(actualYearObj.getFullYear() - 1);
        } else if (actualYearObj && min && actualYearObj.getTime() < min.getTime()) {
            actualYearObj = new Date();
            actualYearObj.setFullYear(min.getFullYear() + 1);
        }
    } else if (fieldId == "registrationDate") {
        let modelYear = memoCache.modelYear && memoCache.modelYear?.id;
        let currentDate = new Date().getFullYear();
        let diffYear = currentDate - Number(modelYear);

        console.log('diffYear', diffYear, modelYear);
        if (currentDate == modelYear && diffYear == 0) {
            min = Number(modelYear) - 1;
            min = new Date(min, 0, 1);
        } else if (currentDate > modelYear && diffYear > 1) {
          max = Number(modelYear) + 1;
          max = new Date(max, 11, 31);
          min = Number(modelYear) - 1;
          min = new Date(min, 0, 1);
        } else if (diffYear == 1) {
          min = Number(modelYear) - 1;
          min = new Date(min, 0, 1);
        } else if (diffYear < 0) {
            max = Number(modelYear) - 1;
            max = new Date(max, 11, 31);
            min = Number(modelYear) - 1;
            min = new Date(min, 0, 1);
        }
      }

    return (
        <View style={[styles.container, width && styles[`width${width}`]]}>
            {label && (
                <View style={styles.labelRow}>
                    {iconStart && (
                        <Image 
                            source={iconStart} 
                            style={styles.labelIcon} 
                            resizeMode="contain"
                        />
                    )}
                    <Text style={styles.labelDynamic}>{label}</Text>
                </View>
            )}
            <View 
                style={[styles.inputContainer, calendarName && styles[calendarName]]} 
            >
                <View style={styles.dateInputWrapper}>
                    {img && <Image source={{ uri: img }} style={styles.inputIcon} />}
                    <TextInput
                        style={styles.textInput}
                        autoComplete="off"
                        placeholder={placeholder}
                        value={value || ''}
                        editable={!disabled && allowManualInput}
                        onChangeText={(text) => inputManualDate(text, inputPlaceholder)}
                        placeholderTextColor="#999"
                        keyboardType="numeric"
                    />
                    {showYear && <Text style={styles.ageBadge}>{age} Year</Text>}
                </View>
                {custumInfo && <Text style={styles.customerInfo}>{custumInfo}</Text>}
            </View>
        </View>
    );

    function changeDate(val) {
        setIsCalendarShowing(false);
        setFocusOnField(false)
        onChange(val, fieldId);
    }

    // Helper function to get date constraints based on field configuration
    function getDateConstraints(fieldId, field) {
        if (!field) return { minObj: null, maxObj: null };

        let minObj = null;
        let maxObj = null;

        // Handle travelStartDate
        if (fieldId === "travelStartDate") {
            // Always set minimum date to current date
            minObj = moment().startOf('day').toDate();
            
            // Check for annual trip dependency
            const isAnnualTripDependency = field?.dependencies?.find(dep => dep?.id === "isAnnualTrip");
            if (isAnnualTripDependency?.value == "1") {
                // For annual trip: start date can be up to 1 year from today
                maxObj = moment().add(1, 'year').endOf('day').toDate();
            } else {
                // For regular trip: start date limited to 6 months from today
                maxObj = moment().add(6, 'months').endOf('day').toDate();
            }
        }
        
        // Handle travelEndDate
        if (fieldId === "travelEndDate") {
            const travelStartDependency = field?.dependencies?.find(dep => dep?.id === "travelStartDate");
            const isAnnualTripDependency = field?.dependencies?.find(dep => dep?.id === "isAnnualTrip");
            
            if (travelStartDependency?.value) {
                // Set min date to travel start date + 1 day (end date must be after start date)
                minObj = moment(travelStartDependency.value, "DD/MM/YYYY", true).add(1, 'day').toDate();
                
                // Check if it's annual trip
                if (isAnnualTripDependency?.value == "1") {
                    // For annual trip: end date = start date + 1 year
                    maxObj = moment(travelStartDependency.value, "DD/MM/YYYY", true).add(1, 'year').toDate();
                } else {
                    // For regular trip: end date limited to 6 months from today
                    maxObj = moment().add(6, 'months').toDate();
                }
            }
        }

        return { minObj, maxObj };
    }

    function getMaxMin() {
        let maxObj = null;
        let minObj = null;
        
        // Check if we have dynamic configuration for this field
        const dynamicConstraints = getDateConstraints(fieldId, field);
        if (dynamicConstraints.minObj || dynamicConstraints.maxObj) {
            return {
                maxObj: dynamicConstraints.maxObj,
                minObj: dynamicConstraints.minObj
            };
        }
        
        if (field?.validations?.length) {
            const maxMinAge = field.validations.find(
                (validation) =>
                    validation.type == "range" &&
                    validation.subType == "age" &&
                    ValidationUtils.checkValueExists(validation.max) &&
                    ValidationUtils.checkValueExists(validation.min)
            );

            const maxMin = field.validations.find(
                (validation) =>
                    validation.type == "range" &&
                    validation.subType == "date" &&
                    ValidationUtils.checkValueExists(validation.maxDate) &&
                    ValidationUtils.checkValueExists(validation.minDate)
            );

            const min = field.validations.find(
                (validation) =>
                    validation.type == "range" &&
                    validation.subType == "date" &&
                    validation.min &&
                    !validation.max
            );

            const maxMinDate = field?.validations?.find(
                (validation) =>
                    validation.type == "range" &&
                    validation.subType == "date" &&
                    ValidationUtils.checkValueExists(validation.max) &&
                    ValidationUtils.checkValueExists(validation.min)
            );
            const minDLExpiry = field.validations.find(
                (validation) =>
                    validation.type == "range" &&
                    validation.subType == "date" &&
                    validation.min &&
                    !validation.max && validation.setMaxWith == 'drivingLicenseExpiryDate'
            );
            if (minDLExpiry) {
                if (minDLExpiry.min === "CURRENT_DATE")
                minObj = `${moment().format("DD/MM/YYYY")}`;

            if (minDLExpiry.setMaxWith == 'drivingLicenseExpiryDate') {
                let drivingLicenseExpiryDate = field?.dependencies?.find(dependency => dependency.id == minDLExpiry.setMaxWith)?.value;
                if (drivingLicenseExpiryDate && !minDLExpiry?.max) {
                  maxObj = drivingLicenseExpiryDate;
                }
              }
            } else if (maxMinAge) {
                // max: 80
                // min: 0
                if (ValidationUtils.checkValueExists(maxMinAge.min)) {
                    maxObj = new Date();
                    maxObj.setFullYear(maxObj.getFullYear() - maxMinAge.min);
                }
                if (ValidationUtils.checkValueExists(maxMinAge.max)) {
                    minObj = new Date();
                    minObj.setFullYear(minObj.getFullYear() - maxMinAge.max);
                    minObj.setDate(minObj.getDate() + 1);
                }
            } else if (maxMin) {
                // max: 90
                // min: 18
                //minObj = new Date(maxMin.minDate);
                minObj = moment(maxMin.minDate, "DD/MM/YYYY", true);
                maxObj = new Date(maxMin.maxDate);
                maxObj = moment(maxMin.maxDate, "DD/MM/YYYY", true);
            } else if (min && !maxMin) {
                // max: 90
                // min: 18
                if (min && min.min) {
                    let minDate = moment(min.min, "DD/MM/YYYY", true);
                    if (minDate && minDate.isValid()) {
                        minObj = new Date(minDate);
                    }
                }
                if (field?.dependencies?.length > 0) {
                    const dependency = field.dependencies.find(dep => dep?.id === "travelStartDate");
                    if (dependency?.value) {
                      minObj = dependency.value;
                    }
                  }
            } else if (ValidationUtils.checkValueExists(maxMinDate)) {
                if (fieldId !== "travelStartDate") {
                    if (maxMinDate.min === "CURRENT_DATE") {
                        minObj = `${moment().format("DD/MM/YYYY")}`;
                    } else if (maxMinDate.min) {
                        minObj = maxMinDate.min;
                    }
                    maxObj = maxMinDate.max;
                }
            }
        }

        return {
            maxObj: maxObj,
            minObj: minObj,
        }
    }

    function inputManualDate (text, format='DD/MM/YYYY') {
        if (isCalendarShowing) {
            setIsCalendarShowing(false);
        }
        
        // Allow deletion - if user is clearing the field
        if (text === '') {
            setAge(null);
            onChange('', fieldId);
            return;
        }
        
        // Remove all non-digit characters
        const inputValue = text.replace(/\D/g, '');
        
        // Don't format if we're deleting (new length is less than current value length)
        const currentDigits = (value || '').replace(/\D/g, '');
        if (inputValue.length < currentDigits.length) {
            // User is deleting, just update with current input
            const parts = format.split(/[^A-Z]/);
            const seps = format.match(/[^A-Z]/g) || ['/'];
            let cursor = 0;
            let formattedValue = '';

            parts.forEach((p, i) => {
                const part = inputValue.slice(cursor, (cursor += p.length));
                if (part) {
                    formattedValue += part;
                    // Only add separator if we have more digits and this isn't the last part
                    if (part.length === p.length && i < parts.length - 1 && inputValue.length > cursor) {
                        formattedValue += seps[i] || '';
                    }
                }
            });

            onChange(formattedValue, fieldId);
            
            const date = moment(formattedValue, format, true);
            if (!date.isValid() && formattedValue) {
                setAge(null);
            }
            return;
        }
        
        // Format the input value with separators
        const parts = format.split(/[^A-Z]/);
        const seps = format.match(/[^A-Z]/g) || ['/'];

        let cursor = 0;
        let formattedValue = '';

        parts.forEach((p, i) => {
            const part = inputValue.slice(cursor, (cursor += p.length));
            if (part) {
                formattedValue += part;
                // Add separator only if part is complete and not the last part
                if (part.length === p.length && i < parts.length - 1) {
                    formattedValue += seps[i] || '';
                }
            }
        });

        const date = moment(formattedValue, format, true);
        if (!date.isValid() && formattedValue) {
            setAge(null);
        }
        onChange(formattedValue, fieldId);
    }
}

const styles = StyleSheet.create({
    container: {
        marginBottom: 8,
    },
    labelRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 8,
    },
    labelIcon: {
        width: 20,
        height: 20,
        marginRight: 8,
    },
    labelText: {
        fontSize: 14,
        fontWeight: '500',
        color: '#333',
        marginBottom: 8,
    },
    labelDynamic: {
        fontSize: 14,
        fontWeight: '500',
        color: '#333',
    },
    inputContainer: {
        borderWidth: 1,
        borderColor: '#ddd',
        borderRadius: 8,
        backgroundColor: '#fff',
        padding: 12,
    },
    dateInputWrapper: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    inputIcon: {
        width: 20,
        height: 20,
        marginRight: 8,
    },
    textInput: {
        flex: 1,
        fontSize: 14,
        color: '#333',
        paddingVertical: 4,
        minWidth: 100,
    },
    ageBadge: {
        backgroundColor: '#e3f2fd',
        color: '#1976d2',
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 4,
        fontSize: 12,
        fontWeight: '500',
        marginLeft: 'auto',
    },
    customerInfo: {
        fontSize: 12,
        color: '#666',
        marginTop: 4,
    },
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    calendarContainer: {
        backgroundColor: '#fff',
        borderRadius: 8,
        padding: 16,
        width: '90%',
        maxHeight: '80%',
    },
    calendarPlaceholder: {
        fontSize: 16,
        color: '#333',
        textAlign: 'center',
        marginBottom: 16,
    },
    closeButton: {
        backgroundColor: '#007AFF',
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 4,
        alignSelf: 'center',
    },
    closeButtonText: {
        color: '#fff',
        fontSize: 14,
        fontWeight: '500',
    },
    // Dynamic width styles
    width25: { width: '25%' },
    width50: { width: '50%' },
    width75: { width: '75%' },
    width100: { width: '100%' },
});

export default DateView;
