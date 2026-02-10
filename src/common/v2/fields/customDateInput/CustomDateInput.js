import {Platform, Text, TouchableOpacity, View} from 'react-native';
import React, {useEffect, useMemo, useState} from 'react';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import getColors from '../../../../utilities/Color';
import moment from 'moment';
import {useDetailTab} from '../../../../components/v2/quotesV2/HOC/ProductWise_Json/TabsHOC';
import ValidationUtils from '../../../../utilities/ValidationUtils';
import createStyles from './style';

const CustomDateInput = ({
  title = '',
  placeholder = '',
  value = '',
  disabled = false,
  onChange = () => {},
  errorMessageProp = '',
  isErrorProp = false,
  field,
  fieldId,
  ...props
}) => {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [isModalVisible, setModalVisible] = useState(false);
  const style = useMemo(() => createStyles(), []);
  const Colors = getColors();

  const {memoCache} = useDetailTab();

  useEffect(() => {
    const formattedDate = value ? moment(value, 'DD/MM/YYYY').toDate() : null;
    setSelectedDate(formattedDate);
  }, [value]);

  const toggleModal = () => {
    if (disabled) return;
    setModalVisible(prev => !prev);

    if (!selectedDate && fieldId === 'dateOfBirth') {
      const date = new Date();
      const formattedDate = moment(date).format('DD/MM/YYYY');
      onChange(formattedDate);
      setSelectedDate(date);
    }
  };

  const onDateChange = date => {
    if (date) {
      const formattedDate = moment(date).format('DD/MM/YYYY');
      setSelectedDate(date);
      onChange(formattedDate);
    }
    hideDatePicker();
  };

  function hideDatePicker() {
    setModalVisible(false);
  }

  function getMaxMin() {
    let maxObj = null;
    let minObj = null;
    if (field?.validations?.length) {
      const maxMinAge = field.validations.find(
        validation =>
          validation.type == 'range' &&
          validation.subType == 'age' &&
          ValidationUtils.checkValueExists(validation.max) &&
          ValidationUtils.checkValueExists(validation.min),
      );

      const maxMin = field.validations.find(
        validation =>
          validation.type == 'range' &&
          validation.subType == 'date' &&
          ValidationUtils.checkValueExists(validation.maxDate) &&
          ValidationUtils.checkValueExists(validation.minDate),
      );

      const min = field.validations.find(
        validation =>
          validation.type == 'range' &&
          validation.subType == 'date' &&
          validation.min &&
          !validation.max,
      );

      const maxMinDate = field?.validations?.find(
        validation =>
          validation.type == 'range' &&
          validation.subType == 'date' &&
          ValidationUtils.checkValueExists(validation.max) &&
          ValidationUtils.checkValueExists(validation.min),
      );
      const minDLExpiry = field.validations.find(
        validation =>
          validation.type == 'range' &&
          validation.subType == 'date' &&
          validation.min &&
          !validation.max &&
          validation.setMaxWith == 'drivingLicenseExpiryDate',
      );
      if (minDLExpiry) {
        if (minDLExpiry.min === 'CURRENT_DATE')
          minObj = `${moment().format('DD/MM/YYYY')}`;

        if (minDLExpiry.setMaxWith == 'drivingLicenseExpiryDate') {
          let drivingLicenseExpiryDate = field?.dependencies?.find(
            dependency => dependency.id == minDLExpiry.setMaxWith,
          )?.value;
          if (drivingLicenseExpiryDate && !minDLExpiry?.max) {
            maxObj = drivingLicenseExpiryDate;
          }
        }
      } else if (maxMinAge) {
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
        minObj = moment(maxMin.minDate, 'DD/MM/YYYY', true);
        maxObj = new Date(maxMin.maxDate);
        maxObj = moment(maxMin.maxDate, 'DD/MM/YYYY', true);
      } else if (min && !maxMin) {
        // max: 90
        // min: 18
        if (min && min.min) {
          let minDate = moment(min.min, 'DD/MM/YYYY', true);
          if (minDate && minDate.isValid()) {
            minObj = new Date(minDate);
          }
        }
        if (field?.dependencies?.length > 0) {
          const dependency = field.dependencies.find(
            dep => dep?.id === 'travelStartDate',
          );
          if (dependency?.value) {
            minObj = dependency.value;
            minObj = moment(minObj, 'DD/MM/YYYY').toDate();
          }
        }
      } else if (ValidationUtils.checkValueExists(maxMinDate)) {
        if (maxMinDate.min === 'CURRENT_DATE') {
          minObj = `${moment().format('DD/MM/YYYY')}`;
        } else if (maxMinDate.min) {
          minObj = maxMinDate.min;
          minObj = moment(minObj, 'DD/MM/YYYY').toDate();
        }
        maxObj = maxMinDate.max;
        maxObj = moment(maxObj, 'DD/MM/YYYY').toDate();
      }
    }
    return {
      maxObj: maxObj,
      minObj: minObj,
    };
  }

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
  } else if (
    fieldId &&
    (fieldId.includes('son') || fieldId.includes('daughter'))
  ) {
    actualYearObj = new Date();
    actualYearObj?.setFullYear(parseInt(year, 10) + 30);
    if (actualYearObj && max && actualYearObj?.getTime() > max.getTime()) {
      actualYearObj = new Date();
      actualYearObj?.setFullYear(actualYearObj?.getFullYear() - 1);
    } else if (
      actualYearObj &&
      min &&
      actualYearObj?.getTime() < min.getTime()
    ) {
      actualYearObj = new Date();
      actualYearObj?.setFullYear(min.getFullYear() + 1);
    }
  } else if (fieldId == 'registrationDate') {
    let modelYear = memoCache.modelYear && memoCache.modelYear?.id;
    let currentDate = new Date().getFullYear();
    let diffYear = currentDate - Number(modelYear);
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
    <View style={style.containerWrapper}>
      <View
        style={[
          style.container,
          isErrorProp && {borderColor: Colors.RED, borderWidth: 0.8},
          disabled && {borderColor: Colors.GRAY1},
        ]}>
        <Text
          disabled={disabled}
          onPress={toggleModal}
          numberOfLines={1}
          ellipsizeMode="tail"
          style={[
            selectedDate ? style.labelWithValue : style.label,
            isErrorProp && {color: Colors.RED},
            disabled && {color: Colors.GRAY1},
          ]}>
          {title || placeholder}
        </Text>

        {selectedDate && (
          <TouchableOpacity disabled={disabled} onPress={toggleModal}>
            <Text style={style.dateText}>
              {moment(selectedDate).format('DD/MM/YYYY')}
            </Text>
          </TouchableOpacity>
        )}
        {isModalVisible && (
          <DateTimePickerModal
            isVisible={isModalVisible}
            mode="date"
            display={Platform.OS === 'ios' ? 'inline' : 'calendar'}
            onConfirm={onDateChange}
            onCancel={hideDatePicker}
            date={
              selectedDate ? selectedDate : actualYearObj ? actualYearObj : max
            }
          />
        )}
      </View>
      {!!errorMessageProp && isErrorProp && (
        <Text style={style.errorMessage}>{errorMessageProp}</Text>
      )}
    </View>
  );
};

export default CustomDateInput;
