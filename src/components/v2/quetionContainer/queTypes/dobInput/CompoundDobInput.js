import React, {useState, useEffect, useMemo} from 'react';
import {Platform, Text, TouchableOpacity, View} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import {indivisuallScreenQuetion} from '../../Reducer';
import {myAccountQuestion} from '../../../myAccount/Reducer';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import moment from 'moment';
import OptionCard from '../optionCard/OptionCard';
import {isArray} from 'lodash';
import UseError from '../../../../../utilities/customHooks/UseError';
import {quoteScreenQuestion} from '../../../../../../Reducer';
import {SvgUri} from 'react-native-svg';
import createStyles from './style';
import getColors from '../../../../../utilities/Color';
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

const CompoundDobInput = ({
  title = 'DOB',
  field = null,
  value = null,
  getValue = value => value,
  useAsCalender = false,
  isBackButtonPressed = false,
  from = null,
  ...props
}) => {
  const style = useMemo(() => createStyles(), []);
  const [isDatePickerVisible, setDatePickerVisibility] = useState(false);
  const [isErrorOccured, setIsErrorOccured] = useState(false);
  const [setTestValidations, setTestValue, isError, errorMessage] = UseError();
  const Colors = getColors();
  const [state, setState] = useState({
    [field.fieldId]: value || null,
  });
  useEffect(() => {
    setState({
      [field.fieldId]: value || null,
    });
  }, [value]);
  useEffect(() => {
    setIsErrorOccured(props.isError);
  }, [props.isError]);

  useEffect(() => {
    setDatePickerVisibility(value ? false : useAsCalender || false);
  }, []);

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
    setIsErrorOccured(false);
    hideDatePicker();
  };

  const getCurrentYearDifference = date => {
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
  let actualDate = null;
  if (!fieldValue && (fieldId == 'dateOfBirth' || isDOBField)) {
    actualDate = new Date();
    actualDate.setFullYear(actualDate.getFullYear() - 30);
  } else if (fieldValue) {
    actualDate = moment(fieldValue, 'DD/MM/YYYY').toDate();
  }
  return (
    <View>
      {useAsCalender && (
        <View>
          <Text numberOfLines={4} style={style.useAsCalender}>
            {title}
          </Text>
        </View>
      )}
      {!useAsCalender && (
        <View>
          <Text
            numberOfLines={1}
            style={
              isErrorOccured
                ? style.labelTextError
                : [style.labelText, {color: Colors.V2_Text}]
            }>
            {title}
          </Text>
        </View>
      )}
      <View
        style={{
          flexDirection: 'row',
          width: '100%',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}>
        <View
          style={[
            isErrorOccured
              ? style.dobMainContainerError
              : style.dobMainContainer,
            {width: '80%'},
          ]}>
          <View>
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
        <TouchableOpacity
          onPress={() => {
            showDatePicker();
          }}>
          <SvgUri
            uri={
              'https://cdn.policybazaar.ae/pbuae/images/calendaricon-banner-6.svg'
            }
            height={40}
            width={40}
          />
        </TouchableOpacity>
      </View>

      {errorMessage !== '' && (
        <View>
          <Text style={style.errorMessage}>{`${errorMessage}`}</Text>
        </View>
      )}
      {useAsCalender && state[field.fieldId] && (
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
          <Text style={style.currentlySelected}>Currently selected</Text>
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

export default CompoundDobInput;
