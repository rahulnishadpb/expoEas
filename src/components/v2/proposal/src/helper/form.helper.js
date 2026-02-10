import 'react-native-get-random-values';
import { addDays, addMonths, addYears, format, isAfter, isBefore, isValid, parse, startOfDay, subYears } from 'date-fns';
import { isNil } from 'lodash';
import {
  COUNTRY_PRODUCT_IDS,
  COUNTRYID_DEFAULT_VALUE,
  FIELDS_WITH_LIMIT_VALIDATIONS,
  OCR_FIELD, OTHER_OPTION,
  PROD_HOST,
  CHECK_EMAIL_FIELD,
  NBQ_PRODUCTS,
  SUPPLIER_ID
} from '../lib/constant';
import { evaluateMinMaxDate, isValueExists } from '../lib/utils';
import { VALIDATION_TYPES, VALIDATIONS_SUBTYPE } from '../lib/validationConstant';
import { fetchOptionsApi } from '../services/common.service';
import { getPathFromFieldId } from './upload.helper';
import { v4 as uuidv4 } from 'uuid';

export function convertToType(value, dataType) {
  if (value) {
    switch (dataType) {
      case 'string':
        value = `${value}`;
        break;
      case 'number':
        if (value === "true") {
          value = 1;
        } else if (value === "false") {
          value = 0;
        } else {
          if (!isNaN(value)) {
            value = parseInt(value, 10);
          } else {
            value = undefined;
          }
        }
        break;
      case 'date':
        value = new Date(value);
        break;
      case 'boolean':
        value = !!value;
        break;
      case 'dateString':
        value = value.toString();
        break;
      case 'array':
        if (value && Array.isArray(value)) {
          value = value.map(dataObj => {
            return dataObj.id ? dataObj.id : dataObj;
          });
        } else {
          value = value.id ? [value.id] : [value];
        }
        break;
      default:
        break;
    }
  }
  return value;
}

/**
 *
 * @param  {array} sections
 */
export function setSectionUuid(sections) {

  for (const section of sections) {
    if (!section.uuid) {
      section.uuid = uuidv4();
    }
  }
  // sections.push(sectionX);

  return sections;
}

/**
 @desc  checking if constraint is valid based on this, we are handling index and the updating the json
  this constraint doesn't calculate masterEquation using eval.
 @param {object} field - current index object of json.
 @param {object} data
 */
export function checkConstraintValidation(field, data, constraints) {
  try {
    let { masterEquation: masterEqn } = field.constraints;
    const equationResult = {};

    field?.constraints?.equations?.forEach(eq => {
      let { equation, keys, id } = eq;
      let replacement = null;
      let placeholder
      //iterating over the keys and replacing the placeholders with the values.
      keys.forEach(key => {
        placeholder = key.key;
        let path = data?.[placeholder]?.path;
        let placeholderData = data[placeholder];

          const grouped = {};
            if (constraints) {
              Object.values(constraints)?.forEach((item) => {
                const { fieldId } = item;
                if (!grouped?.[fieldId]) {
                  grouped[fieldId] = [];
                }
                grouped[fieldId]?.push(item);
              });


              if (grouped?.[placeholder]) {
                if (grouped?.[placeholder]?.length == 1) {
                  if (!grouped?.[placeholder]?.[0]?.valid) {
                    placeholderData = null;
                  }
                } else {
                  const hasValid = grouped?.[placeholder]?.some(
                    (item) => item?.valid === true
                  );
                  if (!hasValid) {
                    placeholderData = null;
                  }
                }
              }
            }
        //checking if the placeholder is present in enquiry or formData.
        if (!isNil(placeholderData)) {
          replacement = typeof placeholderData === 'object'
            ? placeholderData?.id
            : placeholderData;
        }

        if (data && !isNil(placeholderData?.value)) {
          replacement = typeof placeholderData?.value === 'object'
            ? placeholderData?.value?.id
            : placeholderData?.value;
        }

        if (placeholder === 'addOns') {
          if (placeholderData?.length) {
            replacement = placeholderData?.map(dataObj => dataObj.addOnId)
          } else {
            replacement = -1
          }
        } else if(equation.includes('includes')) {
          replacement = placeholderData?.value?.map(dataObj => dataObj.id)
        }

        const pattern = /\${CURRENT_DATE}\s?[-+]\s?\d+[dmy]/;
        const notinAndInPattern = /['[](?<op1>[^']*)['\]]\s*.?(?<op>>=|<=|<|>|==|!=|\bin\b|\bnotin\b|\bincludes\b)\s*['(]?(?<op2>[^')]*)[')]?/;

        const regex = new RegExp(pattern);
        const match = equation?.match(regex);
        let notinAndInPatternMatch = null;
        let str = null;

        if (!match?.length) {
          notinAndInPatternMatch = equation?.match(notinAndInPattern);
          if (notinAndInPatternMatch?.length && notinAndInPatternMatch?.groups) {
            str = parseAndEvaluateEquation(replacement, notinAndInPatternMatch?.groups);
          }
        }

        if (match?.length && (key.type === 'date' || key.type === 'dateString')) {
          // replacing the eqn with the value.
          equation = equation.replace(`'${placeholder}'`, parseDate(replacement)?.getTime());

          const dateValue = addSubtractFromCurrentDate(match[0]);
          equation = equation.replace(match[0], parseDate(dateValue)?.getTime());

        } else if (str) {
           equation = str;
        } else if (equation.includes('${CURRENT_DATE}') && (key.type === 'date' || key.type === 'dateString')) {
          // replacing the eqn with the value.
          equation = equation.replace(`'${placeholder}'`, parseDate(replacement)?.getTime());

          let currentDate = format(new Date(), 'dd/MM/yyyy');
          equation = equation.replace('${CURRENT_DATE}', parseDate(currentDate)?.getTime());

        } else {
          // replacing the eqn with the value.
          if (key.type == 'boolean') {
            equation = equation.replace(`'${placeholder}'`, replacement);
          } else {
            equation = equation.replace(placeholder, replacement);
          }
        }
      });
      // in case we don't get any key corresponding to the placeholder. we will set the equationResult to false.
      if (replacement !== null || data.hasOwnProperty(placeholder)) {
        //evaluating the equation and storing it in equationResult object.
        equationResult[id] = new Function(`return ${equation};`)();
      } else {
        equationResult[id] = false;
      }
    });

    //replacing the masterEqn with the evaluated equationResult.
    Object.entries(equationResult)?.forEach(
      ([key, value]) => {
        const r = new RegExp(`\\b${key}\\b`);
        masterEqn = masterEqn.replace(r, value);
      }
    );
    //evaluating the masterEqn and returning the result.
    return new Function(`return ${masterEqn};`)();
  } catch (e) {
    console.error("getting Error while checking constraint validation", e, field, "enquiry", data);
  }

}


// Function to convert DD/MM/YYYY string to a Date object
function parseDate(dateString) {
  const [day, month, year] = dateString?.split('/');
  return new Date(`${year}-${month}-${day}`); // Format it to YYYY-MM-DD for Date constructor
}

function addSubtractFromCurrentDate(inputString) {
  // Regex to extract parts: macro, operator, number, and type
  const regex =
    /^(?<macro>\${CURRENT_DATE})\s?(?<op>[-+])\s?(?<num>\d+)(?<type>[dmy])$/;

  // Match the input string
  const match = inputString?.match(regex);

  if (match?.groups) {
    const operator = match?.groups?.op; // "+" or "-"
    const number = parseInt(match?.groups?.num); // e.g., 15
    const type = match?.groups?.type; // "d", "m", or "y"

    // Determine the number to add or subtract
    const adjustment = operator === "-" ? -number : number;

    // Function to modify the date based on type
    function modifyDate(adjustment, type) {
      switch (type) {
        case "d": // Days
          return addDays(startOfDay(new Date()), adjustment);
        case "m": // Months
          return addMonths(startOfDay(new Date()), adjustment);
        case "y": // Years
          return addYears(startOfDay(new Date()), adjustment);
      }
    }

    // Modify the current date based on the input string
    const date = modifyDate(adjustment, type);

    // Get day, month, and year
    const day = String(date?.getDate()).padStart(2, "0"); // Pad single digit day with 0
    const month = String(date?.getMonth() + 1).padStart(2, "0"); // Months are zero-indexed
    const year = date?.getFullYear();

    // Format the date as DD/MM/YYYY
    const formattedDate = `${day}/${month}/${year}`;
    return formattedDate;
  }
}

/**
 * @desc handle 'range' type validation on field
 * @param {value} value
 * @param {Array} validation
 * @return {null|string} - returns error message if validation fails, else null
 */
function rangeValidation(validation, value) {

  let selectedDate = parse(value, 'dd/MM/yyyy', new Date());
    if (!isValid(selectedDate)) {
      return validation?.errorMessage || 'Invalid date';
    }

  if (validation.subType === VALIDATIONS_SUBTYPE.DATE) {
      const minDate = evaluateMinMaxDate(validation, 'min',)
      const maxDate = evaluateMinMaxDate(validation, 'max')

   if (
        (minDate && isBefore(selectedDate, minDate))
        || (maxDate && isAfter(selectedDate, maxDate))
      ) {
        return validation.errorMessage || 'Invalid date';
    }
  }

  return null;
}

const resolveConstraints = (validation, valueState) => {
  if (!validation.constraints) return true;
  const res = checkConstraintValidation(validation, valueState, validation.constraints);
  return res ? res : false;
}

export function validateField(value, field, valueState) {
  let error = null;
  const { validations } = field || {};

  if (field.attributes?.disabled && (field.fieldId == 'mobileNumber' || field.fieldId == 'email')) return null;

  if (!Array.isArray(validations)) return field;

  for (const validation of validations) {
    // resolve constraints
    const res = resolveConstraints(validation, valueState);
    if (!res) continue;
    // required validation
    if (validation.type === VALIDATION_TYPES.REQUIRED) {
      if (!isValueExists(value) || (field.fieldType === "checkbox" && value != 1)) {
        error = validation.errorMessage || 'This field is required';
      }
    }

    // regex validation
    if (validation.type === VALIDATION_TYPES.REGEX && value) {
      const regex = new RegExp(validation.pattern);
      if (!regex.test(value)) {
        error = validation.errorMessage;
      }
    }

    // range validation
    if (validation.type === VALIDATION_TYPES.RANGE && !!isValueExists(value)) {
      if (validation.subType === VALIDATIONS_SUBTYPE.DATE) {
        error = rangeValidation(validation, value);
      } else if (validation.subType === VALIDATIONS_SUBTYPE.NUMBER) {
        const { min, max } = validation;

        if (!isNil(min) && min > value) {
          error = validation.errorMessage || 'Invalid value';
        }
        if (!isNil(max) && max < value) {
          error = validation.errorMessage || 'Invalid value';
        }
      }
    }
    if (validation.type === VALIDATION_TYPES.EMIRATES_ID && value) {
      error = validateEmiratesId(validation, value, valueState['dateOfBirth'])
    }
    // if (error) break;
  }

  return error;
}

function validateEmiratesId(validation, value, dateOfBirth) {

  if (!dateOfBirth) return;
  let pattern = "^784\\d{4}\\d{7}\\d{1}";
  const regex = new RegExp(pattern);
  let _dateOfBirth = dateOfBirth.value ? dateOfBirth.value : dateOfBirth;
  
  // Ensure _dateOfBirth is a string before calling match
  const dobString = typeof _dateOfBirth === 'string' ? _dateOfBirth : (_dateOfBirth?.toString ? _dateOfBirth.toString() : '');
  const dobYearMatch = dobString.match(/\d{4}$/);
  
  if (!dobYearMatch || !dobYearMatch[0]) {
    return validation.errorMessage;
  }
  
  const dobYear = dobYearMatch[0];
  let getYearInEmiratesId = value.toString().substring(3, 7);

  if ((!(getYearInEmiratesId === dobYear)) || !regex.test(value)) {
    return validation.errorMessage;
  }
}

/**
 * Create array path string
 * @param {number} sectionIndex
 * @param {number?} formIndex
 * @param {number?} rowIndex
 * @param {number?} fieldIndex
 * @returns {string}
 */
export function createPath(sectionIndex, formIndex, rowIndex, fieldIndex) {
  let path;
  if (!isNaN(sectionIndex)) path = `[${sectionIndex}]`;
  if (!isNaN(formIndex)) path += `.forms[${formIndex}]`;
  if (!isNaN(rowIndex)) path += `.rows[${rowIndex}]`;
  if (!isNaN(fieldIndex)) path += `.fields[${fieldIndex}]`;

  return path;
}

export function getFormInitialState(json, data, countryProductId) {
  const formState = {};
  const ui = {};
  const errors = {};
  const pathFields = {};

  for (let i = 0; i < json.length; i++) {
    const section = json[i];

    for (let j = 0; j < section.forms.length; j++) {
      const subsection = section.forms[j];

      for (let k = 0; k < subsection.rows.length; k++) {
        const row = subsection.rows[k];

        for (let l = 0; l < row.fields.length; l++) {
          try{
            const field = row.fields[l];
            const path = createPath(i, j, k, l);
            formState[field.fieldId] = {
              dataTypeId: field.fieldDataTypeId || null,
              value: field?.attributes?.prefilled ? setValue(data[field?.fieldId], field?.fieldId, countryProductId) : null,
              fieldType: field.fieldType,
              oldValue: null,
              path
            };
            if (field?.attributes?.sendDefaultValue) {
              formState[field.fieldId].defaultValue = field.defaultValue;
            }

            if (!formState[field.fieldId]?.value && field?.attributes?.disabled && field?.defaultValue) {
              // Use handler if available, else return the value as-is
              formState[field.fieldId].value = fieldTypeHandlers[field?.fieldDataType]
                ? fieldTypeHandlers[field?.fieldDataType](field?.defaultValue)
                : field.defaultValue;
            }

            // store the field in the ui object
            ui[path] = field;
            pathFields[field.fieldId] = path;
            // store the error in the error object
            errors[path] = null;
          } catch(err){
            console.warn(err);
          }
        }
      }
    }
  }

  return { formState, ui, errors, pathFields };

}

export function updateConstraint(json, formState) {
  let constraints = {};
  for (let i = 0; i < json.length; i++) {
    const section = json[i];

    for (let j = 0; j < section.forms.length; j++) {
      const subsection = section.forms[j];

      for (let k = 0; k < subsection.rows.length; k++) {
        const row = subsection.rows[k];

        for (let l = 0; l < row.fields.length; l++) {
          const field = row.fields[l];

          const path = createPath(i, j, k, l);

          constraints[path] = {
            valid: field.constraints
              ? checkConstraintValidation(field, formState, constraints)
              : !field.internal,
            fieldId: field.fieldId,
            sectionId: section.uuid,
          };
        }
      }
    }
  }
  return constraints;
}

export function addLimitValidation(json, limit) {
  let uiForm = {};
  for (let i = 0; i < json.length; i++) {
    const section = json[i];

    for (let j = 0; j < section.forms.length; j++) {
      const subsection = section.forms[j];

      for (let k = 0; k < subsection.rows.length; k++) {
        const row = subsection.rows[k];

        for (let l = 0; l < row.fields.length; l++) {
          const field = { ...row.fields[l] };

          const path = createPath(i, j, k, l);

          if (FIELDS_WITH_LIMIT_VALIDATIONS.includes(field.fieldId)) {

            if (!Array.isArray(field.validations)) continue;

            field.validations = field.validations
              .map(validation => {
                if (validation.type === "range" && validation.subType !== "date") {
                  return { ...validation, min: limit };
                }
                return validation;
              });
          }
          uiForm[path] = field;
        }
      }
    }
  }
  return uiForm;
}

/**
 * transform EmiratesId (784199412345678) to (784-1994-1234567-8) format
 * @param {String} value
 * @param {Object} fieldValue
 * @param {String} type
 * @return {*}
 */
export function transformEmiratesId(value, fieldValue, type) {
  let formattedValue = value;

  if (formattedValue) {
    formattedValue = formattedValue.toString();
  } else {
    const dobField = fieldValue?.['dateOfBirth'];
    const dob = typeof dobField === 'object' && dobField !== null ? dobField.value : dobField;

    if (type === 'emiratesId' && dob) {
      // Ensure dob is a string before calling match
      const dobString = typeof dob === 'string' ? dob : (dob?.toString ? dob.toString() : '');
      const yearMatch = dobString.match(/\d{4}$/);
      
      if (yearMatch && yearMatch[0]) {
        const year = yearMatch[0];
        formattedValue = `784${year}`;
      } else {
        formattedValue = '784';
      }
    } else {
      formattedValue = '784';
    }
  }

  const digitGroupsRegExp = /^(?<first>\d{0,3})(?<second>\d{0,4})(?<third>\d{0,7})(?<fourth>\d?)$/;
  // Use the regular expression to match and format value

  const match = formattedValue.match(digitGroupsRegExp);

  if (match) return Object.values(match.groups).filter(Boolean).join('-');

  return formattedValue;
}

export function getMinAndMAxDate(validations, dependsOnFields = null, valueState) {

  let minDate, maxDate;  
  if (Array.isArray(validations)) {

    for (const validation of validations) {

      if (validation.type === VALIDATION_TYPES.RANGE) {

        const res = resolveConstraints(validation, valueState);
        if (!res) continue;

        if (validation?.subType === VALIDATIONS_SUBTYPE.DATE) {
          minDate = evaluateMinMaxDate(validation, 'min', dependsOnFields)
          maxDate = evaluateMinMaxDate(validation, 'max', dependsOnFields)

        } else if (validation?.subType === VALIDATIONS_SUBTYPE.AGE) {
          const today = new Date();
          maxDate = subYears(today, validation.min);
          minDate = subYears(today, validation.max);
        }
      }
    }
  }
  return {
    minDate,
    maxDate
  }
}

/**
 * @desc searching if the validation has the string
 * @param {Array} validations
 * @param {String} keyToFind
 * @return {boolean}
 */
export function isValidationHasString(validations, keyToFind) {
  for (const validation of validations) {
    for (const key in validation) {
      if (validation[key] === keyToFind) {
        return true
      }
    }
  }
}

/**
 * @desc evaluating the initial value of the field (api)
 * @param value
 * @param fieldId
 * @return {*|null}
 */
function setValue(value, fieldId, countryProductId) {
  if (fieldId === "termAndCondition") {
    return null
  } else {
    if (isValueExists(value)) {
      return value;
    } else {
      return setInitialValue(value, fieldId, countryProductId);
    }
  }
}


/**
 * @desc setting initial value for the specific fields (hardcoded).
 * @param value
 * @param fieldId
 * @return {{name: string, id: number}|null}
 */
function setInitialValue(value, fieldId, countryProductId) {
  let _value = null;
  if (countryProductId == COUNTRY_PRODUCT_IDS.PRODUCT_ID_2) {
    if (fieldId === 'countryId') {
      _value = COUNTRYID_DEFAULT_VALUE;
    }
  } else if (fieldId === 'dateOfBirth') {
    const date30YearsAgo = subYears(new Date(), 30)
    _value = format(date30YearsAgo, 'dd/MM/yyyy');
  }
  return _value

}

export function formatDateString(value) {
  let DateVal;

  DateVal = parse(value, "yyyy-MM-dd'T'HH:mm:ss.SSSX", new Date());

  // If the first parse attempt fails, try parsing as 'dd/MM/yyyy'
  if (!isValid(DateVal)) {
    DateVal = parse(value, 'dd/MM/yyyy', new Date());
  }

  return isValid(DateVal) ? format(DateVal, 'dd/MM/yyyy') : null;
}

export function getSubmittedText(value) {
  if (typeof value === 'object') {
    return value?.name;
  } else {
    return value
  }
}

/**
 * @desc: This function will return the valid form state based on the constraints.
 * @param formState
 * @param constraints
 * @return {{}}
 */
export function getValidFormState(formState, constraints) {

  return Object.entries(formState).reduce((acc, [fieldId, field]) => {
    // Find the first valid constraint for the given fieldId in the constraint object
    let matchedConstraint = Object.values(constraints)
      .find((value) => fieldId === value.fieldId && value.valid);

    // If a valid constraint is found, add it to the accumulator
    if (matchedConstraint) {
      acc[fieldId] = field;
    } else if (field?.hasOwnProperty('defaultValue')) {
      acc[fieldId] = {
        ...field,
        value: null,
      }
    }

    return acc;
  }, {});
}
/* form -> sections -> forms -> rows -> fields */
export function processForm(form, { countryProductId, isInternalIp, supplierId, isEmailHasValue }) {
  try {
    if (!form || !form.sections) return form;
    form?.sections?.forEach(section => {
      section?.forms?.forEach(form => {
        form?.rows?.forEach(row => {
          row?.fields?.forEach(field => {
            field = processField({ ...field }, { countryProductId, isInternalIp, supplierId, isEmailHasValue })
          })
        })
      })
    })
    return form;
  } catch (error) {
    console.error("[processForm]: ", error);
  }
}

const processField = (field, { countryProductId, isInternalIp, supplierId, isEmailHasValue }) => {
  const isProdEnv = window?.location?.host === PROD_HOST ? true : false;
  if (NBQ_PRODUCTS.includes(countryProductId) && field.fieldId === "termAndConditionDD" && isInternalIp && supplierId === SUPPLIER_ID.NBQ  && isProdEnv) {
    field.attributes.disabled = true;
  }
  if (CHECK_EMAIL_FIELD.includes(countryProductId) && field.fieldId === "email" && !isEmailHasValue) {
    field.attributes.disabled = false;
  }
}

/**
 * @desc: This function will return all the documentIds of the ocr.
 * @param {Object} enquiry
 * @return {[]}
 */
export function collectDocumentIds(enquiry) {
  const docIds = []
  for (let key in enquiry) {
    if (OCR_FIELD.includes(key) && enquiry[key] && !docIds?.includes(enquiry[key]?.url)) {
      enquiry[key]?.map(item => docIds?.push(item?.url))
    }
  }
  return docIds;
}

/**
 * @desc: This function will extract all the valid data from the OCR data.
 * @param {Array} ocrData
 * @param {Array} docIds
 * @param {Object} enquiry
 * @param {Object} ui
 * @param {Object} formState
 * @return {{}}
 */
export async function deriveTheDataFromOcr(ocrData, docIds, enquiry, ui, formState) {
  let processedData = [];
  let finalOCrData = [];
  let mappedData = [];

  ocrData.forEach(
    (item) => {
      if (docIds.includes(item.documentId)) {
        item.processedData.forEach((data) => {
          if (!data.isDocumentExpired) {
            processedData.push(data.mappingData);
          }
        })
      }
    })

  if (!processedData.length) return;

  //regex to check the date is in DD/MM/YYYY format.
  const DateRegex = /^(0[1-9]|[12][0-9]|3[01])\/(0[1-9]|1[0-2])\/\d{4}$/;

  //extracting the valid data in a key-value pair
  for (const data of processedData) {
    for (let key in data) {

      if (isValueExists(data[key]) && typeof data[key] !== 'object') {
        let _value = data[key];

        if (key === 'emiratesId') {
          _value = _value.replace(/-/g, "");

        } else if (key.includes("Date")) {
          if (DateRegex.test(_value)) {
            _value = data[key];

          } else {
            _value = null
          }
        }

        if (_value) {
          mappedData.push(
            {
              fieldId: key,
              value: _value
            }
          );
        }
      } else {
        if (isValueExists(data[key]?.name) && key !== "professionType") {
          if (data[key]?.async) {
            let path = getPathFromFieldId(key, formState);
            let url = ui[path]?.fetchOptions?.url;

            if (url) {
              const _data = await fetchOptionsApi(url);

              if (_data) {
                const filteredData = _data.find(item => item.name.trim() === data[key]?.name.trim());
                mappedData.push(
                  {
                    fieldId: key,
                    value: filteredData ? filteredData : OTHER_OPTION(key),
                  }
                )
              }
            } else if (ui?.[path]?.fieldType == 'input') {
              mappedData.push(
                {
                  fieldId: key,
                  value: data[key]?.name
                }
              )
            }
          } else if (!data[key].hasOwnProperty('async')) {
            mappedData.push(
              {
                fieldId: key,
                value: data[key]
              }
            )
          }
        }
      }
    }
  }

  //filtering out the data which is not present in the enquiry.
  mappedData.forEach(
    ({ fieldId, value }) => {
      if (!enquiry[fieldId]) {
        finalOCrData.push({ fieldId, value })
      }
    }
  )

  // //returning the final data as an object
  return finalOCrData.reduce(
    (acc, curr) => {
      acc[curr.fieldId] = curr;
      return acc;
    },
    {}
  )
}

export const fieldTypeHandlers = {
  number: (value) => parseFloat(value),
  string: (value) => value,
  boolean: (value) => value === "true" || value === true,
};

function parseAndEvaluateEquation(fieldValue, groups) {
  if (groups) {
    //'gender' notin [2]
    const op1 = groups?.op1; // gender
    const op = groups?.op; // e.g., notin
    const op2 = groups?.op2; // [2]

    if (op1 && op && op2) {
      let rightValue = op2;
      if (op === 'in' || op === 'notin' || op === 'includes') {
        // Parse list, e.g., "1,3,2" => [1, 3, 2]
        rightValue = op2;
      } else if (!isNaN(op2)) {
        rightValue = Number(op2); // Convert to number if it's numeric
      }
      // Evaluate based on operator
      switch (op) {
        case 'in':
          return rightValue?.includes(fieldValue);
        case 'notin':
          return !rightValue?.includes(fieldValue);
        case 'includes':
          return rightValue != null ? (fieldValue || '')?.includes(Number(rightValue)) : null; // String includes
        default:
          return null;
      }
    }
  }
  return null;
}


export const computeTotalPercentage = (data, sourceField = /^fundCategoryAndFundNameAndFundPercentage\d+DD$/, isTotalValid = false, handleChange) => {
  // get all sourceField keys
  const source = Object.keys(data).filter((key) => sourceField.test(key));

  if (source.length <= 0) return 0;

  // calcuate total
  const total = source.reduce((p, c) => {
    const field = data[c];
    let { value } = field || {};
    if (typeof value === 'object' && value !== null) value = value.id;

    if (isTotalValid && (['', null, 0].includes(Number(value)) && ![0, '0'].includes(value)) && handleChange) {
      handleChange(0, c, data[c].path);
    }

    value = Number(value);
    return p + value;
  }, 0);

  return total;
};

export const disableOtherFieldsOnTotal = (data, formUi, isTotalValid = true, sourceField = /^fundCategoryAndFundNameAndFundPercentage\d+DD$/) => {
  // get all sourceField keys
  const source = Object.keys(data).filter((key) => sourceField.test(key));

  if (source.length <= 0) return;

  // toggle disabled key
  source.forEach((id) => {
    let { value, path } = data[id];
    if (typeof value === 'object' && value !== null) value = value.id;

    const field = formUi[path];
    if (field) {
      if (id?.includes('fundCategoryAndFundNameAndFundPercentage') && field?.fieldId?.includes('fundCategoryAndFundNameAndFundPercentage')) {
      formUi[path] = { ...field, attributes: { ...field.attributes, disabled: isTotalValid && ['', null, 0, '0'].includes(value) } };
      }
    }
  });
};
