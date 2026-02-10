import { format, getMonth, getYear, parse } from 'date-fns';
import React, { useEffect, useState } from 'react';
import { View, Text } from 'react-native';
import { evaluateMinMaxDate } from '../../../../../../lib/utils';
import { GET_MONTH, VALIDATIONS_SUBTYPE, VALIDATIONS_TYPE } from '../../../../../../lib/validationConstant';
import ErrorMsg from '../../../../../errorMsg/ErrorMsg';
import MonthDropdown from './MonthDropdown';
import YearDropdown from './YearDropdown';
import styles from './MonthYearDropdown.styles';

function MonthYearDropdown({ field, handleChange, value, error }) {

  const [monthYear, setMonthYear] = useState({ month: null, year: null });

  const { fieldId, validations, label, attributes } = field;

  useEffect(() => {
      if (!!value) {
        try {
          // Handle both string and object value formats
          let dateString = typeof value === 'string' ? value : value.name || value;
          
          let date = parse(dateString, 'dd/MM/yyyy', new Date());
          let month = getMonth(date) + 1;
          let year = { id: getYear(date), name: getYear(date) };

          console.log('MonthYearDropdown parsed value:', { dateString, month, year });
          setMonthYear({ month, year });
        } catch (error) {
          console.error('MonthYearDropdown error parsing value:', error);
        }
      }

    },
    []
  )

  useEffect(() => {
      try{
        if (monthYear.month !== null && monthYear.year !== null) {
        // Both month and year are filled, call handleChange
        let monthString = monthYear.month?.toString().padStart(2, '0');

        // TODO : while proceeding we will convert it  to 01 date until we will use currentDate
        let dateString = `${new Date().getDate()}/${monthString}/${monthYear.year.name}`;
        let parsedDate = parse(dateString, 'dd/MM/yyyy', new Date())
        let formattedDate = format(parsedDate, 'dd/MM/yyyy')

        handleChange(formattedDate, fieldId);
      }
      } catch(err){
        console.log(err);
      }
    },
    [monthYear]
  );

  let yearOptions = [];
  let minDate = null;
  let maxDate = null;

  // First, try to get date range from validations
  if (Array.isArray(validations)) {
    for (const validation of validations) {
      if (validation.type === VALIDATIONS_TYPE.RANGE) {
        if (validation.subType === VALIDATIONS_SUBTYPE.DATE) {
          minDate = evaluateMinMaxDate(validation, 'min');
          maxDate = evaluateMinMaxDate(validation, 'max');
          break;
        }
      }
    }
  }

  // If not found in validations, check attributes
  if (!minDate && !maxDate && attributes) {
    if (attributes.minYear) {
      minDate = new Date(parseInt(attributes.minYear), 0, 1);
    }
    if (attributes.maxYear) {
      maxDate = new Date(parseInt(attributes.maxYear), 11, 31);
    }
  }

  // Generate year options
  if (minDate || maxDate) {
    yearOptions = getYearAndMonthOptions(minDate, maxDate);
  }


  function onMonthYearChange(value, type) {

    if (type === 'month') {
      setMonthYear(prev => ({ ...prev, month: value }));
    } else if (type === 'year') {
      setMonthYear(prev => ({ ...prev, year: value }))
    }
  }

  return (
    <View style={styles.container}>
      <View style={[
        styles.monthYearDropdown,
        (error && error != '') && styles.errorBorder
      ]}>
        <Text style={styles.dualFloatLabel}>{label}</Text>
        <View style={styles.dualDropYrMnth}>
          <YearDropdown
            onMonthYearChange={onMonthYearChange}
            monthYear={monthYear}
            validations={validations}
            options={yearOptions}
          />
          <MonthDropdown
            onMonthYearChange={onMonthYearChange}
            monthYear={monthYear}
            options={yearOptions}
          />
        </View>
      </View>
      {
        !!error &&
        <ErrorMsg msg={error} />
      }
    </View>
  )
}

export default MonthYearDropdown;

function getYearAndMonthOptions(minDate, maxDate) {
  const startYear = minDate
    ? minDate.getFullYear()
    : new Date().getFullYear();

  let endYear =
    maxDate
      ? maxDate.getFullYear()
      : new Date().getFullYear();

  let yearOptions = [];

  for (let year = startYear; year <= endYear; year++) {
    let monthOptions = [];
    if (year === endYear) {
      monthOptions = GET_MONTH
        .filter(month => {
          return year === endYear
            ? month.id <= maxDate.getMonth() + 1
            : month.id >= minDate.getMonth() + 1
        });
    } else {
      monthOptions = GET_MONTH;
    }

    yearOptions.push({ id: year, name: `${year}`, monthOptions });
  }
  return yearOptions;
}
