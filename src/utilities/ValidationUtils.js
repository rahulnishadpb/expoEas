import DateTimeUtils from './DateTimeUtils'; // Import for date validations
import Validations from './Validations';
import moment from 'moment';
import {isNil} from 'lodash';
import { COUNTRY_PRODUCT_IDS } from './Constants';

const VALIDATION_TYPES = {
  DEPENDENCY: 'dependency',
  REQUIRED: 'required',
  REGEX: 'regex',
  RANGE: 'range',
  FUNCTION: 'function',
  EVALUATION: 'evaluation',
  DATE: 'date',
  MODEL_YEAR: 'modelYear',
  EMIRATES_ID: 'emiratesId',
  CUSTOM: 'custom',
  DOMAIN: 'domain',
};

const VALIDATIONS_SUBTYPE = {
  AGE: 'age',
  DATE: 'date',
  NUMBER: 'number',
};
/**
 * Utility class for validation.
 */
export default class ValidationUtils {
  /**
   * Check if a value exists (is not undefined, null, or empty string).
   * @param {*} value - The value to check.
   * @returns {boolean} True if the value exists, false otherwise.
   */
  static checkValueExists(value) {
    return Validations.checkValueExists(value);
  }

  /**
   * Checks if a string contains HTML content.
   * @param {string} data - The string to check.
   * @returns {boolean} True if HTML content is found, false otherwise.
   */
  static hasHTMLContent(data) {
    const htmlRegex = /<([A-Za-z][A-Za-z0-9]*)\b[^>]*>(.*?)(<\/\1>)?/;
    return htmlRegex.test(data);
  }

   static checkIfDateIsPastDate(dateString) {
    const [day, month, year] = dateString.split('/').map(Number);
    const givenDate = new Date(year, month - 1, day);
    const currentDate = new Date();
    currentDate.setHours(0, 0, 0, 0);

    if (isNaN(givenDate.getTime())) {
      throw new RangeError('Invalid date value');
    }
    return givenDate < currentDate;
  }

  static updateDateIfPast(dateString) {

    const [day, month, year] = dateString.split('/').map(Number);
    const givenDate = new Date(year, month - 1, day);
    const currentDate = new Date();
    currentDate.setHours(0, 0, 0, 0);
  
    if (isNaN(givenDate.getTime())) {
      throw new RangeError("Invalid date value");
    }
  
    if (givenDate < currentDate) {
      return this.formatDateToDDMMYYYY(currentDate);
    }

    return dateString;
  }

  /**
   * Validates if a date string is in 'DD/MM/YYYY' format and represents a valid date.
   * @param {string} dateStr - The date string to validate.
   * @param {string} errorMsg - The error message to return if invalid.
   * @returns {string} Empty string if valid, errorMsg if invalid.
   */
  static isValidDate(dateStr, errorMsg) {
    const regex = /^\d{2}\/\d{2}\/\d{4}$/;

    if (!dateStr || !regex.test(dateStr)) {
      return errorMsg;
    }

    const [day, month, year] = dateStr.split('/').map(Number);

    if (month < 1 || month > 12 || day < 1 || day > 31) {
      return errorMsg;
    }

    const date = new Date(Date.UTC(year, month - 1, day));

    if (
      date.getUTCFullYear() !== year ||
      date.getUTCMonth() + 1 !== month ||
      date.getUTCDate() !== day
    ) {
      return errorMsg;
    }

    return '';
  }

  /**
   * Checks if a value fulfills a given regex pattern.
   * @param {*} value - The value to test.
   * @param {string} errorMsg - The error message to return if not valid.
   * @param {string} pattern - The regex pattern string.
   * @returns {string} Empty string if valid, errorMsg if invalid.
   */
  static isRegexFullfilled(value, errorMsg, pattern) {
    const regex = new RegExp(pattern);
    if (!regex.test(value)) {
      return errorMsg;
    }
    return '';
  }

  /**
   * Checks if a value is within a specified range (for age, date, or generic numbers).
   * @param {*} value - The value to check.
   * @param {string} errorMsg - The error message to return if not valid.
   * @param {string} subType - The type of range ('age', 'date', or generic).
   * @param {number|string} max - The maximum allowed value/date.
   * @param {number|string} min - The minimum allowed value/date.
   * @returns {string} Empty string if valid, errorMsg if invalid.
   */
  static isRangeValid(value, errorMsg, subType, max, min) {
    if (subType === 'age') {
      const diff = DateTimeUtils.getCurrentYearDifference(value); // Using DateTimeUtils
      if (!(diff >= min && diff <= max - 1)) {
        return errorMsg;
      } else {
        return '';
      }
    } else if (subType === 'date') {
      const diff = DateTimeUtils.getDateComparison(value, min, max); // Using DateTimeUtils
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
  }
  static validateEmiratedId(input, formData, formDetails) {
    let dob = null;
    if (formDetails && formDetails.formId && formData) {
      dob = formData.get(`dateOfBirth_${formDetails.formIndex}`);
    }
    if (!dob && formData) {
      dob = formData.get('dateOfBirth');
    }
    if (dob && dob.value) {
      dob = dob.value;
      let dobYear = dob.slice(dob.lastIndexOf('/') + 1);
      if (
        input.toString().indexOf('784' + dobYear) <= -1 ||
        dobYear.length < 4
      ) {
        return false;
      }
      return true;
    } else {
      return true;
    }
  }

    static getDataFromDependencies(key, dependencies) {
    let value = '';
    if (dependencies) {
      dependencies.map(dep => {
        if (dep.id === key) {
          value = typeof dep.value === 'object' ? dep.value?.id : dep.value;
        }
      });
    }
    return value;
  }
  /**
   * Orchestrates various validations based on a list of validation rules.
   * @param {*} value - The value to validate.
   * @param {Array<object>} validations - An array of validation rule objects.
   * @returns {string} Empty string if all validations pass, otherwise the error message of the first failed validation.
   */
  static validate(value, validations = []) {
    for (const validation of validations) {
      const {type, errorMessage} = validation;

      if (type === 'required' && !ValidationUtils.checkValueExists(value)) {
        return errorMessage;
      }
      if (
        type === 'regex' &&
        validation.pattern &&
        ValidationUtils.isRegexFullfilled(value, errorMessage, validation.pattern)
      ) {
        return errorMessage;
      }
      if (
        type === 'range' &&
        (validation.max !== undefined || validation.min !== undefined) &&
        ValidationUtils.isRangeValid(
          value,
          errorMessage,
          validation.subType,
          validation.max,
          validation.min,
        )
      ) {
        return errorMessage;
      }
      if (type === 'date' && ValidationUtils.isValidDate(value, errorMessage)) {
        return errorMessage;
      }
    }

    return '';
  }

  /**
   * Updates field validations, specifically for email and mobile numbers,
   * to account for masked (asterisked) input.
   * @param {object} field - The field object with `fieldId` and `validations`.
   * @returns {Array<object>} The updated array of validation rules.
   */
  static updateFieldValidationForAsterisk(field) {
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
  }
  
   static isConstraintValid(datum, enquiry, ipData, memoCache) {
      if (datum?.constraints) {
        let {masterEquation: masterEqn} = datum?.constraints;
        const equationResult = {};
        const param = [];
        const args = [];
  
        datum.constraints?.equations?.forEach(eq => {
          let {equation, keys, id} = eq;
          keys.forEach(key => {
            const {key: placeholder, wildCard, type} = key;
  
            let replacement = null;
            if (
              !isNil(memoCache) &&
              !isNil(memoCache[placeholder]) &&
              ValidationUtils.checkValueExists(memoCache[placeholder])
            ) {
              // replacement = memoCache[placeholder]?.id;
              if (
                typeof memoCache[placeholder] === 'object' &&
                !Array.isArray(memoCache[placeholder]) &&
                memoCache[placeholder] !== null
              ) {
                replacement = memoCache[placeholder].id;
              } else {
                replacement = memoCache[placeholder];
              }
            } else if (!isNil(enquiry?.[placeholder])) {
              if (
                typeof enquiry?.[placeholder] === 'object' &&
                !Array.isArray(enquiry?.[placeholder]) &&
                enquiry?.[placeholder] !== null
              ) {
                replacement = enquiry[placeholder].id;
              } else {
                replacement = enquiry[placeholder];
              }
            } else if (!isNil(ipData?.[placeholder])) {
              replacement = ipData?.[placeholder];
            }
            if (!ValidationUtils.checkValueExists(replacement) && datum?.dependencies) {
              replacement = ValidationUtils.getDataFromDependencies(
                placeholder,
                datum.dependencies,
              );
            }
            if (!ValidationUtils.checkValueExists(replacement)) {
              replacement = null;
            }
  
            if (type === 'object') {
              replacement = JSON.stringify(replacement);
            }
  
            if (wildCard) {
              param.push(wildCard);
              args.push(replacement);
              equation = equation.replaceAll(placeholder, wildCard);
            } else {
              // replacing the eqn with the value.
              equation = equation.replaceAll(placeholder, replacement);
            }
          });
  
          //evaluating the equation and storing it in equationResult object.
          try {
            equationResult[id] = new Function(...param, `return ${equation};`)(
              ...args,
            );
          } catch (err) {
            return true;
          }
        });
  
        //replacing the masterEqn with the evaluated equationResult.
        Object.entries(equationResult).forEach(([key, value]) => {
          const r = new RegExp(`\\b${key}\\b`);
          masterEqn = masterEqn.replace(r, value);
        });
  
        //evaluating the masterEqn and returning the result.
  
        try {
          let evaluateMasterEqn = new Function(`return ${masterEqn};`)();
          return evaluateMasterEqn;
        } catch (err) {
          return true;
        }
      }
      return true;
    }

  static lookUpValueInEnquiry(fieldId, enquiry) {
    if (
      enquiry &&
      enquiry[fieldId] !== undefined &&
      enquiry[fieldId] !== null
    ) {
      if (
        typeof enquiry[fieldId] === 'object' &&
        enquiry[fieldId]?.id === null
      ) {
        return '';
      } else {
        if (
          enquiry.countryProductId == COUNTRY_PRODUCT_IDS.PRODUCT_ID_1 &&
          fieldId === 'newPolicyStartDate' &&
          enquiry[fieldId]
        ) {
          return this.updateDateIfPast(enquiry[fieldId]);
        }
        if (fieldId === 'travelStartDate' || fieldId === 'travelEndDate') {
          const isInvalidTravelStartDate = this.checkIfDateIsPastDate(
            enquiry?.['travelStartDate'],
          );
          if (isInvalidTravelStartDate) {
            return null;
          }
        }
        return enquiry && enquiry[fieldId];
      }
    } else {
      return '';
    }
  }
   static validateField(field, value, data, enquiry) {
      const {validations} = field;
      let error = null;
  
      if (!Array.isArray(validations)) return null;
  
      for (const validation of validations) {
        // required validation
        if (
          validation.type === VALIDATION_TYPES.REQUIRED &&
          field?.attributes?.required
        ) {
          if (!ValidationUtils.checkValueExists(value)) {
            error = {
              error: true,
              errorMessage: validation.errorMessage || 'This field is required',
            };
          }
        } else if (
          field?.fieldId == 'email' && value?.toString()?.includes('*')
            ? false
            : validation.type === VALIDATION_TYPES.REGEX && value
        ) {
          // regex validation
          const regex = new RegExp(validation.pattern);
          if (!regex.test(value)) {
            error = {
              error: true,
              errorMessage: validation.errorMessage || DEFAULT_ERROR_MESSAGE,
            };
          }
        } else if (validation.type === VALIDATION_TYPES.DATE && value) {
          // date validation
  
          const isValid = moment(value, validation.pattern).isValid();
          if (!isValid) {
            error = {
              error: true,
              errorMessage: validation.errorMessage || DEFAULT_ERROR_MESSAGE,
            };
          }
        } else if (
          validation.type === VALIDATION_TYPES.RANGE &&
          this.checkValueExists(value)
        ) {
          // range validation
  
          if (validation.subType == VALIDATIONS_SUBTYPE.AGE) {
            const birthDate = moment(value, 'DD/MM/YYYY', true);
            if (!birthDate.isValid()) {
              error = {
                error: true,
                errorMessage: validation.errorMessage || DEFAULT_ERROR_MESSAGE,
              };
            }
            const age = moment().diff(birthDate, 'years', true);
            if (!(age >= validation?.min && age <= validation?.max)) {
              error = {
                error: true,
                errorMessage: validation.errorMessage || DEFAULT_ERROR_MESSAGE,
              };
            }
          } else if (validation.subType == VALIDATIONS_SUBTYPE.NUMBER) {
            if (value < validation?.min || value > validation?.max) {
              error = {
                error: true,
                errorMessage: validation.errorMessage || DEFAULT_ERROR_MESSAGE,
              };
            }
          } else if (validation.subType == VALIDATIONS_SUBTYPE.DATE) {
            let min = validation?.min;
            if (min == 'CURRENT_DATE') {
              min = moment().format('DD/MM/YYYY');
              min = moment(min, 'DD/MM/YYYY');
            } else if (min) {
              min = moment(min, 'DD/MM/YYYY');
            }
            let max = validation?.max;
            if (max == 'CURRENT_DATE') {
              max = moment().format('DD/MM/YYYY');
              max = moment(max, 'DD/MM/YYYY');
            } else if (max) {
              max = moment(max, 'DD/MM/YYYY');
            }
  
            if (validation.setMaxWith == 'drivingLicenseExpiryDate') {
              let drivingLicenseExpiryDate = field?.dependencies?.find(
                dependency => dependency.id == validation.setMaxWith,
              )?.value;
              if (drivingLicenseExpiryDate && !validation?.max) {
                max = drivingLicenseExpiryDate;
                max = moment(max, 'DD/MM/YYYY');
              }
            }
            value = moment(value, 'DD/MM/YYYY');
  
            if (
              !(value.isSameOrAfter(min) && max
                ? value.isSameOrBefore(max)
                : true)
            ) {
              error = {
                error: true,
                errorMessage: validation.errorMessage || DEFAULT_ERROR_MESSAGE,
              };
            }
          }
        } else if (
          field?.dependencies &&
          validation.type === VALIDATION_TYPES.MODEL_YEAR &&
          value?.id == validation.subType
        ) {
          //check for modelYear if buy new car
          let modelYear = field?.dependencies.find(
            dependency => dependency.id == validation.type,
          )?.value?.id;
          let pattern = validation?.pattern;
  
          let currentDate = moment();
          let currYear = currentDate.year();
          pattern = pattern.replaceAll('${CURRENT_YEAR}', currYear);
          pattern = pattern.replaceAll('modelYear', modelYear);
  
          try {
            let evaluateMasterEqn = new Function(`return ${pattern};`)();
            if (evaluateMasterEqn) {
              error = {error: true, errorMessage: validation.errorMessage};
            }
          } catch (err) {}
        } else if (
          value &&
          validation.type === VALIDATION_TYPES.EMIRATES_ID &&
          !ValidationUtils.validateEmiratedId(value, null, field)
        ) {
          error = {
            error: true,
            errorMessage: validation.errorMessage || DEFAULT_ERROR_MESSAGE,
          };
          break;
        } else if (
          value &&
          field?.fieldId === 'NoOfEmployeesDD' &&
          validation.type === VALIDATION_TYPES.CUSTOM
        ) {
          const isConstraintValid = this.isConstraintValid(
            validation,
            undefined,
            undefined,
            data,
          );
          if (!isConstraintValid) {
            error = {
              error: true,
              errorMessage: validation.errorMessage || DEFAULT_ERROR_MESSAGE,
            };
          }
        } else if (value && validation.type === VALIDATION_TYPES.DOMAIN) {
          const domain = value?.split('@')?.[1]?.split('.')?.[0];
          const isTypoError = this.isTypo(domain, validation?.disallowedDomains);
  
          if (validation?.disallowedDomains.includes(domain) || isTypoError) {
            error = {
              error: true,
              errorMessage: 'Please enter your work email id.',
            };
          }
          break;
        } else if (
          value &&
          field?.fieldId === 'basicIncome' &&
          validation.type === VALIDATION_TYPES.CUSTOM
        ) {
          if (value > enquiry?.income) {
            error = {
              error: true,
              errorMessage: validation.errorMessage || DEFAULT_ERROR_MESSAGE,
            };
          }
        }
        if (error) break;
      }  
      return error;
    }


  static addCommaInString(value) {
    return Math.floor(value)
      ?.toString()
      ?.replace(/(\d)(?=(\d\d\d)+(?!\d))/g, "$1,");
  }
}