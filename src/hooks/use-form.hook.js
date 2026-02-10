import {get} from 'lodash';
import moment from 'moment/moment';
import {useCallback, useDebugValue, useReducer} from 'react';

const getReducer = (state, action) => {
  switch (action.type) {
    case 'update':
      return updateField(state, action);
    case 'validate':
      return validateAll(state);
    case 'submit':
      let _state = validateAll(state);
      if (action.payload.postValidation instanceof Function)
        _state = action.payload.postValidation(_state);

      if (!_state.some(field => !!field.error)) action.payload.onSubmit(_state);
      return _state;
    case 'reset':
      return action.payload.initialState;
    default:
      return state;
  }
};

function validateAll(state) {
  return state.map((field, i, self) => validateField(field, self));
}

function validateField(field, state) {
  // console.log('run validation....', state)
  const {value, validations} = field;
  let error = null;

  if (!Array.isArray(validations)) return field;

  for (const validation of validations) {
    // required validation
    if (validation.type === VALIDATION_TYPES.REQUIRED) {
      if (
        (field.fieldType === 'dropdown' && !field.value[field.optionValue]) ||
        !value
      ) {
        error = validation.errorMessage || 'This field is required';
      }
    }

    // regex validation
    if (validation.type === VALIDATION_TYPES.REGEX && value) {
      const regex = new RegExp(validation.pattern);
      if (!regex.test(value)) {
        error = validation.errorMessage || DEFAULT_ERROR_MESSAGE;
      }
    }

    // range validation
    if (validation.type === VALIDATION_TYPES.RANGE) {
      error = rangeValidation(validation, field);
    }

    // emirates id validation
    if (validation.type === VALIDATION_TYPES.EMIRATES_ID) {
      error = emirateValidation(validation, field);
    }

    // dependency validation
    if (validation.type === VALIDATION_TYPES.DEPENDENCY) {
      error = dependencyValidation(validation, field);
    }

    if (validation.type === VALIDATION_TYPES.EVALUATION) {
      error = evaluationValidation(validation, field);
    }

    // custom validation
    if (
      validation.type === VALIDATION_TYPES.FUNCTION &&
      validation.function instanceof Function
    ) {
      error = validation.function(value, state);
    }

    if (error) break;
  }

  return {...field, error};
}

function updateField(state, {id, payload: {value, callback, error, skipValidation}}) {
  let newData = state.map((field, i, self) => {
    return field.fieldId === id
      ? (skipValidation || error)
        ? {...field, value, error: skipValidation ? null : error}
        : validateField({...field, value}, self)
      : field;
  });

  // update dependent fields
  newData = newData.map(field => {
    if (field.dependencies && field.dependencies.length) {
      let validate = false;
      field.dependencies.forEach(dependency => {
        if (dependency.id === id) {
          dependency.value = value;
          validate = true;
        }
      });

      if (validate) return validateField(field, newData);
    }
    return field;
  });

  if (callback instanceof Function) {
    newData = callback(newData, id);
  }

  return newData;
}

export function useForm(initialState) {
  const reducer = useCallback(getReducer, []);
  const [state, dispatch] = useReducer(reducer, initialState);
  useDebugValue('useForm');

  /**
   * @desc update the value of a field and sets error after running validations, if any
   * @param {string} id - unique field id
   * @param {?function} callback - an optional function which will be called after updating the field, this function will receive the updated state and the 'id', it must return the form state
   * @returns {function} - onChange function for the field which accepts new value as parameter
   */
  const handleChange = useCallback(
    (id, callback) => (value, error, skipValidation = false) => {
      dispatch({type: 'update', id, payload: {value, callback, error, skipValidation}});
    },
    [],
  );

  /**
   * @desc returns a function which should be called on form submit, accepts a callback function which will be called on successful validation of all fields
   * @param {function} onSubmit - callback function to be called when form is submitted
   * @param {?function} postValidation - an optional function which will be called after running validations, this function will receive the updated state, it must return the form state
   * @returns {function(): void}
   */
  const handleSubmit = (onSubmit, postValidation) => () =>
    dispatch({type: 'submit', payload: {onSubmit, postValidation}});

  const handleReset = callback => () =>
    dispatch({type: 'reset', payload: {callback, initialState}});

  return {state, handleChange, handleSubmit, handleReset};
}

const DEFAULT_ERROR_MESSAGE = 'Invalid input';
const VALIDATION_TYPES = {
  DEPENDENCY: 'dependency',
  REQUIRED: 'required',
  REGEX: 'regex',
  RANGE: 'range',
  FUNCTION: 'function',
  EVALUATION: 'evaluation',
  EMIRATES_ID: 'emiratesId',
};

const RANGE_DATE_TYPE = {
  DAY: 'days',
  YEAR: 'years',
  MONTH: 'months',
  MACRO: 'macro',
  DATE: 'date',
};

/**
 * @desc Operand structure
 * @typedef {Object} Operand
 * @property {('dependency'|'number'|'path'|'this')} type - operand type
 * @property {string} [dependencyId] - for type 'dependency', 'dependencyId' is required
 * @property {any} [value] - for type 'number', 'value' is required
 * @property {string} [path] - for type 'path', 'path' is required
 */

/**
 * @desc Operation structure
 * @typedef {Object} Operation
 * @property {string} id - operation id
 * @property {"addMonthsToDate"|"addYearsToDate"|"addDaysToDate"|
 *      "subtractDaysFromDate"|"lessThanDate"|"moreThanDate"|
 *      "equalDates"|"and"} operator - operation name
 * @property {Operand} operand1 - first operand
 * @property {Operand} operand2 - second operand
 * @property {any} result - operation result
 */

/**
 * @desc Validation object definition;
 *        subType = date, is used with type = range;
 *        subType = lessThanEqual|minDate|maxDate|expression, are used with type = dependency;
 * @typedef {Object} Validation
 * @property {('required'|'regex'|'range'|'dependency'|'evaluation')} type - validation type
 * @property {?('date'|'lessThanEqual'|'minDate'|'maxDate')} subType - validation subtype
 * @property {string} errorMessage - error message
 * @property {string} pattern - regex pattern
 * @property {string} minDate - min date
 * @property {string} maxDate - max date
 * @property {number} min - min value
 * @property {number} max - max value
 * @property {string} dependencyId - dependency id
 * @property {Operation[]} operations - operations to be performed, for subType = 'expression', will be executed in order
 * @property {Object} evaluate - validation evaluation to perform, will be executed after operations
 * @property {string} evaluate.operator - evaluation operator
 * @property {Operand} evaluate.operand1 - first operand
 * @property {Operand} evaluate.operand2 - second operand
 */

/**
 * @typedef {Object} Dependency
 * @property {string} id - dependency id
 * @property {any} value - dependency value
 */

/**
 * @desc Field object definition
 * @typedef {Object} Field
 * @property {string} fieldId - field id
 * @property {'dropdown'|'input'|'date'} fieldType - field type
 * @property {'dateString'|'string'|'number'} fieldDataType - field data type
 * @property {string} label - field label
 * @property {string} placeholder - field placeholder
 * @property {string|number} value - field value
 * @property {null|string} error - field error
 * @property {string} format - date format for date field
 * @property {boolean} fetch - should fetch options
 * @property {Object} fetchOptions - fetch options
 * @property {string} fetchOptions.url - fetch url
 * @property {string} fetchOptions.idKey - key to use as id in fetched data
 * @property {string} fetchOptions.valueKey - key to use as label in fetched data
 * @property {string} optionLabel - key to use as label in dropdown options
 * @property {string} optionValue - key to use as value in dropdown options
 * @property {Validation[]} validations - field validations
 * @property {Dependency[]} dependencies - field dependencies
 * @property {Object} attributes - field attributes
 * @property {boolean} attributes.readOnly - field read only state
 */

/**
 * @desc get moment date object
 * @this {Field} field
 * @param {moment.Moment | Date | string | number | (number | string)[] | moment.MomentInputObject | void} _date
 * @return {moment.Moment}
 */
const getDate = _date => {
  const {format = 'DD/MM/yyyy'} = this || {};
  if (_date === 'today') _date = moment().format(format);

  return moment(_date, format);
};

/**
 * @desc lookup field dependency by id
 * @param {Field} field
 * @param {Dependency.id} id - dependency id
 * @return {Dependency.value|null} - returns dependency value
 */
const dependencyLookup = (id, field) => {
  if (Array.isArray(field.dependencies)) {
    const _field = field.dependencies.find(dependency => dependency.id === id);
    if (!_field) throw new Error(`Dependency field not found with id: ${id}`);

    return _field.value;
  }
  return null;
};

/**
 * @desc get operand's value
 * @this {Field} field
 * @param {Operand} operand
 * @return {*|null} - returns operand's value
 */
function handleOperand(operand) {
  if (operand.type === 'dependency') {
    return dependencyLookup(operand.dependencyId, this);
  } else if (operand.type === 'number') {
    return operand.value;
  } else if (operand.type === 'path') {
    return get(this, operand.path);
  } else if (operand.type === 'this') {
    return this.value;
  }
}

/**
 * @desc perform operation on operands
 * @this {Object} field
 * @param {Operation.operator} operation
 * @param {Operand.value} operand1 - first operand value
 * @param {Operand.value} operand2 - second operand value
 * @return {*} - returns result of operation
 */
function handleOperation(operation, operand1, operand2) {
  const _getDate = getDate.bind(this);
  switch (operation) {
    case 'addMonthsToDate':
      return moment(_getDate(operand1)).add(operand2, 'months');
    case 'addYearsToDate':
      return moment(_getDate(operand1)).add(operand2, 'years');
    case 'addDaysToDate':
      return moment(_getDate(operand1)).add(operand2, 'days');
    case 'subtractDaysFromDate':
      return moment(_getDate(operand1)).subtract(operand2, 'days');
    case 'lessThanDate':
      return moment(_getDate(operand1)).isBefore(_getDate(operand2));
    case 'moreThanDate':
      return moment(_getDate(operand1)).isAfter(_getDate(operand2));
    case 'equalDates':
      return moment(_getDate(operand1)).isSame(_getDate(operand2));
    case 'and':
      return operand1 && operand2;
    default:
      return null;
  }
}

/**
 * @desc perform 'expression' type dependency validation on field
 * @param {Field} field
 * @param {Validation} validation
 * @return {null|string} - returns error message if validation fails, else null
 */
function evaluationValidation(validation, field) {
  const {
    operations,
    evaluate,
    errorMessage = DEFAULT_ERROR_MESSAGE,
  } = validation;

  const _handleOperand = handleOperand.bind(field);
  const _handleOperation = handleOperation.bind(field);

  if (Array.isArray(operations)) {
    for (const operation of operations) {
      const operand1Value = _handleOperand(operation.operand1);
      const operand2Value = _handleOperand(operation.operand2);
      operation.result = _handleOperation(
        operation.operator,
        operand1Value,
        operand2Value,
      );
    }
  }

  const operand1Value = _handleOperand(evaluate.operand1);
  const operand2Value = _handleOperand(evaluate.operand2);

  const result = _handleOperation(
    evaluate.operator,
    operand1Value,
    operand2Value,
  );
  return result ? null : errorMessage;
}

function getDateType(date, dateType, format = 'YYYY-MM-DD') {
  if (!date || !dateType) {
    return moment().format(format);
  }
  if (dateType == RANGE_DATE_TYPE.MACRO) {
    return moment().format(format);
  } else if (
    dateType == RANGE_DATE_TYPE.DAY ||
    dateType == RANGE_DATE_TYPE.MONTH ||
    dateType == RANGE_DATE_TYPE.YEAR
  ) {
    return moment().add(date, dateType).format(format);
  } else if (dateType == RANGE_DATE_TYPE.DATE) {
    return moment(date, TIME_FORMAT1).format(format);
  }
}

/**
 * @desc handle 'dependency' type validation on field
 * @param {Field} field
 * @param {Validation} validation
 * @return {string|null} - returns error message if validation fails, else null
 */
function dependencyValidation(validation, field) {
  const {value} = field;
  const _getDate = getDate.bind(field);

  const dependencyValue = dependencyLookup(validation.dependencyId, field);

  if (validation.subType === 'lessThanEqual') {
    if (Number(value) > Number(dependencyValue)) {
      return validation.errorMessage || DEFAULT_ERROR_MESSAGE;
    }
  } else if (validation.subType === 'minDate') {
    if (
      !dependencyValue ||
      moment(value, field.format).isBefore(_getDate(dependencyValue))
    ) {
      return validation.errorMessage || DEFAULT_ERROR_MESSAGE;
    }
  } else if (validation.subType === 'maxDate') {
    if (moment(value, field.format).isAfter(_getDate(dependencyValue))) {
      return validation.errorMessage || DEFAULT_ERROR_MESSAGE;
    }
  }

  return null;
}
const getTime = () => {
  const d = new Date();
  const hours = String(d.getHours()).padStart(2, '0');
  const minutes = String(d.getMinutes()).padStart(2, '0');
  return `${hours}:${minutes}`;
};

/**
 * @desc handle 'range' type validation on field
 * @param {Field} field
 * @param {Validation} validation
 * @return {null|string} - returns error message if validation fails, else null
 */
function rangeValidation(validation, field) {
  const {value} = field;
  const _getDate = getDate.bind(field);

  // date range validation
  if (validation.subType === 'date') {
    const selectedDate = _getDate(value);
    let minDate = _getDate(validation.minDate);
    let maxDate = _getDate(validation.maxDate);
    if (validation.maxDateType || validation.minDateType) {
      maxDate = getDateType(validation.maxDate, validation.maxDateType);
      minDate = getDateType(validation.minDate, validation.minDateType);
    }
    if (validation.minDate && validation.maxDate) {
      if (selectedDate.isBefore(minDate) || selectedDate.isAfter(maxDate)) {
        return validation.errorMessage || 'Invalid date';
      }
    } else if (validation.minDate && selectedDate.isBefore(minDate)) {
      return validation.errorMessage || 'Invalid date';
    } else if (validation.maxDate && selectedDate.isAfter(maxDate)) {
      return validation.errorMessage || 'Invalid date';
    }
  } else if (validation.subType === 'time') {
    if (value.toString() < getTime()) {
      return validation.errorMessage || 'Invalid time';
    }
  } else if (validation.subType == 'length') {
    if (value?.length > validation.max || value?.length < validation.min) {
      return validation.errorMessage || DEFAULT_ERROR_MESSAGE;
    }
  }
  // numeric range validation
  else if (Number(value) > validation.max || Number(value) < validation.min) {
    return validation.errorMessage || DEFAULT_ERROR_MESSAGE;
  }

  return null;
}

/**
 * @desc handle 'emirates' type validation on field
 * @param {Field} field
 * @param {Validation} validation
 * @return {null|string} - returns error message if validation fails, else null
 */
function emirateValidation(validation, field, enquiry) {
  const {value} = field;

  let dob = null;
  if (enquiry?.['dateOfBirth']) {
    dob = enquiry?.['dateOfBirth'];
  }
  if (`${value}`?.length > 15) {
    return validation.errorMessage || DEFAULT_ERROR_MESSAGE;
  }
  if (dob) {
    let dobYear = dob.slice(dob.lastIndexOf('/') + 1);
    if (
      value?.toString().indexOf('784' + dobYear) <= -1 ||
      dobYear.length < 4
    ) {
      return validation.errorMessage || DEFAULT_ERROR_MESSAGE;
    }
    return null;
  } else {
    return null;
  }
}
