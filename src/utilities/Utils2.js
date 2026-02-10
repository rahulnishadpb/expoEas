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

const isValidDate = (dateStr, errorMsg) => {
  // Regex pattern for strict DD/MM/YYYY validation

  const regex = /^\d{2}\/\d{2}\/\d{4}$/;

  if (!dateStr || !regex.test(dateStr)) {
    return errorMsg; // Invalid format
  }

  // Split into day, month, and year
  const [day, month, year] = dateStr.split('/').map(Number);

  // Check if the date is valid (month: 1-12, day: 1-31)
  if (month < 1 || month > 12 || day < 1 || day > 31) {
    return errorMsg;
  }

  // Create date object (months are 0-indexed in JS, so subtract 1 from month)
  const date = new Date(Date.UTC(year, month - 1, day));

  // Ensure the date matches exactly (prevents issues like 32/01/2024 becoming valid)
  if (
    date.getUTCFullYear() !== year ||
    date.getUTCMonth() + 1 !== month ||
    date.getUTCDate() !== day
  ) {
    return errorMsg;
  }

  return ''; // Valid date
};

const isRegexFullfilled = (value, errorMsg, pattern) => {
  const regex = new RegExp(pattern);
  if (!regex.test(value)) {
    return errorMsg;
  }
  return '';
};

const isRangeValid = (value, errorMsg, subType, max, min) => {
  const diff = getCurrentYearDifference(value);

  if (subType === 'age') {
    if (!(diff >= min && diff <= max - 1)) {
      return errorMsg;
    } else {
      return '';
    }
  } else if (subType === 'date') {
    const diff = getDateComparison(value, min, max);
    if (diff < 0 || isNaN(diff)) {
      return errorMsg;
    } else {
      return '';
    }
  } else {
    if (!(value >= min && value <= max)) {
      return errorMsg;
    } else {
      return '';
    }
  }
};

const validate = (value, validations = []) => {
  for (const validation of validations) {
    const {type, errorMessage} = validation;

    if (type === 'required' && !value && value !== 0) {
      return errorMessage;
    }
    if (
      type === 'regex' &&
      validation.pattern &&
      isRegexFullfilled(value, errorMessage, validation.pattern)
    ) {
      return errorMessage;
    }
    if (
      type === 'range' &&
      (validation.max !== undefined || validation.min !== undefined) &&
      isRangeValid(
        value,
        errorMessage,
        validation.subType,
        validation.max,
        validation.min,
      )
    ) {
      return errorMessage;
    }
    if (type === 'date' && isValidDate(value, errorMessage)) {
      return errorMessage;
    }
  }

  return '';
};

export const isMaskedAsteriskPresent = (text = '') => {
  return text.includes('**');
};
export const updateFieldValidationForAsterisk = field => {
  let fieldValidations = [...field.validations];
  fieldValidations = fieldValidations.map(validation => {
    if (validation.type == 'regex' && field.fieldId === 'email') {
      return {
        type: 'regex',
        pattern:
          '^(([^<>()[\\]\\.,;:\\s@"]+(\\.[^<>()[\\]\\.,;:\\s@"]+)*)|("[^"]*"))@((\\[[0-9]{1,3}\\.[0-9]{1,3}\\.[0-9]{1,3}\\.[0-9]{1,3}\\])|(([a-zA-Z\\-0-9]+\\.)+[a-zA-Z]{2,}))$',
        errorMessage: 'Email is invalid',
      };
    } else if (
      validation.type == 'regex' &&
      (field.fieldId === 'mobileNumber' || field.fieldId === 'altMobileNumber')
    ) {
      return {
        type: 'regex',
        pattern: '^((5)(0|2|4|5|6|8)[0-9]{7}$)|(\\*{5}[0-9]{4}$)',
        errorMessage: 'Mobile number is invalid',
      };
    } else {
      return validation;
    }
  });
  return fieldValidations;
};

export const getReferralPremium = (referralPlanDetails) => {
  let referralPremium = 0
  if (referralPlanDetails) {
      Object.keys(referralPlanDetails)?.forEach((key) => {
          const payableAmount = referralPlanDetails[key]?.payableAmount;
          if (payableAmount) {
              referralPremium = referralPremium + payableAmount.id;
          }
      });
  }
  return referralPremium.toFixed(2);
}


export default validate;
