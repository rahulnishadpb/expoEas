import { format, isValid, parse, differenceInYears, startOfDay } from 'date-fns';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { checkConstraintValidation, formatDateString, getMinAndMAxDate, isValidationHasString } from '../../../../../../helper/form.helper';
import { isValueExists } from '../../../../../../lib/utils';
import ErrorMsg from '../../../../../errorMsg/ErrorMsg';
import OptionalTag from '../../../../../optionalTag/OptionalTag';
import Tooltip from '../../../../../tooltip/Tooltip';
import { useForm } from '../../../FormContext';
import { Text, View, TouchableOpacity } from 'react-native';
import { Calendar } from 'react-native-calendars';
import ParseHTML from '../../../../../../../../../../common/html/ParseHTML';
import createStyles from './style';
import { useSelector } from 'react-redux';
import getColors from '../../../../../../../../../../utilities/Color';

function DateField({ field, value, handleChange, error, oldValue }) {

  const { label, fieldId, info, validations, attributes, metadata = {} } = field;

  const { formState, constraints } = useForm();

  const [toggleCalendar, setToggleCalendar] = useState(false);
  const [minimumDate, setMinimumDate] = useState(null);
  const [maximumDate, setMaximumDate] = useState(null);
  const [age, setAge] = useState(null);
  const [note, setNote] = useState(null);

  const inputRef = useRef(null);
  const styles = useMemo(() => createStyles(), []);
  const Colors = useMemo(() => getColors(), []);

  const calendarTheme = useMemo(() => ({
    backgroundColor: Colors.CALENDAR_BACKGROUND,
    calendarBackground: Colors.CALENDAR_BACKGROUND,
    textSectionTitleColor: Colors.CALENDAR_HEADER_TEXT,
    selectedDayBackgroundColor: Colors.CALENDAR_SELECTED_BG,
    selectedDayTextColor: Colors.CALENDAR_SELECTED_TEXT,
    todayTextColor: Colors.CALENDAR_TODAY_TEXT,
    dayTextColor: Colors.CALENDAR_DAY_TEXT,
    textDisabledColor: Colors.CALENDAR_DAY_DISABLED,
    dotColor: Colors.CALENDAR_SELECTED_BG,
    selectedDotColor: Colors.CALENDAR_SELECTED_TEXT,
    arrowColor: Colors.CALENDAR_ARROW,
    monthTextColor: Colors.CALENDAR_HEADER_TEXT,
    indicatorColor: Colors.CALENDAR_SELECTED_BG,
    textDayFontWeight: '300',
    textMonthFontWeight: 'bold',
    textDayHeaderFontWeight: '300',
    textDayFontSize: 16,
    textMonthFontSize: 16,
    textDayHeaderFontSize: 13,
  }), [Colors]);

  const parsedMetaData = useMemo(() => {
    if (typeof metadata === 'object' && metadata !== null) { return metadata; }

    return typeof metadata === 'string' ? JSON.parse(metadata) : {};
  }, [metadata]);

  useEffect(() => {
    const dl_EmiratesExpiryDate = [];

    const isNewPolicyStartDateSpecial = isValidationHasString(validations, '${DL_OR_EMIRATES_EXPIRY_DATE}');

    if (isNewPolicyStartDateSpecial) {
      const drivingLicenseExpiryDate = formState.drivingLicenseExpiryDate.value;
      const emiratesIdExpiryDate = formState.emiratesIdExpiryDate.value;

      if (isValueExists(drivingLicenseExpiryDate) && constraints[formState.drivingLicenseExpiryDate.path]?.valid
      ) {
        dl_EmiratesExpiryDate.push({ drivingLicenseExpiryDate });
      }
      if (isValueExists(emiratesIdExpiryDate) && constraints[formState.emiratesIdExpiryDate.path]?.valid) {
        dl_EmiratesExpiryDate.push({ emiratesIdExpiryDate });
      }
    }

    const { minDate, maxDate } = isNewPolicyStartDateSpecial && isValueExists(dl_EmiratesExpiryDate)
      ? getMinAndMAxDate(validations, dl_EmiratesExpiryDate, {...formState})
      : getMinAndMAxDate(validations, null, {...formState});


    setMaximumDate(maxDate);
    setMinimumDate(minDate);

  }, [fieldId, formState, validations]);

  useEffect(() => {
    if (value && attributes?.calculateYears) {
      try{
        const parsedDate = parse(value, 'dd/MM/yyyy', new Date());
        if (isValid(parsedDate)) {
          setAge(Math.floor(differenceInYears(new Date(), parsedDate)));
        }
      } catch(err){
        console.log('While date parsing', err);
      }
    }
    if (parsedMetaData?.note) {
      const isValidCondition = checkConstraintValidation(parsedMetaData?.note, { [fieldId]: value }, constraints);

      if (isValidCondition) {
        setNote(parsedMetaData?.note?.message);
      } else {
        setNote(null);
      }
    }
  }, [value]);

  function handleInputClick(event) {
    event.stopPropagation();
    setToggleCalendar(!toggleCalendar);
  }

  let formattedVal = value ? formatDateString(value) : null;

  const parseDate = (dateStr) => {
    try{
      const parsedDate = parse(dateStr, 'dd/MM/yyyy', new Date());
      return isValid(parsedDate) ? parsedDate : null;
    } catch(err){
      return null;
    }
    
  };

  let isRequired = validations?.filter((v) => v.type === 'required')?.length;

  const formatToYYYYMMDD = (date) => {
    const d = new Date(date);
    return d.toDateString();
  };
  const [selectedDate, setSelectedDate] = useState(
    value && formattedVal ? parseDate(formattedVal) : new Date()
  );

  const onDayPress = (date) => {
    const jsDate = new Date(date.dateString); // Correctly create Date from dateString
    const formattedDate = format(jsDate, 'dd/MM/yyyy');

    handleChange(formattedDate, fieldId);
    setToggleCalendar(false);
  };

  function areDatesEqual(date1, date2) {
    function parseDate(str) {
      let parts;
      if (/^\d{4}-\d{2}-\d{2}$/.test(str)) {
        parts = str.split("-");
        return new Date(parts[0], parts[1] - 1, parts[2]);
      }
      if (/^\d{2}\/\d{2}\/\d{4}$/.test(str)) {
        parts = str.split("/");
        return new Date(parts[2], parts[1] - 1, parts[0]);
      }
      return null;
    }
    const d1 = parseDate(date1);
    const d2 = parseDate(date2);
    if (!d1 || !d2) return false;
    return (
      d1.getFullYear() === d2.getFullYear() &&
      d1.getMonth() === d2.getMonth() &&
      d1.getDate() === d2.getDate()
    );
  }

  const disableWeekends = attributes?.disableWeekends
    ? (day) => {
      const dayOfWeek = new Date(day.dateString).getDay();
      return dayOfWeek === 0 || dayOfWeek === 6; // Sunday = 0, Saturday = 6
    }
    : () => false;

  return (
    <View style={[styles.calOuter, attributes?.disabled && styles.calOuterDisabled]}>
      <View style={styles.dateInputWrapper}>
        <View style={[styles.upldFloting]}>
          <View style={[styles.inpLabel, styles.floatLbl]}>
            <Text style={styles.inpTextVal} title={label}>{label}</Text>
            {!isRequired && <OptionalTag />}
            {
              info &&
              <Tooltip info={info} />
            }
          </View>
        </View>
        <View style={styles.calTouch}>
          <TouchableOpacity
            ref={inputRef}
            id={fieldId}
            onPress={attributes?.disabled ? () => { } : handleInputClick}
            style={styles.dateInputBox}
          >
            <View >
              {formattedVal ?  <Text style={styles.formattedText}>{formattedVal}</Text> :
                <Text style={styles.selectDateText}>{'Select date'}</Text>
              }
            </View>
            {age !== null && (
              <View style={styles.ageBadge}>
                <Text style={styles.ageBadgeText}>
                  {`${age} year${age <= 1 ? '' : 's'}`}
                </Text>
              </View>
            )}
          </TouchableOpacity>
        </View>

      </View>
      {
        error &&
        <View style={styles.errorContainer}>
          <ErrorMsg msg={error} />
        </View>
      }
      {
        toggleCalendar &&
        <View style={styles.calendarContainer}>
          <Calendar
            // key={`calendar-${myaccountState.isDarkMode}`}
            current={value && formattedVal ? parseDate(formattedVal).toDateString() : new Date().toDateString()}
            minDate={minimumDate ? formatToYYYYMMDD(minimumDate.toDateString()) : undefined}
            maxDate={maximumDate ? formatToYYYYMMDD(maximumDate.toDateString()) : undefined}
            theme={calendarTheme}
            dayComponent={({ date, state }) => {
              const disabled = disableWeekends(date);
              const isSelected = areDatesEqual(date.dateString, formattedVal);
              const isToday = state === 'today';
              
              return (
                <TouchableOpacity
                  disabled={disabled}
                  onPress={state === 'disabled' ? () => { } : () => onDayPress(date)}
                  style={[
                    styles.dayButton,
                    disabled && styles.dayButtonDisabled,
                    {
                      backgroundColor: isToday 
                        ? (isSelected ? Colors.CALENDAR_SELECTED_BG : Colors.CALENDAR_TODAY_BG) 
                        : isSelected 
                          ? Colors.CALENDAR_SELECTED_BG 
                          : 'transparent',
                    }
                  ]}
                >
                  <View>
                    <Text
                      style={[
                        styles.dayText,
                        {
                          color: state === 'disabled' 
                            ? Colors.CALENDAR_DAY_DISABLED 
                            : (isSelected ? Colors.CALENDAR_SELECTED_TEXT : Colors.CALENDAR_DAY_TEXT),
                          fontWeight: isToday ? 'bold' : 'normal',
                        }
                      ]}
                    >
                      {date.day}
                    </Text>
                  </View>
                </TouchableOpacity>
              );
            }}
          />
        </View>
      }
      {
        oldValue && !error &&
        <TouchableOpacity onPress={() => handleChange(oldValue, fieldId)} style={styles.oldValueContainer}>
          <Text style={styles.oldValueLabel}>Last value:</Text>
          <Text style={styles.oldValueText}>{`${oldValue}`}</Text>
        </TouchableOpacity>
      }
      {
        note && <ParseHTML htmlContent={note} />
      }
    </View>
  );
}

export default DateField;
