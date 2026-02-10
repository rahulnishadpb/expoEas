import { debounce, defaultTo, isEmpty } from 'lodash';
import React, { useCallback, useEffect, useImperativeHandle, useMemo, useRef, useState } from 'react'
import { useQuery } from 'react-query';
import { useSelector } from 'react-redux';
import {
  addLimitValidation,
  collectDocumentIds,
  computeTotalPercentage,
  convertToType,
  deriveTheDataFromOcr,
  disableOtherFieldsOnTotal,
  getFormInitialState,
  updateConstraint,
  validateField
} from '../../../helper/form.helper';
import { COUNTRY_PRODUCT_IDS, FIELD_DATATYPE, OCR_ENABLED, OCR_FIELD, TWENTY_FOUR_HOURS } from '../../../lib/constant';
import { compareFieldsVal, flattenAllNestedProperties, isValueExists, } from '../../../lib/utils';
import { saveDataInEnquiry } from '../../../services/common.service';
import { callCustomerOcrData } from '../../../services/upload.service';
import Section from './section/Section';
import { Button, View, Text } from 'react-native';
import createStyles from './style';
import FormSkeleton from '../../skeleton/form/formSkeleton';
import FormContext from './FormContext';
export { useForm } from './FormContext';

const TOTAL_FIELD = 'totalOfFundPercentageDD';

const Form = React.forwardRef(({ json, data, limit, name, updateEnquiry }, ref) => {
  const { countryProductID, indianIp = null, plans, enquiryData = [] } = useSelector(state => state.enquiry);
  const [formState, setFormState] = useState({});
  const [errors, setErrors] = useState({});
  const [constraints, setConstraints] = useState({});
  const [ui, setUi] = useState({});
  const [pathField, setPathField] = useState({});
  const [isProcessing, setIsProcessing] = useState(true);
  const [isSuggestionDoc, setIsSuggestionDoc] = useState(false)
  const [touched, setTouched] = useState({});
  const [form, setForm] = useState([]);
  const fieldRef = useRef();

  const enquiry = enquiryData?.[0] ?? {};

  const {
    planId = null,
  } = enquiry;

  const {isInternalIp} = indianIp

  const isBooked = data?.bookingStatus || false;

  const debouncedAutoSave = useCallback(
    debounce((touched, formState) => {
        onAutoSave(touched, formState)
      }, 3000),
    [errors]
  )

  // Get the ocr data
  const { data: ocrData = [] } = useQuery({
    queryKey: ["customerOcrData"],
    queryFn: () => callCustomerOcrData({ enquiryId: data.enquiryId, isInternalIp: isInternalIp }),
    enabled: OCR_ENABLED?.includes(countryProductID),
    staleTime: TWENTY_FOUR_HOURS
  });


  /**
   * Update the enquiry with the derived data from the ocr
   */
  useEffect(
    () => {
      const asyncFn = async () => {
        if (isBooked && ui) {

          if (!ocrData?.data?.length) return;

          const getDocIdFromTheEnquiry = collectDocumentIds(data);
          const derivedOCrData = await deriveTheDataFromOcr(ocrData.data, getDocIdFromTheEnquiry, data, ui, formState);

          if (derivedOCrData) updateEnquiry(derivedOCrData);

        }
      };
      asyncFn();

      // initially set 0 in empty fields if total is valid
      if (formState && formState[TOTAL_FIELD]) {
        const total = computeTotalPercentage(formState);

        if (total === 100) {
          computeTotalPercentage(formState, undefined, true, handleChange);
        }
      }
    },
    [ui, ocrData]
  );

  useEffect(
    () => {

      if (!json.length) return;
      const { formState, ui, errors, pathFields } = getFormInitialState(json, data, countryProductID);

      // initially set total field
      if (formState[TOTAL_FIELD]) {
        const total = computeTotalPercentage(formState);
        formState[TOTAL_FIELD].value = total;

        if (total === 100) {
          computeTotalPercentage(formState, undefined, true);
        }
      }
      setFormState(formState);
      setUi(ui);
      setErrors(errors);
      setPathField(pathFields);
      setForm(json);
    },
    [json, data]
  );

  useEffect(() => {
    if (!limit) return;
    const uiForm = addLimitValidation(json, limit)
    setUi(uiForm);

  }, [limit, json])

  // Update the constraints when the values change
  useEffect(
    () => {
      if (isEmpty(formState)) return;
      let planDataNestedKeys = flattenAllNestedProperties(plans);
      let constraints = updateConstraint(json, { ...data, ...formState, ...planDataNestedKeys, isInternalIp });
      setConstraints(constraints);
      isProcessing && setIsProcessing(false);

      if (formState[TOTAL_FIELD]) {
        setUi((p) => {
          const newState = {...p};
          disableOtherFieldsOnTotal(formState, newState, formState[TOTAL_FIELD]?.value === 100);
          return newState;
        });
      }
    },
    [formState, json, plans]
  );

  //unload event called to stop the user from leaving the page

  // Todo Proposal
  // useEffect(() => {

  //   const isFormTouched = !isEmpty(touched);
  //   const handleBeforeUnload = (event) => {
  //     if (isFormTouched) {
  //       event.preventDefault();
  //       event.returnValue = ''; // For Chrome
  //     }
  //   };

  //   window.addEventListener('beforeunload', handleBeforeUnload);

  //   return () => {
  //     window.removeEventListener('beforeunload', handleBeforeUnload);
  //   };
  // }, [touched]);


  useEffect(
    () => {
      debouncedAutoSave(touched, formState);
      return () => debouncedAutoSave.cancel();
    },
    [formState]
  );

  const checkIfErrorInField = (fieldId) => {
    return !errors?.[formState?.[fieldId]?.path]
  }

  /**
   * Save the data in the enquiry when the field is touched
   * @param touched
   * @param formState
   * @return {Promise<void>}
   */
  async function onAutoSave(touched, formState) {
    if (isEmpty(touched)) return;

    if (!shouldFieldBeAutoSaved()) return;
    const fieldIds = Object.keys(touched)

    if (fieldIds.length === 0) return;

    const payload = fieldIds
      .reduce(
        (acc, fieldId) => {
          let fieldPayload = createPayload(fieldId, formState);
          if (!checkIfErrorInField(fieldId)) return acc;
          //add payloadFields data
          if (typeof formState?.[fieldId]?.value === 'object' && formState?.[fieldId]?.value?.payloadFields) {
            for (let key in formState?.[fieldId]?.value?.payloadFields) {
              if (formState?.[fieldId]?.value?.payloadFields?.hasOwnProperty(key)) {
                acc[key] = formState?.[fieldId]?.value?.payloadFields?.[key];
              }
            }
          }
          if (isValueExists(fieldPayload) || formState?.[fieldId]?.hasOwnProperty('defaultValue')) {
            acc[fieldId] = fieldPayload;
          }
          return acc;
        },
        {}
      );
    if (payload?.chassisNumber) {
      delete payload?.chassisNumber;
    }
    if (formState?.['totalOfFundPercentageDD']) {
        let isTotalOfFundPercentageDD = formState?.['totalOfFundPercentageDD']?.value;
        if (isTotalOfFundPercentageDD != 100) {
          return;
        }
    }
    if (Object.keys(payload)?.length) {
      payload.enquiryId = data.enquiryId;

      try {
        await saveDataInEnquiry(payload);
      } catch (e) {
        console.error("auto save failed!", e);
      } finally {
        ref?.current?.clearTouched(Date.now());
      }
    }

  }

  /**
   * Create the payload for the auto-save
   * @param {string}fieldId
   * @param {Object}formState
   * @return {{}}
   */
  function createPayload(fieldId, formState) {

    if (!formState?.[fieldId]) return;

    let payload = {};
    const { value, fieldType, dataTypeId } = formState?.[fieldId];
    const ids = isValueExists(value)
      ? Array.isArray(value)
        ? value.map(v => v.id)
        : typeof value === 'object'
          ? value?.id
          : value
      : null;

    // If the value does not exist or the field is not in the OCR_FIELD, return
    const field = formState?.[fieldId];
    if (!isValueExists(value) && field?.hasOwnProperty('defaultValue')) {
      // Check if the default value exists and set it in payload
      if (field?.defaultValue == 'null' || field?.defaultValue == 'NULL') {
        payload[fieldId] = null;
      } else {
        payload[fieldId] = field?.defaultValue;
        if (dataTypeId && !fieldId.includes('DD')) {
          payload[fieldId] = convertToType(payload[fieldId], dataTypeId)
        }
      }
      if (fieldId.includes('DD')) {
        payload[fieldId] = {
          value: payload[fieldId],
          dataType: dataTypeId,
        };
      }
      return payload[fieldId];
    }

    if (!isValueExists(value)) return;

    if (fieldId === 'termAndCondition'
      && (OCR_FIELD.includes(fieldId) && !!isInternalIp))
      return;

    if (fieldId.includes('DD')) {
      payload[fieldId] = { value: defaultTo(ids, value), dataType: dataTypeId }

    } else if (fieldType === 'dropdown'
      || fieldType === 'radio'
      || fieldType === 'checkboxRight'
      || fieldType === 'checkboxList'
      || fieldType === 'multiSelectDropdown'
    ) {
      payload[fieldId] = ids
    } else {
      payload[fieldId] = dataTypeId === FIELD_DATATYPE.NUMBER ? parseInt(value) : value
    }
    return payload[fieldId];
  }

  useImperativeHandle(
    ref,
    () => ({
      getFormState: () => formState,
      getErrors: () => errors,
      getConstraints: () => constraints,
      getPathField: () => pathField,
      getUi: () => ui,
      getFieldRef: () => fieldRef,
      hasErrors: () => {
        for (const path in errors) {
          if (constraints[path].valid && errors[path]) {
            return true;
          }
        }
        return false;
      },
      getTouched: () => touched,
      clearTouched: (ts) => {
        setTouched(
          prevState => {
            // create a new touched object
            const newTouched = {};

            // loop through the previous touched object
            for (const key in prevState) {
              // check if the key's timestamp is greater than the provided timestamp
              if (prevState[key] > ts) {
                // if it is, add it to the new touched object
                newTouched[key] = prevState[key];
              }
            }

            // return the new touched object
            return newTouched;
          }
        );
      },

      validateAllField: () => {
        const errors = {};
        let hasError = false;
        let firstErrorPath;
        let planDataNestedKeys = flattenAllNestedProperties(plans);

        for (const path in ui) {
          if (!constraints[path].valid) continue;
          errors[path] = validateField(formState[ui[path].fieldId].value, ui[path], { ...data, ...formState, ...planDataNestedKeys })
          if (!hasError && errors[path] && (ui[path]?.attributes?.internal ? isInternalIp : true)) {
            hasError = true;
            firstErrorPath = path;
          }
        }
        setErrors(errors);
        return { hasError, firstErrorPath };
      }
    }),
    [formState, errors, constraints, pathField, ui]
  );


  /**
   * Check if the field should be auto-saved
   * @return {boolean}
   */
  function shouldFieldBeAutoSaved() {
    const autoSave_mandatory_productIds = [1, 4, 5, 53, 56, 8, 11, 18, 7];

    if (countryProductID === COUNTRY_PRODUCT_IDS.PRODUCT_ID_5 && planId === 2360) {
      return false;
    }

    return autoSave_mandatory_productIds.includes(countryProductID) ? true : false;

  }

  function toggleSuggestionDoc() {
    setIsSuggestionDoc(!isSuggestionDoc)
  }

  /**
   * Handle the change in the field value
   * if the field is dependent on other fields, reset the dependent fields
   * if the field is not updated by Ocr, set the field as touched
   * if the field is updated by Ocr, set the old value and clear it after 5 seconds
   * @param value
   * @param fieldId
   * @param path
   * @param options
   */
  const handleChange = useCallback(
    (value, fieldId, path, options = {}) => {
      // replace: replace the value with the new value,
      // isOcrFields:  updates the field old value in this case,

      const { isOCrFieldUpdating = false, isOcrFields = false, replace = false } = options;
      let planDataNestedKeys = flattenAllNestedProperties(plans);

      // Set the field as touched.
      // upload logic
      setTouched(prev => ({
        ...prev,
        [fieldId]: Date.now(),
      }));


      setFormState(
        valuePrevState => {
          const newState = { ...valuePrevState };

          // If the field is not updated by Ocr, reset the dependent fields
          if (!isOcrFields) {
            ui[path]
              .dependentFields
              ?.forEach(
                dependentField => {
                  if (newState[dependentField]?.value) {
                    newState[dependentField].value = null;
                  }
                }
              );
          }

           const isError = validateField(
            value,
            ui[path],
            { ...data, ...valuePrevState, ...planDataNestedKeys }
          )

          // Validate the field with the provided fieldId
          setErrors(
            errorPrevState => {
              return {
                ...errorPrevState,
                [path]: isError,
              };
            }
          );

          if ((isOcrFields && compareFieldsVal(value, newState[fieldId].value)) || replace) {
            if (!isError) {
              newState[fieldId] = {
                ...newState[fieldId],
                value,
                oldValue: newState[fieldId].value
              };
            }
          } else {
            newState[fieldId] = {
              ...newState[fieldId],
              value,
              oldValue: null,
            };
          }

          // compute total percentage and handle error
          if (fieldId !== TOTAL_FIELD && newState[TOTAL_FIELD]) {
            const sum = computeTotalPercentage(newState);

            if (newState[TOTAL_FIELD].value !== sum) {
              newState[TOTAL_FIELD].value = sum;
              handleChange(sum, TOTAL_FIELD, newState[TOTAL_FIELD].path);
  
              if (sum === 100) {
                computeTotalPercentage(newState, undefined, true, handleChange);
              }
            }
          }

          return newState;
        }
      );
    },
    [ui]
  );

  const shouldRunOCR = countryProductID === COUNTRY_PRODUCT_IDS.PRODUCT_ID_1
    ? isInternalIp
    : isInternalIp;
  const style = useMemo(() => createStyles(), []);

  return (
    <FormContext.Provider
      value={{
        formState,
        errors,
        constraints,
        ui,
        handleChange,
        pathField,
        enquiryId: data?.enquiryId,
        enquiry: data,
      }}
    >
      {
        isProcessing
          ? <FormSkeleton />
          : <>
            <View style={style.container}>
              <Text style={[style.labelText]}>
                {name + ' '}
              </Text>
            </View>
            <Section sections={form} ref={fieldRef} />
          </>
      }
    </FormContext.Provider>
  );
}
);

export default Form;
