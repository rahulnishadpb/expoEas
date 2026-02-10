/* eslint-disable no-eval */
import DateTimeUtils, {TIME_FORMAT1, TIME_FORMAT3} from './DateTimeUtils';
import moment from 'moment';

//validation type
const VALIDATIONS_TYPE = {
  REQUIRED: 'required',
  REGEX: 'regex',
  DATE: 'date',
  RANGE: 'range',
  EMIRATES_ID: 'emiratesId',
  OMIT_EMAIL: 'omitEmail',
};

const VALIDATIONS_SUBTYPE = {
  AGE: 'age',
  DATE: 'date',
};
/**
 * Validation class
 */
export default class Validations {
  /**
   * Is email valid
   * @param {*} email
   */
  static isValidEmail(email) {
    if (email === '' || email === null) {
      return false;
    }
    // eslint-disable-next-line max-len
    const regex = /^(([^<>()[\]\\.,;:\s@\"]+(\.[^<>()[\]\\.,;:\s@\"]+)*)|(\".+\"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    return regex.test(email);
  }

  /**
   * Is phone valid
   * @param {*} contactNumber
   */
  static isPhoneValid(contactNumber) {
    if (!contactNumber) {
      return true;
    }
    if (
      `${contactNumber}` === `${parseInt(contactNumber, 10)}` &&
      contactNumber.length >= 5 &&
      contactNumber.length <= 15
    ) {
      return true;
    }
    return false;
  }

  /**
   * Is text valid
   * @param {*} email
   */
  static isValidRegex(text, pattern) {
    if (text === '' || text === null) {
      return false;
    }
    const regex = new RegExp(pattern);
    return regex.test(text);
  }

  /**
   * Check if date is valid
   * @param {*} date
   * @param {*} format
   */
  static isValidDate(inputText, pattern) {
    const isValid = moment(inputText, pattern).isValid();
    return isValid;
  }

  /**
   * Is age valid
   * @param {*} birthday
   * @param {*} max
   * @param {*} min
   */
  static isValidAge(birthday, max, min) {
    const birthDate = moment(birthday, TIME_FORMAT1, true);

    if (!birthDate.isValid()) {
      return false;
    }

    const age = moment().diff(birthDate, 'years', true);
    return age >= min && age <= max;
  }

  /**
   * Is date valid
   * @param {*} input
   * @param {*} max
   * @param {*} min
   */
  static isValidDateFromDate(input, max, min, formData, formDetails) {
    let inputDate = moment(input, TIME_FORMAT1, true);
    if (!inputDate.isValid()) {
      return false;
    }
    if (min == 'CURRENT_DATE' && !max) {
      //inputDate should be greater than current date
      const currentDate = moment();
      return inputDate.isAfter(currentDate);
    } else if (min == 'CURRENT_DATE' && max) {
      //inputDate should  be greater than current date but less than max date
      const todayDate = inputDate.format(TIME_FORMAT3);
      const minDate = moment().format(TIME_FORMAT3);
      const maxDate = moment(max, TIME_FORMAT1).format(TIME_FORMAT3);

      return (
        moment(todayDate).isSameOrAfter(minDate) &&
        moment(todayDate).isSameOrBefore(maxDate)
      );
    } else if (min != 'CURRENT_DATE' && max) {
      if (min && min.includes('$')) {
        const key = min.split('$')[1];
        let formDataValue = null;
        if (formDetails && formDetails.formId) {
          formDataValue = formData.get(`${key}_${formDetails.formIndex}`);
        }
        if (!formDataValue) {
          formDataValue = formData.get(key);
        }
        if (formDataValue && formDataValue.value) {
          min = formDataValue.value;
        }
      }
      const todayDate = inputDate.format(TIME_FORMAT3);
      const minDate = moment(min, TIME_FORMAT1).format(TIME_FORMAT3);
      const maxDate = moment(max, TIME_FORMAT1).format(TIME_FORMAT3);
      return (
        moment(todayDate).isSameOrAfter(minDate) &&
        moment(todayDate).isSameOrBefore(maxDate)
      );
    } else if (min != 'CURRENT_DATE' && !max) {
      inputDate = inputDate.format(TIME_FORMAT3);
      const minDate = moment(min, TIME_FORMAT1).format(TIME_FORMAT3);
      return moment(inputDate).isSameOrAfter(minDate);
    }
    return false;
  }

  /**
   * Is number valid
   * @param {*} input
   * @param {*} max
   * @param {*} min
   */
  static isValidNumber(input, max, min) {
    if (!input) {
      return false;
    }
    input = parseInt(input, 10);
    if (min && max) {
      return input >= min && input <= max;
    } else if (min && !max) {
      return input >= min;
    } else if (!min && max) {
      return input <= max;
    }
    return false;
  }

  /**
   * Validates emirates id
   * @param {*} input
   * @param {*} formData
   * @param {*} formDetails
   */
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

  /**
   * Validates personalEmail
   * @param {*} input
   * @param {*} formData
   * @param {*} formDetails
   */
  static isPersonalEmail(input) {
    const personalIds = [
      'gmail.com',
      'yahoo.com',
      'hotmail.com',
      'aol.com',
      'hotmail.co.uk',
      'hotmail.fr',
      'msn.com',
      'yahoo.fr',
      'wanadoo.fr',
      'orange.fr',
      'comcast.net',
      'yahoo.co.uk',
      'yahoo.com.br',
      'yahoo.co.in',
      'live.com',
      'rediffmail.com',
      'free.fr',
      'gmx.de',
      'web.de',
      'yandex.ru',
      'ymail.com',
      'libero.it',
      'outlook.com',
      'uol.com.br',
      'bol.com.br',
      'mail.ru',
      'cox.net',
      'hotmail.it',
      'sbcglobal.net',
      'sfr.fr',
      'live.fr',
      'verizon.net',
      'live.co.uk',
      'googlemail.com',
      'yahoo.es',
      'ig.com.br',
      'live.nl',
      'bigpond.com',
      'terra.com.br',
      'yahoo.it',
      'neuf.fr',
      'yahoo.de',
      'alice.it',
      'rocketmail.com',
      'att.net',
      'laposte.net',
      'facebook.com',
      'bellsouth.net',
      'yahoo.in',
      'hotmail.es',
      'charter.net',
      'yahoo.ca',
      'yahoo.com.au',
      'rambler.ru',
      'hotmail.de',
      'tiscali.it',
      'shaw.ca',
      'yahoo.co.jp',
      'sky.com',
      'earthlink.net',
      'optonline.net',
      'freenet.de',
      't-online.de',
      'aliceadsl.fr',
      'virgilio.it',
      'home.nl',
      'qq.com',
      'telenet.be',
      'me.com',
      'yahoo.com.ar',
      'tiscali.co.uk',
      'yahoo.com.mx',
      'voila.fr',
      'gmx.net',
      'mail.com',
      'planet.nl',
      'tin.it',
      'live.it',
      'ntlworld.com',
      'arcor.de',
      'yahoo.co.id',
      'frontiernet.net',
      'hetnet.nl',
      'live.com.au',
      'yahoo.com.sg',
      'zonnet.nl',
      'club-internet.fr',
      'juno.com',
      'optusnet.com.au',
      'blueyonder.co.uk',
      'bluewin.ch',
      'skynet.be',
      'sympatico.ca',
      'windstream.net',
      'mac.com',
      'centurytel.net',
      'chello.nl',
      'live.ca',
      'aim.com',
      'bigpond.net.au',
      'test.com',
      'abc.com',
      'xyz.com',
    ];
    if (!input) {
      return false;
    }
    const isValid = personalIds.filter(personalId =>
      input.includes(personalId),
    );
    return isValid && isValid.length ? true : false;
  }

  /**
   * Validate text
   * @param {*} text
   */
  static validate(
    text = '',
    validations = [],
    attributes = {},
    formData,
    formDetails,
    fetchOptions,
    isValid = true,
  ) {
    if (!validations || validations.length === 0) {
      return '';
    }
    let errorMessage = '';
    let userText = '';
    if (text && Object.prototype.toString.call(text) === '[object Object]') {
      userText = text.name || text.key;
      if (fetchOptions && fetchOptions.valueKey) {
        userText = text[fetchOptions.valueKey];
      }
    } else {
      userText = text;
    }

    if (Validations.checkValueExists(userText)) {
      userText = userText.toString();
    }
    if (typeof userText === 'string') {
      userText = userText.trim();
    }

    for (let i = 0; i < validations.length; i++) {
      const validationObj = validations[i];
      if (
        !userText &&
        attributes &&
        attributes.required &&
        validationObj.type === VALIDATIONS_TYPE.REQUIRED
      ) {
        errorMessage = validationObj.errorMessage || 'Required';
        break;
      } else if (
        userText &&
        isValid &&
        validationObj.type === VALIDATIONS_TYPE.REGEX &&
        !Validations.isValidRegex(userText, validationObj.pattern)
      ) {
        errorMessage = validationObj.errorMessage;
        break;
      } else if (
        userText &&
        validationObj.type === VALIDATIONS_TYPE.DATE &&
        !Validations.isValidDate(userText, validationObj.pattern)
      ) {
        errorMessage = validationObj.errorMessage;
        break;
      } else if (
        userText &&
        validationObj.type === VALIDATIONS_TYPE.RANGE &&
        validationObj.subType === VALIDATIONS_SUBTYPE.AGE &&
        !Validations.isValidAge(userText, validationObj.max, validationObj.min)
      ) {
        errorMessage = validationObj.errorMessage;
        break;
      } else if (
        userText &&
        validationObj.type === VALIDATIONS_TYPE.RANGE &&
        validationObj.subType === VALIDATIONS_SUBTYPE.DATE &&
        !Validations.isValidDateFromDate(
          userText,
          validationObj.maxDate || validationObj.max,
          validationObj.minDate || validationObj.min,
          formData,
          formDetails,
        )
      ) {
        errorMessage = validationObj.errorMessage;
        break;
      } else if (
        userText &&
        validationObj.type === VALIDATIONS_TYPE.RANGE &&
        validationObj.subType !== VALIDATIONS_SUBTYPE.AGE &&
        validationObj.subType !== VALIDATIONS_SUBTYPE.DATE &&
        !Validations.isValidNumber(
          userText,
          validationObj.max,
          validationObj.min,
        )
      ) {
        errorMessage = validationObj.errorMessage;
        break;
      } else if (
        userText &&
        validationObj.type === VALIDATIONS_TYPE.EMIRATES_ID &&
        !Validations.validateEmiratedId(userText, formData, formDetails)
      ) {
        errorMessage = validationObj.errorMessage;
        break;
      } else if (
        userText &&
        validationObj.type === VALIDATIONS_TYPE.OMIT_EMAIL &&
        Validations.isPersonalEmail(userText)
      ) {
        errorMessage = validationObj.errorMessage;
        break;
      }
    }
    return errorMessage;
  }

  static checkValue(str, max) {
    if (str.charAt(0) !== '0' || str == '00') {
      var num = parseInt(str, 10);
      if (isNaN(num) || num <= 0 || num > max) {
        num = 1;
      }
      str =
        num > parseInt(max.toString().charAt(0), 10) &&
        num.toString().length === 1
          ? '0' + num
          : num.toString();
    }
    return str;
  }

  /**
   * Validate constraints
   * @param {*} constraints
   */
  static validateRows(formData, formDetails, rows) {
    if (!rows || !formData) {
      return true;
    }

    let needsToRenderRows = false;
    if (rows) {
      for (let j = 0; j < rows.length; j++) {
        const row = rows[j];
        if (row.fields) {
          needsToRenderRows = Validations.validateFields(
            formData,
            formDetails,
            row.fields,
          );
          if (needsToRenderRows) {
            break;
          }
        }
      }
    }

    return needsToRenderRows;
  }

  /**
   * Validate constraints
   * @param {*} constraints
   */
  static validateFields(formData, formDetails, fields) {
    if (!fields || !formData) {
      return true;
    }

    let needsToRenderField = false;
    if (fields) {
      for (let i = 0; i < fields.length; i++) {
        const field = fields[i];
        needsToRenderField = Validations.validateConstraints(
          field.fieldId,
          field.constraints,
          formData,
          formDetails,
        );

        if (needsToRenderField) {
          break;
        }
      }
    }

    return needsToRenderField;
  }

  /**
   * Validate constraints
   * @param {*} constraints
   */
  static validateConstraints(
    fieldId,
    constraints,
    formData,
    formDetails,
    enquiry,
  ) {
    if (!constraints || !formData) {
      return true;
    }
    let isValid = true;
    if (constraints.equations) {
      const equationMap = new Map();
      let {equations, masterEquation} = constraints;
      for (let i = 0; i < equations.length; i++) {
        let {equation, keys, id} = equations[i];
        for (let j = 0; j < keys.length; j++) {
          const {key, type} = keys[j];
          let formDataValue = null;
          if (formDetails && formDetails.formId) {
            formDataValue = formData.get(`${key}_${formDetails.formIndex}`);
          }
          if (!formDataValue) {
            formDataValue = formData.get(key);
          }
          if (
            !formDataValue &&
            enquiry &&
            Validations.checkValueExists(enquiry[key])
          ) {
            formDataValue = {
              value: enquiry[key],
            };
          }
          //replace key with value in equation
          let keyRegex = new RegExp(key, 'ig');
          if (formDataValue) {
            let value;
            if (
              Object.prototype.toString.call(formDataValue.value) ===
              '[object Object]'
            ) {
              if (Validations.checkValueExists(formDataValue.value.id)) {
                value = formDataValue.value.id;
                if (
                  formDataValue.fetchOptions &&
                  formDataValue.fetchOptions.idKey
                ) {
                  value = formDataValue.value[formDataValue.fetchOptions.idKey];
                }
                if (type == 'dateNumber') {
                  //if date is coming then check the age from value
                  value = Validations.getAge(value);
                }
                equation =
                  equation && typeof equation === 'string'
                    ? equation.replace(keyRegex, value)
                    : true;
              } else {
                equation = false;
              }
            } else if (Validations.checkValueExists(formDataValue.value)) {
              value = formDataValue.value;
              if (type == 'dateNumber') {
                //if date is coming then check the age from value
                value = Validations.getAge(value);
              }
              equation =
                equation && typeof equation === 'string'
                  ? equation.replace(keyRegex, value)
                  : true;
            } else {
              if (type == 'dateNumber') {
                //if date is coming then check the age from value
                value = Validations.getAge(value);
              }
              equation =
                equation && typeof equation === 'string'
                  ? equation.replace(keyRegex, value)
                  : true;
            }
          } else {
            equation = true;
          }
        }
        try {
          if (Validations.checkValueExists(equation)) {
            equationMap.set(id, eval(equation));
          }
        } catch (e) {
          return false;
        }
      }
      for (let [key, value] of equationMap) {
        let keyRegex = new RegExp(key, 'i');
        try {
          masterEquation = masterEquation.replace(keyRegex, value);
        } catch (e) {}
      }
      try {
        if (masterEquation) {
          return eval(masterEquation);
        }
      } catch (e) {
        return isValid;
      }
    }
    return isValid;
  }

  /**
   * Validate validateDependsOn
   * @param {*} constraints
   */
  static validateDependsOn(
    fieldId,
    dependsOn,
    formData,
    fetchOptions,
    formDetails,
  ) {
    if (!dependsOn || !formData) {
      return true;
    }
    let isValid = true;
    if (dependsOn.length) {
      for (let i = 0; i < dependsOn.length; i++) {
        const dependsOnObject = dependsOn[i];
        let formDataValue = formData.get(dependsOnObject);
        if (formDetails && formDetails.formId) {
          formDataValue = formData.get(
            `${dependsOnObject}_${formDetails.formIndex}`,
          );
        }
        if (!formDataValue) {
          formDataValue = formData.get(dependsOnObject);
        }
        let value = '';
        if (
          formDataValue &&
          formDataValue.value &&
          Object.prototype.toString.call(formDataValue.value) ===
            '[object Object]'
        ) {
          value = formDataValue.value.name || formDataValue.value.key;
          if (fetchOptions && fetchOptions.valueKey) {
            value = formDataValue.value[`${fetchOptions.valueKey}`];
          }
        } else if (
          formDataValue &&
          Validations.checkValueExists(formDataValue.value)
        ) {
          value = formDataValue.value;
        }
        isValid = isValid && value;
      }
    }
    return isValid;
  }

  /**
   * Check value exists
   * @param {*} value
   */
  static checkValueExists(value) {
    if (value !== null && value !== undefined && value !== '') {
      if (typeof value === 'string' && value.trim() === '') {
        return false;
      } else {
        return true;
      }
    }
    return false;
  }

  /**
   * Calculate number of days left for your birthday from current Date
   * @param {*} birthDate
   */
  static noOfDaysLeftForBirthDayFromCurrent(birthDate) {
    if (birthDate) {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      let inputDate = moment(birthDate, TIME_FORMAT1, true);
      inputDate = inputDate.format(TIME_FORMAT3);
      inputDate = new Date(inputDate);
      inputDate.setFullYear(today.getFullYear());
      inputDate.setHours(0, 0, 0, 0);

      const numDaysFalling = 45;
      const datePlusFortyFiveFromCurrent = new Date();
      datePlusFortyFiveFromCurrent.setDate(
        datePlusFortyFiveFromCurrent.getDate() + numDaysFalling,
      );
      datePlusFortyFiveFromCurrent.setHours(0, 0, 0, 0);

      if (inputDate.getMonth() == today.getMonth()) {
        inputDate.setFullYear(today.getFullYear());
      } else if (
        inputDate.getMonth() == datePlusFortyFiveFromCurrent.getMonth()
      ) {
        inputDate.setFullYear(datePlusFortyFiveFromCurrent.getFullYear());
      }

      if (
        inputDate.getTime() <= datePlusFortyFiveFromCurrent.getTime() &&
        inputDate.getTime() >= today.getTime()
      ) {
        return {
          isValid: true,
          numDays: Validations.getNumberOfDaysBetweenDates(today, inputDate),
        };
      } else {
        return {
          isValid: false,
          numDays: -1,
        };
      }
    }
  }

  /**
   * Get Number of days between dates
   * @param {*} date1
   * @param {*} date2
   */
  static getNumberOfDaysBetweenDates(date1, date2) {
    let differenceInDays = -1;
    if (date1 && date2) {
      // To calculate the time difference of two dates
      let differenceInTime = date2.getTime() - date1.getTime();
      // To calculate the no. of days between two dates
      differenceInDays = differenceInTime / (1000 * 3600 * 24);
    }
    return differenceInDays;
  }

  /**
* Get age
* @param {*} birthday
*/
  static getAge(birthday) {
    if (!birthday) {
      return 0;
    }
    const birthDate = moment(birthday, TIME_FORMAT1, true);
    if (!birthDate.isValid()) {
      return 0;
    }
    const age = moment().diff(birthDate, 'years');
    return age;
  }
}
