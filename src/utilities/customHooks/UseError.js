import React, {useEffect, useState} from 'react';
import moment from 'moment';
const getCurrentYearDifference = date => {
  const diff = new Date().getFullYear() - moment(date, 'DD/MM/YYYY').year();
  return diff;
};
const getDateComparison = (date, minDate, maxDate) => {
  const diffFromMin = minDate
    ? moment(date, 'DD/MM/YYYY').diff(moment(minDate, 'DD/MM/YYYY'), 'days')
    : 1;
  const diffFromMax = maxDate
    ? moment(maxDate, 'DD/MM/YYYY').diff(moment(date, 'DD/MM/YYYY'), 'days')
    : 1;
  return diffFromMin * diffFromMax;
};

const UseError = () => {
  const [validations, setTestValidations] = useState(null);
  const [value, setTestValue] = useState(null);
  const [isError, setisError] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    let shouldCheckNextValidation = true;
    validations &&
      validations.length > 0 &&
      validations.map((validation, i) => {
        if (shouldCheckNextValidation && !checkValidation(validation, value)) {
          shouldCheckNextValidation = false;
          return;
        }
      });
  }, [value, validations]);

  const checkValidation = (validation, value) => {
    switch (validation?.type) {
      case 'required':
        return isRequiredField(value, validation.errorMessage);

        break;
      case 'regex':
        return isRegexFullfilled(
          value,
          validation.errorMessage,
          validation.pattern,
        );

        break;
      case 'range':
        return isRangeValid(
          value,
          validation.errorMessage,
          validation.subType,
          validation.max,
          validation.min,
        );

        break;
      case 'date':
        return isValidDate(value, validation.errorMessage);

        break;

      default:
        break;
    }
  };
  const isValidDate = (dateStr, errorMsg) => {
    const regex = /^\d{2}\/\d{2}\/\d{4}$/;

    if (!dateStr || dateStr.match(regex) === null || !dateStr.match(regex)) {
      return false;
    }

    const [day, month, year] = dateStr.split('/');

    const isoFormattedStr = `${year}-${month}-${day}`;

    const date = new Date(isoFormattedStr);

    const timestamp = date.getTime();

    if (typeof timestamp !== 'number' || Number.isNaN(timestamp)) {
      return false;
    }
    if (!date.toISOString().startsWith(isoFormattedStr)) {
      setErrorMessage(errorMsg);
      setisError(true);
      return false;
    } else {
      setErrorMessage('');
      setisError(false);
      return true;
    }
  };
  const isRequiredField = (value, errorMsg) => {
    if (
      value === null ||
      value === undefined ||
      value === '' ||
      value === false
    ) {
      setErrorMessage(errorMsg);
      setisError(true);
      return false;
    } else {
      setErrorMessage('');
      setisError(false);
      return true;
    }
  };
  const isRegexFullfilled = (value, errorMsg, pattern) => {
    pattern = new RegExp(pattern);
    if (!pattern.test(value)) {
      setErrorMessage(errorMsg);
      setisError(true);
      return false;
    } else {
      setErrorMessage('');
      setisError(false);
      return true;
    }
  };

  const isRangeValid = (value, errorMsg, subType, max, min) => {
    const diff = getCurrentYearDifference(value);

    if (subType == 'age') {
      if (!(diff >= min && diff <= max - 1)) {
        setErrorMessage(errorMsg);
        setisError(true);
        return false;
      } else {
        setErrorMessage('');
        setisError(false);
        return true;
      }
    } else if (subType == 'date') {
      const diff = getDateComparison(value, min, max);
      if (diff < 0 || isNaN(diff)) {
        setErrorMessage(errorMsg);
        setisError(true);
        return false;
      } else {
        setErrorMessage('');
        setisError(false);
        return true;
      }
    } else {
      if (!(value >= min && value <= max)) {
        setErrorMessage(errorMsg);
        setisError(true);
        return false;
      } else {
        setErrorMessage('');
        setisError(false);
        return true;
      }
    }
  };
  return [setTestValidations, setTestValue, isError, errorMessage];
};

export default UseError;
