import moment from 'moment';

//validation type
const VALIDATIONS_TYPE = {
    REQUIRED: 'required',
    REGEX: 'regex',
    DATE: 'date',
    RANGE: 'range',
    EMIRATES_ID: 'emiratesId'
};

const TIME_FORMAT1 = 'DD/MM/YYYY';
const TIME_FORMAT3 = 'YYYY-MM-DD';

/**
* Is text valid
* @param {*} email
*/
const isValidRegex = (text, pattern) => {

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
const isValidDate = (inputText, pattern) => moment(inputText, pattern).isValid();

/**
* Is age valid
* @param {*} birthday
* @param {*} max
* @param {*} min
*/
const isValidAge = (birthday, max, min) => {

    const birthDate = moment(birthday, TIME_FORMAT1);

    if (!birthDate.isValid()) {
        return false;
    }

    const age = moment().diff(birthDate, 'years');
    return age >= min && age <= max;
}

/**
* Is date valid
* @param {*} input
* @param {*} max
* @param {*} min
*/
const isValidDateFromDate = (input, max, min, formData, formDetails) => {

    let inputDate = moment(input, TIME_FORMAT1);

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

        return (moment(todayDate).isSameOrAfter(minDate) &&
            moment(todayDate).isSameOrBefore(maxDate));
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

        return (moment(todayDate).isSameOrAfter(minDate) &&
            moment(todayDate).isSameOrBefore(maxDate));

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
const isValidNumber = (input, max, min) => {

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
const validateEmiratedId = (input, formData, formDetails) => {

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

        if (input.toString().indexOf('784' + dobYear) <= -1 || dobYear.length < 4) {
            return false;
        }

        return true;
    } else {
        return true;
    }
}

/**
* Validate text
* @param {*} text
*/
const validate = (text = '', validations = [], attributes = {}, formData, formDetails,
    fetchOptions) => {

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

    if (checkValueExists(userText)) {
        userText = userText.toString();
    }

    if (typeof userText === 'string') {
        userText = userText.trim();
    }

    for (let i = 0; i < validations.length; i++) {

        const validationObj = validations[i];

        if (!userText && attributes.required &&
            validationObj.type === VALIDATIONS_TYPE.REQUIRED) {
            errorMessage = validationObj.errorMessage || 'Required';
            break;
        } else if (userText && validationObj.type === VALIDATIONS_TYPE.REGEX &&
            !isValidRegex(userText, validationObj.pattern)) {
            errorMessage = validationObj.errorMessage;
            break;
        } else if (userText && validationObj.type === VALIDATIONS_TYPE.DATE &&
            !isValidDate(userText, validationObj.pattern)) {
            errorMessage = validationObj.errorMessage;
            break;
        } else if (userText && validationObj.type === VALIDATIONS_TYPE.RANGE &&
            validationObj.subType === VALIDATIONS_SUBTYPE.AGE &&
            !isValidAge(userText, validationObj.max, validationObj.min)) {
            errorMessage = validationObj.errorMessage;
            break;
        } else if (userText && validationObj.type === VALIDATIONS_TYPE.RANGE &&
            validationObj.subType === VALIDATIONS_SUBTYPE.DATE
            && !isValidDateFromDate(userText, validationObj.maxDate || validationObj.max,
                validationObj.minDate || validationObj.min, formData, formDetails)) {
            errorMessage = validationObj.errorMessage;
            break;
        } else if (userText && validationObj.type === VALIDATIONS_TYPE.RANGE &&
            validationObj.subType !== VALIDATIONS_SUBTYPE.AGE &&
            validationObj.subType !== VALIDATIONS_SUBTYPE.DATE &&
            !isValidNumber(userText, validationObj.max, validationObj.min)) {
            errorMessage = validationObj.errorMessage;
            break;
        } else if (userText && validationObj.type === VALIDATIONS_TYPE.EMIRATES_ID &&
            !validateEmiratedId(userText, formData, formDetails)) {
            errorMessage = validationObj.errorMessage;
            break;
        }
    }

    return errorMessage;
}

module.exports = {
    validate
}