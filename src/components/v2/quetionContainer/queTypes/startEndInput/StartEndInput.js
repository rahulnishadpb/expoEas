import React, {useState, useEffect, useMemo} from 'react';
import {Platform, Text, TouchableOpacity, View} from 'react-native';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import {useDispatch, useSelector} from 'react-redux';
import {indivisuallScreenQuetion} from '../../Reducer';
import moment from 'moment';
import {isArray} from 'lodash';
import UseError from '../../../../../utilities/customHooks/UseError';
import createStyles from './style';
import getColors from '../../../../../utilities/Color';
import StorageUtils from '../../../../../utilities/StorageUtils';

const padTo2Digits = num => {
  return num.toString().padStart(2, '0');
};
const formatDate = date => {
  return [
    padTo2Digits(date.getDate()),
    padTo2Digits(date.getMonth() + 1),
    date.getFullYear(),
  ].join('/');
};

const StartEndInput = ({
  title = 'DOB',
  field = null,
  value = null,
  getValue = value => value,
  useAsCalender = false,
  isBackButtonPressed = false,
  from = null,
  disabled = false,
  ...props
}) => {
  const [isDatePickerVisible, setDatePickerVisibility] = useState(false);
  const [countryProductId, setCountryProductId] = useState(null);
  const [setTestValidations, setTestValue, isError, errorMessage] = UseError();
  const style = useMemo(() => createStyles(), []);
  const Colors = getColors();
  const [state, setState] = useState({
    [field.fieldId]: null,
  });
  useEffect(() => {
    const res = StorageUtils.getCountryProductId()
    setCountryProductId(res);
  }, []);

  useEffect(() => {
    setState({[field.fieldId]: value});
  }, [value]);

  useEffect(() => {
    setDatePickerVisibility(value ? false : useAsCalender || false);
  }, []);

  useEffect(() => {
    if (props.isSubmitHit) {
      if (isArray(field.validations)) {
        setTestValidations(field.validations);
        setTestValue(!value ? '' : value);
      } else {
        setTestValidations([{type: 'required'}]);
        setTestValue(!value ? '' : value);
      }
      // setTestValidations(field.validations);
      // setTestValue(!value ? '' : value);
    }
  }, [props.isSubmitHit]);
  useEffect(() => {
    if (props.isSubmitHit) {
      dispatch(indivisuallScreenQuetion({isError}));
    }
  }, [isError]);
  const dispatch = useDispatch();
  const states = useSelector(state => state.quetion);
  const [unFormmatedDate, setUnFormmatedDate] = useState(new Date());
  const showDatePicker = () => {
    setDatePickerVisibility(true);
  };

  const hideDatePicker = () => {
    setDatePickerVisibility(false);
  };

  const handleConfirm = (date, id) => {
    setUnFormmatedDate(date);
    date = formatDate(date);
    getValue({[id]: date});
    setState({[id]: date});
    if (useAsCalender || isBackButtonPressed) {
      let updatedState = {};
      let params = {};
      if (props.nextJsonHandler) {
        updatedState = {...states, [id]: date};
        params = {...states, [id]: date};
        props.nextJsonHandler({
          ...updatedState,
        });
      } else {
        updatedState = {currentIndex: states.currentIndex + 1};
        if (id == 'travelStartDate') {
          params = {
            ...updatedState,
            ...params,
            ...(states.isAnnualTrip?.id && {...updatedState}),
            [id]: date,
            ['travelEndDate']: null,
          };
          dispatch(
            indivisuallScreenQuetion({
              ...(states.isAnnualTrip?.id && {...updatedState}),
              [id]: date,
              ['travelEndDate']: null,
              isError: false,
              isSubmitHit: false,
              isBackButtonPressed: false,
            }),
          );
        } else {
          params = {
            ...updatedState,
            ...params,
            [id]: date,
            ...(!states['travelStartDate'] && {['travelStartDate']: date}),
          };
          dispatch(
            indivisuallScreenQuetion({
              ...updatedState,
              [id]: date,
              ...(!states['travelStartDate'] && {['travelStartDate']: date}),
              isError: false,
              isSubmitHit: false,
              isBackButtonPressed: false,
            }),
          );
        }
      }
      props?.onProceedPressHandler?.(params);
    } else {
      let params = {};
      if (id == 'travelStartDate') {
        params = {
          ...params,
          ...{
            [id]: date,
            ['travelEndDate']: null,
          },
        };
      } else {
        params = {
          ...params,
          ...{
            [id]: date,
            ...(!states['travelStartDate'] && {['travelStartDate']: date}),
          },
        };
      }
      // dispatch(
      //   indivisuallScreenQuetion({
      //     [id]: date,
      //     isError: false,
      //     isSubmitHit: false,
      //     isBackButtonPressed: false,
      //   }),
      // );

      props?.onProceedPressHandler?.(params);
    }
    if (isArray(field.validations)) {
      setTestValidations(field.validations);
      setTestValue(date);
      console.log(field, date, 'fieldfieldfieldfield');
    } else {
      setTestValidations([{type: 'required'}]);
      setTestValue(date);
    }
    // setTestValidations(field.validations);
    // setTestValue(date);
    hideDatePicker();
  };

  const getCurrentYearDifference = date => {
    const diff = new Date().getFullYear() - new Date(date).getFullYear();
    return diff;
  };
  // const d = new Date();
  // let minDate =
  //   field.fieldId === 'travelEndDate'
  //     ? states['travelStartDate']
  //       ? moment(states['travelStartDate'], 'DD/MM/YYYY').toDate()
  //       : d
  //     : d;
  // let maxDate = new Date(d.getFullYear() + 99, d.getMonth(), d.getDate());
  // // let rangeValidate = isArray(field.validations) && field.validations.find(
  // //   validation => validation.type == 'range',
  // // );
  // // if (rangeValidate) {
  // //   if (rangeValidate.subType == 'age') {
  // //     minDate = new Date(
  // //       d.getFullYear() - rangeValidate.max,
  // //       d.getMonth(),
  // //       d.getDate(),
  // //     );
  // //     maxDate = new Date(
  // //       d.getFullYear() - rangeValidate.min,
  // //       d.getMonth(),
  // //       d.getDate(),
  // //     );
  // //   } else if (rangeValidate.subType == 'date') {
  // //     minDate = rangeValidate.min
  // //       ? moment(rangeValidate.min, 'DD/MM/YYYY').toDate()
  // //       : minDate;
  // //     maxDate = rangeValidate.max
  // //       ? moment(rangeValidate.max, 'DD/MM/YYYY').toDate()
  // //       : maxDate;
  // //   }
  // // }

  const d = new Date();
  let minDate = new Date(d.getFullYear() - 99, d.getMonth(), d.getDate());
  let maxDate = new Date(d.getFullYear() + 99, d.getMonth(), d.getDate());

  let rangeValidate = field.validations.filter(
    validation => validation.type == 'range',
  );
  if (rangeValidate && rangeValidate.length) {
    rangeValidate = rangeValidate[rangeValidate.length - 1];
  }
  if (rangeValidate) {
    if (rangeValidate.subType == 'age') {
      minDate = new Date(
        d.getFullYear() - rangeValidate.max,
        d.getMonth(),
        d.getDate(),
      );
      maxDate = new Date(
        d.getFullYear() - rangeValidate.min,
        d.getMonth(),
        d.getDate(),
      );
    } else if (rangeValidate.subType == 'date') {
      minDate =
        field.fieldId === 'travelEndDate'
          ? moment(states['travelStartDate'], 'DD/MM/YYYY').toDate()
          : rangeValidate.min
          ? moment(rangeValidate.min, 'DD/MM/YYYY').toDate()
          : minDate;
      maxDate = rangeValidate.max
        ? moment(rangeValidate.max, 'DD/MM/YYYY').toDate()
        : maxDate;
    }
  }
  console.log(states[field.fieldId], 'states[field.fieldId]');
  return (
    <View>
      {(useAsCalender || countryProductId == 2) && (
        <View>
          <Text
            numberOfLines={4}
            style={[
              style.useAsCalender,
              (isError || props.errorMsg) && {color: Colors.RED},
            ]}>
            {title}
          </Text>
        </View>
      )}
      <View
        style={[
          isError || props.errorMsg
            ? style.dobMainContainerError
            : style.dobMainContainer,
          disabled && {opacity: 0.5},
        ]}>
        <View>
          {!useAsCalender && countryProductId != 2 && (
            <View style={state[field.fieldId] ? style.label : style.labelGray}>
              <Text
                disabled={disabled}
                onPress={() => {
                  showDatePicker();
                }}
                style={
                  isError || props.errorMsg
                    ? style.labelTextError
                    : state[field.fieldId]
                    ? from == 'CheckBoxDob'
                      ? style.labelTextCheckBoxDob
                      : style.labelText
                    : style.labelTextGray
                }>
                {title}
              </Text>
            </View>
          )}
          <TouchableOpacity
            disabled={disabled}
            onPress={() => {
              showDatePicker();
            }}>
            <View style={style.textInputSection}>
              <Text
                style={[
                  style.textDobTextSection,
                  (isError || props.errorMsg) && {color: Colors.RED},
                ]}>
                {state[field.fieldId] ||
                  (field?.fieldId == 'dateOfBirth' ||
                  field?.label === 'Date of birth'
                    ? 'Select date of birth'
                    : 'Select date')}
              </Text>
              {getCurrentYearDifference(unFormmatedDate) > 0 && (
                <View style={style.textYearsSection}>
                  <Text style={style.textYears}>{`${getCurrentYearDifference(
                    unFormmatedDate,
                  )} years`}</Text>
                </View>
              )}
            </View>
          </TouchableOpacity>
        </View>

        {isDatePickerVisible && (
          <DateTimePickerModal
            isVisible={isDatePickerVisible}
            mode="date"
            display={Platform.OS === 'ios' ? 'inline' : 'calendar'}
            onConfirm={date => handleConfirm(date, [field.fieldId])}
            onCancel={hideDatePicker}
            date={
              states[field.fieldId]
                ? moment(states[field.fieldId], 'DD/MM/YYYY').toDate()
                : minDate
            }
            // date={
            //   states[field.fieldId]
            //     ? moment(states[field.fieldId], 'DD/MM/YYYY').toDate()
            //     : moment(new Date(), 'DD/MM/YYYY').toDate()
            // }
            maximumDate={maxDate}
            minimumDate={minDate}
            customHeaderIOS={() => (
              <View style={style.lightHeader}>
                <Text style={style.lightText}>{field?.label}</Text>
              </View>
            )}
            customHeaderAndroid={() => (
              <View style={style.lightHeader}>
                <Text style={style.lightText}>{field?.label}</Text>
              </View>
            )}
          />
        )}
      </View>
      {errorMessage !== '' && (
        <View>
          <Text style={style.errorMessage}>{`${errorMessage}`}</Text>
        </View>
      )}
      {props.errorMsg && (
        <View>
          <Text style={style.errorMessage}>{`${props.errorMsg}`}</Text>
        </View>
      )}
    </View>
  );
};

export default StartEndInput;
