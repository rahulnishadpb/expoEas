//@libraries
import React, { useState } from "react";
import { View, Text, TouchableOpacity, Modal, ScrollView } from "react-native";
import DateTimePicker from '@react-native-community/datetimepicker';
import dayJs from "../../../../utils/dayJs";
//@utils
import { calWidth, getDateByDateType } from "../../../utils/formHelpers";
import { DATE_DEFAULT_FORMAT, DATE_TIME_FORMAT } from "../../../utils/constants";
import { styles } from "./style";

const CustomDateTimePicker_v2 = (props) => {
    const [isFocused, setIsFocused] = useState(false);
    const [showDatePicker, setShowDatePicker] = useState(false);
    const [showTimePicker, setShowTimePicker] = useState(false);
    const [selectedDate, setSelectedDate] = useState(value ? new Date(value) : new Date());
    
    const {
        fieldHeading = "",
        fieldDescription = "",
        fieldId,
        fieldIdx,
        attributes = {},
        value,
        error,
        validations,
        onChange = () => null,
        isMobile,
    } = props;

    const {
        width = "100%",
        isRangeEndDateDisable = false,
        isStartDateInclusive = true,
    } = attributes;

    /**
     * Handles the change event for the custom date time picker.
     */
    const _onChange = (value) => {
        let _val = value;
        if (value instanceof Date) {
            _val = dayJs(value).format(DATE_TIME_FORMAT);
        }
        onChange(_val, fieldId, fieldIdx);
    };

    const getValue = () => {
        let _val = null;

        if (!value) return _val;

        const formatedDate = dayJs(value, DATE_TIME_FORMAT, true);
        if (formatedDate.isValid()) {
            _val = formatedDate.toDate();
        }

        return _val;
    };

    /**
     * Retrieves the minimum and maximum date based on the provided validations.
     */
    function getMinMaxDate(validations = []) {
        if (!validations || !Array.isArray(validations)) {
            return {};
        }

        const validation = validations.find((validation) => validation.type === "range");
        if (!validation) {
            return {};
        }

        const { min, max, dailyStartTime, dailyEndTime, subType } = validation;

        let _min, _max, _dailyStartTime = {}, _dailyEndTime = {};

        if (subType === "date") {
            if (min === "CURRENT_DATE") _min = dayJs().add(1, "hour").format(DATE_TIME_FORMAT);
            if (max === "CURRENT_DATE") _max = dayJs().format(DATE_TIME_FORMAT);
        }

        if (dailyStartTime) {
            const [hours, minutes] = dailyStartTime.split(":").map(Number);
            _dailyStartTime = { hours, minutes };
        }
        if (dailyEndTime) {
            const [hours, minutes] = dailyEndTime.split(":").map(Number);
            _dailyEndTime = { hours, minutes };
        }

        return { maxDate: _max, minDate: _min, dailyStartTime: _dailyStartTime, dailyEndTime: _dailyEndTime };
    }

    const { maxDate, minDate, dailyStartTime, dailyEndTime } = getMinMaxDate(validations);

    const filterPassedTime = (time) => {
        const selectedTime = dayJs(time);

        const minAllowedTime = minDate ? dayJs(minDate, DATE_TIME_FORMAT) : null;

        let isAfterMinDate = true;
        let isAfterStartLimit = true;
        let isBeforeEndLimit = true;

        // Time should be after minDate
        if (minAllowedTime) {
            isAfterMinDate = selectedTime.isAfter(minAllowedTime);
        }

        // Time should be after dailyStartTime
        if (Object.keys(dailyStartTime).length > 0) {
            const startLimit = selectedTime
                .set('hour', dailyStartTime.hours)
                .set('minute', dailyStartTime.minutes)
                .set('second', 0)
                .set('millisecond', 0);

            isAfterStartLimit = selectedTime.isAfter(startLimit) || selectedTime.isSame(startLimit);
        }

        // Time should be before dailyEndTime
        if (Object.keys(dailyEndTime).length > 0) {
            const endLimit = selectedTime
                .set('hour', dailyEndTime.hours)
                .set('minute', dailyEndTime.minutes)
                .set('second', 0)
                .set('millisecond', 0);

            isBeforeEndLimit = selectedTime.isBefore(endLimit) || selectedTime.isSame(endLimit);
        }

        return isAfterMinDate && isAfterStartLimit && isBeforeEndLimit;
    };

    const filterDate = (date) => {
        return dayJs(date).isSameOrAfter(dayJs(minDate, DATE_TIME_FORMAT), 'day');
    };

    const handleDateChange = (event, selectedDate) => {
        setShowDatePicker(false);
        if (selectedDate) {
            const newDateTime = dayJs(selectedDate)
                .hour(dayJs(selectedDate).hour())
                .minute(dayJs(selectedDate).minute())
                .toDate();
            setSelectedDate(newDateTime);
            _onChange(newDateTime);
        }
    };

    const handleTimeChange = (event, selectedTime) => {
        setShowTimePicker(false);
        if (selectedTime) {
            const newDateTime = dayJs(selectedDate)
                .hour(selectedTime.getHours())
                .minute(selectedTime.getMinutes())
                .toDate();
            setSelectedDate(newDateTime);
            _onChange(newDateTime);
        }
    };

    const showDatePickerModal = () => {
        setIsFocused(true);
        setShowDatePicker(true);
    };

    const showTimePickerModal = () => {
        setIsFocused(true);
        setShowTimePicker(true);
    };

    const formatDisplayDateTime = (date) => {
        if (!date) return "Select";
        return dayJs(date).format("MMMM D, YYYY h:mm A");
    };

    const currentValue = getValue() || selectedDate;

    return (
        <View style={[styles.customDateRange, calWidth(width)]}>
            {fieldDescription && (
                <Text style={styles.customDateRangeDescription}>{fieldDescription}</Text>
            )}
            
            <View style={styles.dateTimePickerContainer}>
                <TouchableOpacity
                    style={[styles.dateTimeInput, isFocused && styles.focusedInput]}
                    onPress={showDatePickerModal}
                >
                    <Text style={[styles.dateTimeValue, !currentValue && styles.placeholderText]}>
                        {formatDisplayDateTime(currentValue)}
                    </Text>
                    <Text style={styles.calendarIcon}>📅</Text>
                </TouchableOpacity>
                
                <TouchableOpacity
                    style={[styles.timeButton, isFocused && styles.focusedInput]}
                    onPress={showTimePickerModal}
                >
                    <Text style={styles.timeButtonText}>⏰</Text>
                </TouchableOpacity>
                
                {fieldHeading && (
                    <Text style={[styles.customDateRangeTitle, (isFocused || currentValue) && styles.floatUp]}>
                        {fieldHeading}
                    </Text>
                )}
            </View>
            
            {error && !error.isValid && (
                <Text style={styles.inputError}>{error?.errorMessage}</Text>
            )}

            {showDatePicker && (
                <DateTimePicker
                    value={currentValue}
                    mode="date"
                    display="default"
                    onChange={handleDateChange}
                    maximumDate={maxDate ? new Date(maxDate) : undefined}
                    minimumDate={minDate ? new Date(minDate) : undefined}
                />
            )}

            {showTimePicker && (
                <DateTimePicker
                    value={currentValue}
                    mode="time"
                    display="default"
                    onChange={handleTimeChange}
                />
            )}
        </View>
    );
};

export default CustomDateTimePicker_v2;
