import React, {useState, useEffect} from 'react';
import {Platform, Text, TouchableOpacity, View} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import {indivisuallScreenQuetion} from '../../Reducer';
import {myAccountQuestion} from '../../../myAccount/Reducer';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import moment from 'moment';
import OptionCard from '../optionCard/OptionCard';
import {isArray} from 'lodash';
import UseError from '../../../../../utilities/customHooks/UseError';
import style from './style';
import {quoteScreenQuestion} from '../../../../../../Reducer';
import {useMemo} from 'react';
import createStyles from './style';
import Strings from '../../../../../utilities/Strings';
import {useIsFocused} from '@react-navigation/native';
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

const DobInput = ({
  title = 'DOB',
  field = null,
  value = null,
  getValue = value => value,
  useAsCalender = false,
  isBackButtonPressed = false,
  from = null,
  isErrorOccured = false,
  errorOccuredMessage = '',
  showIndividualFields = false,
  ...props
}) => {
  const style = useMemo(() => createStyles(), []);
  const [isErrorOccuredNew, setIsErrorOccuredNew] = useState(false);
  const [isDatePickerVisible, setDatePickerVisibility] = useState(false);
  const [setTestValidations, setTestValue, isError, errorMessage] = UseError();
  const [state, setState] = useState({
    [field.fieldId]: value || null,
  });
  const isFocused = useIsFocused();
  useEffect(() => {
    dispatcher({
      isError: isError,
    });
    setIsErrorOccuredNew(isError);
  }, [isError]);
  useEffect(() => {
    setIsErrorOccuredNew(isErrorOccured);
  }, [isErrorOccured]);
  useEffect(() => {
    dispatcher({isError: isErrorOccuredNew});
  }, [isErrorOccuredNew]);
  useEffect(() => {
    if (isFocused) {
      setUnFormmatedDate(value);
    }
    setState({
      [field.fieldId]: value || null,
    });
  }, [value, isFocused]);

  useEffect(() => {
    setDatePickerVisibility(value ? false : useAsCalender || false);
  }, []);

  useEffect(() => {
    const updateValidationsAndValue = () => {
      if (isArray(field.validations)) {
        setTestValidations(field.validations);
      } else {
        setTestValidations([{type: 'required'}]);
      }
      setTestValue(value || '');
    };

    if (showIndividualFields && isFocused) {
      updateValidationsAndValue();
    } else if (!showIndividualFields && props.isSubmitHit) {
      updateValidationsAndValue();
    }
  }, [props.isSubmitHit, isFocused]);

  const dispatch = useDispatch();
  const dispatcher = params => {
    if (from == 'My_Account') {
      return dispatch(myAccountQuestion({...params}));
    } else if (from == 'quote') {
      return dispatch(quoteScreenQuestion({...params}));
    } else {
      return dispatch(indivisuallScreenQuetion({...params}));
    }
  };
  const states = useSelector(state => {
    switch (from) {
      case 'My_Account':
        return state.myaccount;
      case 'quote':
        return state.APIWrapperReducer;

      default:
        return state.quetion;
    }
  });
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
      if (props.nextJsonHandler) {
        updatedState = {...states, [id]: date};
        props.nextJsonHandler({
          ...updatedState,
        });
      } else {
        updatedState = {[id]: date, currentIndex: states.currentIndex + 1};
        dispatcher({
          ...updatedState,
          isError: false,
          isSubmitHit: false,
          isBackButtonPressed: false,
        });
      }
    } else {
      dispatcher({
        [id]: date,
        isError: false,
        isSubmitHit: false,
        isBackButtonPressed: false,
      });
    }
    if (isArray(field.validations)) {
      setTestValidations(field.validations);
      setTestValue(date);
    } else {
      setTestValidations([{type: 'required'}]);
      setTestValue(date);
    }
    // setTestValidations(field.validations);
    // setTestValue(date);
    hideDatePicker();
  };

  const getCurrentYearDifference = date => {
    date = moment(date, 'DD/MM/YYYY').toDate(); // Convert to Date object
    const diff = new Date().getFullYear() - new Date(date).getFullYear();
    return diff;
  };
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
      minDate = rangeValidate.min
        ? moment(rangeValidate.min, 'DD/MM/YYYY').toDate()
        : minDate;
      maxDate = rangeValidate.max
        ? moment(rangeValidate.max, 'DD/MM/YYYY').toDate()
        : maxDate;
    }
  }
  let fieldId = field.fieldId;
  let isDOBField = fieldId.toLowerCase().includes('dateOfBirth'.toLowerCase());

  let fieldValue =
    state[field.fieldId] == '0000-00-00 00:00:00' ? null : state[field.fieldId];
  let actualDate = moment(new Date(), 'DD/MM/YYYY').toDate();
  if (!fieldValue && (fieldId == 'dateOfBirth' || isDOBField)) {
    actualDate = new Date();
    actualDate.setFullYear(actualDate.getFullYear() - 30);
  } else if (fieldValue) {
    const timestamp1 = fieldValue;
    const timestamp2 = new Date();
    const isBeforeDate = moment(timestamp1).isBefore(timestamp2, 'days');

    actualDate = isBeforeDate
      ? moment(new Date(), 'DD/MM/YYYY').toDate()
      : moment(fieldValue, 'DD/MM/YYYY').toDate();
  }
  // alert( state[field.fieldId])
  return (
    <View>
      {useAsCalender && (
        <View>
          <Text numberOfLines={4} style={style.useAsCalender}>
            {title}
          </Text>
        </View>
      )}
      <View
        style={
          isError || isErrorOccuredNew
            ? style.dobMainContainerError
            : style.dobMainContainer
        }>
        <View>
          {!useAsCalender && (
            <View style={state[field.fieldId] ? style.label : style.labelGray}>
              <Text
                onPress={() => {
                  showDatePicker();
                }}
                numberOfLines={1}
                style={
                  isError || isErrorOccuredNew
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
            onPress={() => {
              showDatePicker();
            }}>
            <View style={style.textInputSection}>
              <Text style={style.textDobTextSection}>
                {(state[field.fieldId] == '0000-00-00 00:00:00'
                  ? null
                  : state[field.fieldId]) ||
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
        {console.log(actualDate, maxDate, 'maxDatemaxDatemaxDate')}
        {isDatePickerVisible && (
          <DateTimePickerModal
            isVisible={isDatePickerVisible}
            mode="date"
            display={Platform.OS === 'ios' ? 'inline' : 'calendar'}
            onConfirm={date => handleConfirm(date, [field.fieldId])}
            onCancel={hideDatePicker}
            date={actualDate ? actualDate : maxDate}
            maximumDate={maxDate}
            minimumDate={minDate}
          />
        )}
      </View>
      {isErrorOccuredNew &&
        ((errorOccuredMessage !== '' && errorOccuredMessage !== null) ||
          (errorMessage !== '' && errorMessage !== null)) && (
          <View>
            <Text style={style.errorMessage}>{`${
              errorMessage || errorOccuredMessage
            }`}</Text>
          </View>
        )}
      {useAsCalender &&
        state[field.fieldId] &&
        !(isError || isErrorOccuredNew) && (
          <TouchableOpacity
            onPress={() => {
              if (useAsCalender || isBackButtonPressed) {
                dispatcher({
                  [field.fieldId]: state[field.fieldId],
                  currentIndex: states.currentIndex + 1,
                });
                let updatedState = {
                  ...states,
                  [field.fieldId]: state[field.fieldId],
                };
                if (props.nextJsonHandler) {
                  props.nextJsonHandler(updatedState);
                }
              }
            }}
            style={{width: '40%', margin: 5}}>
            <Text style={style.currentlySelected}>
              {Strings.CURRENTLY_SELECTED}
            </Text>
            <OptionCard
              textCenter={true}
              isActive={true}
              text={state[field.fieldId]}
            />
          </TouchableOpacity>
        )}
    </View>
  );
};

export default DobInput;
