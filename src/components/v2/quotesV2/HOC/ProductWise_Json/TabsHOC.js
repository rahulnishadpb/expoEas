import React, { createContext, useContext, useEffect, useState } from 'react';

import { cloneDeep } from 'lodash';
import dayjs from "dayjs";
import customParseFormat from 'dayjs/plugin/customParseFormat';
import { useDispatch, useSelector } from 'react-redux';
import {
  callPostApi,
  getUserVehicleDetails,
} from '../../api/editInfoApiCall.js';
import { EDIT_DETAIL_TAB_DATA, TAB_DATA } from './TabsData.js';
import { COUNTRY_PRODUCT_IDS } from '../../../../../utilities/Constants.js';
import FormPrefillUtils from '../../../../../utilities/FormPrefillUtils.js';
import ValidationUtils from '../../../../../utilities/ValidationUtils.js';
import CalculationUtils from '../../../../../utilities/CalculationUtils.js';
import MiscUtils from '../../../../../utilities/MiscUtils.js';
import StorageKeys from '../../../../../utilities/keys/StorageKeys.js';
import StorageUtils from '../../../../../utilities/StorageUtils.js';
import { deleteMAF } from '../../../../../api/EnquiryService.js';
import { getEnquiries, updateEnquiry } from '../../api/quoteApiCall.js';
import { setEnquiries } from '../../../../quotes/actions/QuoteActions.js';

dayjs.extend(customParseFormat);

const DEFAULT_TAB = 0,
  FINANCIAL_DETAIL = 1;

// Move these to component state to avoid memory leaks and shared state issues
const DetailTabContextWithoutRef = createContext({});
export const useDetailTab = () => useContext(DetailTabContextWithoutRef);

const TOTAL_MEMBER = {
  2: 8,
  3: 5,
};

const TabsHOC = props => {
  const {
    children,
    ipData,
    setQuestionPopupStatus,
    questionPopupJson,
    isEditDetail,
    json = null,
    abortV2Calls,
    initEnquiriesAndQuotes,
  } = props;
  const { enquiries, pageDetails, clickedDetails } = useSelector(state => state.quotesReducer);
  const { enquiryId, countryProductId, refUrl } = pageDetails || {};

  // Convert module-level variables to refs to prevent memory leaks
  const memoCacheRef = React.useRef({});
  const enquiryPayloadRef = React.useRef({});
  const whatsappPayloadRef = React.useRef(null);
  const filterPayloadRef = React.useRef([]);
  const isTabVisitedRef = React.useRef([0]);
  const callFiltersApiRef = React.useRef(true);
  
  // Use refs for easy access (backward compatible with existing code)
  const memoCache = memoCacheRef.current;
  const enquiryPayload = enquiryPayloadRef.current;
  let whatsappPayload = whatsappPayloadRef.current;
  const filterPayload = filterPayloadRef.current;
  const isTabVisited = isTabVisitedRef.current;
  let callFiltersApi = callFiltersApiRef.current;
  
  let enquiry = null;
  if (
    countryProductId == 3 ||
    (countryProductId == 2 && enquiries?.[0]?.journeyType >= 10)
  ) {
    if (enquiries) {
      enquiry = FormPrefillUtils.getUserDataFromEnquiry(enquiries);
    }
  } else {
    enquiry = enquiries?.find((enquiry) => enquiry.enquiryId === enquiryId);
  }
  const active =
    ipData?.isInternalIp ||
      questionPopupJson ||
      isEditDetail ||
      [1, 4, 2].includes(countryProductId)
      ? DEFAULT_TAB
      : FINANCIAL_DETAIL;
  const [activeTab, setActiveTab] = useState(active);
  const tabData = cloneDeep(
    isEditDetail
      ? EDIT_DETAIL_TAB_DATA(
        countryProductId,
        clickedDetails,
        enquiry?.healthCategory?.id,
        enquiry,
      )
      : json
        ? json
        : TAB_DATA[countryProductId],
  );
  const [tab, setTab] = useState(tabData);
  const [loading, setLoading] = useState(false);
  const [updateMsg, setUpdateMsg] = useState('');
  const [apiLoading, setApiLoading] = useState(false);
  const dispatch = useDispatch();
  useEffect(() => {
    let isMounted = true;
    
    const fetchData = async () => {
      let _tab = await populatingValueWithPrefilledData(activeTab);
      if (isMounted) {
        setTab(_tab);
      }
    };
    
    fetchData();
    
    return () => {
      isMounted = false;
    };
  }, [activeTab]);

  const handleTabChange = id => {
    checkIfTabContainError(tab[activeTab]);
    if (!isTabVisited.includes(activeTab)) {
      isTabVisited.push(activeTab);
    }
    setActiveTab(id);
  };

  const onClosePopup = () => {
    // Reset refs instead of module variables
    isTabVisitedRef.current = [0];
    memoCacheRef.current = {};
    enquiryPayloadRef.current = {};
    whatsappPayloadRef.current = null;
    filterPayloadRef.current = [];
    callFiltersApiRef.current = true;
    setQuestionPopupStatus();
  };

  async function populatingValueWithPrefilledData(activeTab) {
    let _tab = cloneDeep(tabData);

    try {
      let selectedTab = cloneDeep(_tab[activeTab]);
      const journeyType = parseInt(enquiry?.journeyType);
      const isDomesticWorkerLead =
        countryProductId == COUNTRY_PRODUCT_IDS.PRODUCT_ID_3 &&
        enquiry?.healthCategory?.id === 3;

      const processField = async (field, currentField) => {
        if (currentField?.error) field.error = currentField.error;
        if (currentField?.value) field.value = currentField.value;
        if (currentField?.dependencies) {
          const allValuesNotNull = currentField.dependencies.every(
            dep => dep.value !== null,
          );
          if (allValuesNotNull) field.dependencies = currentField.dependencies;
        }
        if (
          field.fieldId === 'variantId' &&
          ValidationUtils.checkValueExists(field?.value?.id) &&
          !field?.attributes?.disabled &&
          enquiry?.chassisNumber
        ) {
          field.attributes.disabled = true;
        }
        if (
          isDomesticWorkerLead &&
          journeyType >= 11 &&
          field.fieldId === 'income'
        ) {
          field.attributes.disabled = true;
        }
      };

      for (let index = 0; index < _tab.length; index++) {
        if (index === activeTab) {
          selectedTab.json.forms = await populateFieldsWithValueAndFetchingUrls(
            selectedTab.json.forms,
          );
          selectedTab.isError = tab[activeTab]?.isError;

          selectedTab.json.forms.forEach((form, formIndex) => {
            const currentForm = tab[activeTab].json.forms[formIndex];
            form.fields.forEach((field, fieldIndex) => {
              const currentField = currentForm.fields[fieldIndex];
              processField(field, currentField);
            });
          });
          _tab[index] = selectedTab;
        } else {
          _tab[index] = tab[index];
        }
      }
    } catch (error) {
      console.error('Error populating fields:', error);
    } finally {
      setLoading(false);
    }
    return _tab;
  }

  const getFormField = (form, key) => {
    let formField = null;
    form?.fields?.some(field => {
      if (field.fieldId === key) {
        formField = field;
        return true;
      }
      if (
        field?.childFields ||
        (key === 'memberCheckbox' && field.fieldType === 'compoundCheckbox')
      ) {
        return field?.childFields?.some(childField =>
          childField?.fields?.some(childFieldField => {
            if (childFieldField.fieldId === key) {
              formField = childFieldField;
              return true;
            }
            return false;
          }),
        );
      }
      if (
        field?.fields?.length ||
        (key === 'familyCheckbox' && field.fieldType === key)
      ) {
        return field?.fields?.some(fieldField =>
          fieldField?.childFields?.some(childField =>
            childField?.fields?.some(childFieldField => {
              if (childFieldField.fieldId === key) {
                formField = childFieldField;
                return true;
              }
              return false;
            }),
          ),
        );
      }
      return false;
    });
    return formField;
  };

  const resetDependencies = (formData, key) => {
    const formField = formData
      .flatMap(form => getFormField(form, key))
      .find(Boolean);

    if (!formField?.dependentFields) {
      return formData;
    }
    return formData?.map(form => {
      formField.dependentFields.forEach(dependentKey => {
        const formDependentField = getFormField(form, dependentKey);
        if (!formDependentField) return;
        if (dependentKey === 'memberCheckbox') {
          formDependentField.compoundCounter = 0;
          formDependentField.isCompoundCheckboxSelected = false;

          formDependentField.childFields?.forEach(childField => {
            childField.fields?.forEach(innerChildField => {
              formData = resetData({
                key,
                formData,
                formDependentField: innerChildField,
                dependentKey: innerChildField.fieldId,
                formField,
              });
            });
          });
        }
        // Handle 'familyCheckbox' type
        else if (dependentKey === 'familyCheckbox') {
          formDependentField.fields?.forEach(childField => {
            childField.compoundCounter = 0;
            childField.isCompoundCheckboxSelected = false;

            childField.childFields?.forEach(innerChildField => {
              innerChildField.fields?.forEach(innerField => {
                formData = resetData({
                  key,
                  formData,
                  formDependentField: innerField,
                  dependentKey: innerField.fieldId,
                  formField,
                });
              });
            });
          });
        }
        // Handle other field types
        else {
          formData = resetData({
            key,
            formData,
            formDependentField,
            dependentKey,
            formField,
          });
        }
      });

      return form;
    });
  };

  const resetData = ({
    key,
    formData,
    formDependentField,
    dependentKey,
    formField,
  }) => {
    if (formDependentField) {
      formDependentField.value = '';
      formDependentField.error = null;
      delete memoCache[dependentKey];
      // travelOrigin == 1; //fromCountry - disabled
      // travelOrigin == 0; //destinationCountries - disabled
      if (
        (countryProductId == COUNTRY_PRODUCT_IDS.PRODUCT_ID_2
          ? (memoCache[key] == 0 &&
            formDependentField?.fieldId == 'destinationCountries') ||
          (memoCache[key] == 1 &&
            formDependentField?.fieldId == 'fromCountry')
          : true) &&
        formDependentField?.attributes?.disabled &&
        formDependentField?.defaultValue
      ) {
        formDependentField.value = formDependentField?.defaultValue;
        memoCache[formDependentField.fieldId] =
          formDependentField?.defaultValue;
      }
      if (formDependentField.dependencies) {
        formDependentField.dependencies = formDependentField.dependencies.map(
          dependency => {
            if (dependency.id === key) {
              dependency.value = formField?.value;
            }
            return dependency;
          },
        );
      }

      if (formDependentField.fetchOptions?.params?.length) {
        let params = formDependentField.fetchOptions?.params?.map(param => {
          if (param.id === key) {
            param.value = formField?.value;
          }
          return param;
        });
        formDependentField.fetchOptions = {
          ...formDependentField.fetchOptions,
          params: params,
        };
      }

      if (formDependentField.fetchOptions?.queryParams) {
        let params = formDependentField.fetchOptions?.queryParams?.map(
          param => {
            if (param.id === key) {
              param.value = formField?.value;
            }
            return param;
          },
        );
        formDependentField.fetchOptions = {
          ...formDependentField.fetchOptions,
          queryParams: params,
        };
      }
      formData = resetDependencies(formData, dependentKey);
    }
    return formData;
  };

  const fillDependency = (dependency, _value, fieldId) => {
    return dependency?.map(item => {
      const value =
        item.id === fieldId
          ? _value || getValueFromCacheOrEnquiry(item.id)
          : getValueFromCacheOrEnquiry(item.id);
      return { ...item, value };
    });
  };
  const getValueFromCacheOrEnquiry = id => {
    return ValidationUtils.checkValueExists(memoCache?.[id])
      ? memoCache?.[id]
      : ValidationUtils.lookUpValueInEnquiry(id, enquiry);
  };
  async function populateChildField(childField) {
    childField.value = getValueFromCacheOrEnquiry(childField.fieldId);

    if (childField?.dependencies) {
      childField.dependencies = fillDependency(
        childField.dependencies,
        null,
        childField.fieldId,
      );
    }

    if (childField?.fetch && childField?.fetchOptions) {
      if (childField?.fetchOptions?.params) {
        childField.fetchOptions.params = fillDependency(
          childField.fetchOptions.params,
          childField.value,
          childField.fieldId,
        );
      }
      if (childField?.fetchOptions?.queryParams) {
        childField.fetchOptions.queryParams = fillDependency(
          childField.fetchOptions.queryParams,
          childField.value,
          childField.fieldId,
        );
      }
    }
    return childField;
  }

  async function populateFieldsWithValueAndFetchingUrls(forms) {
    // setLoading(true); // Set loading to true at the beginning
    for (const row of forms) {
      for (const field of row.fields) {
        await processField(field);
      }
    }
    // Filter forms based on constraints
    return forms?.filter(form => {
      if (form.constraints) {
        return ValidationUtils.isConstraintValid(
          form,
          enquiry,
          ipData,
          memoCache,
          countryProductId == COUNTRY_PRODUCT_IDS.PRODUCT_ID_3 ? {...memoCache, dayjs: dayjs} : memoCache
        );
      }
      return true;
    });
  }

  async function processField(field) {
    field.attributes['isFieldVisible'] = ValidationUtils.isConstraintValid(
      field,
      enquiry,
      ipData,
      memoCache,
    );

    switch (field.fieldType) {
      case 'compoundCheckbox':
        await processCompoundCheckbox(field);
        break;
      case 'familyCheckbox':
        await processFamilyCheckbox(field);
        break;
      default:
        await processDefaultField(field);
    }
  }

  async function processCompoundCheckbox(field) {
    let counter = 0;
    for (const childFields of field.childFields) {
      let subCounter = 0;
      for (let i = 0; i < childFields.fields?.length; i++) {
        let childField = childFields.fields[i];
        childField = await populateChildField(childField);

        if (childField.value) {
          subCounter++;
        }
      }
      if (subCounter > 0) {
        counter++;
        field.compoundCounter = counter;
        field.isCompoundCheckboxSelected = true; // Set default selection as true if member values are present
      }
    }
  }

  async function processFamilyCheckbox(field) {
    let totalMember = 0;
    for (let topField of field.fields) {
      let counter = 0;
      for (const childFields of topField?.childFields) {
        let subCounter = 0;
        for (let i = 0; i < childFields.fields?.length; i++) {
          let childField = childFields.fields[i];
          childField = await populateChildField(childField);
          if (childField.value) {
            subCounter++;
          }
        }
        if (subCounter > 0) {
          counter++;
          topField.compoundCounter = counter;
          topField.isCompoundCheckboxSelected = true; // Set default selection as true if member values are present
          totalMember += counter;
        }
      }
    }
    field.attributes.disabled =
      totalMember > TOTAL_MEMBER[countryProductId] ? true : false;
  }

  async function processDefaultField(field) {
    // Check if the value is already in memoCache.
    if (
      field.fieldId in memoCache &&
      ValidationUtils.checkValueExists(memoCache[field.fieldId])
    ) {
      field.value = memoCache[field.fieldId];
    } else {
      field.value = ValidationUtils.lookUpValueInEnquiry(
        field.fieldId,
        enquiry,
      );
      if (field?.dependencies)
        field.dependencies = fillDependency(
          field.dependencies,
          null,
          field.fieldId,
        );
      memoCache[field.fieldId] = field.value;
    }

    if (field?.fetch && field?.fetchOptions) {
      if (field?.fetchOptions?.params) {
        field.fetchOptions.params = fillDependency(
          field.fetchOptions.params,
          field.value,
          field.fieldId,
        );
      }
    }
  }

  /**
   * @param{String|Object|Array} value
   * @param{String} type
   * @param {String} stringType
   */
  async function onChange(value, type, stringType = '') {
    //type is key
    if (type == 'email' && value?.toString()?.includes('*')) {
      value = '';
    }
    const updatedTab = cloneDeep(tab);
    let newTab = [];

    for (const tabElement of updatedTab) {
      let tab = {};

      if (tabElement.id !== activeTab) {
        tab = {
          ...tabElement,
        };
        newTab.push(tab);
        continue;
      }

      tab = {
        ...tabElement,
      };
      let newForms = [];
      for (let form of tab.json.forms) {
        let newFields = [];
        for (let i = 0; i < form.fields?.length; i++) {
          const field = form.fields[i];
          newFields.push(field);

          if (field.fieldType == 'compoundCheckbox') {
            form = onChangeCheckbox({ i, field, value, type, form, stringType });
          } else if (field.fieldType == 'familyCheckbox') {
            console.log(
              'childField1111 field.fieldType',
              field.fieldType,
              field,
            );

            for (
              let topFieldIndex = 0;
              topFieldIndex < field.fields?.length;
              topFieldIndex++
            ) {
              let topField = field.fields[topFieldIndex];
              console.log(
                'childField1111 field.fieldType topField',
                topFieldIndex,
                topField,
              );

              form = onChangeCheckbox({
                i,
                field: topField,
                value,
                type,
                form,
                stringType,
                topFieldIndex,
              });
            }
          } else {
            if (field.fieldId !== type) {
              continue;
            }

            let _value =
              stringType !== ''
                ? stringType.trim() + '-' + value.trim()
                : value;

            memoCache[field.fieldId] = _value;
            if (_value?.payloadFields) {
              for (const key in _value?.payloadFields) {
                memoCache[key] = _value?.payloadFields[key];
              }
            }

            if (!!field.fetchOptions?.params) {
              field.fetchOptions.params = fillDependency(
                field.fetchOptions.params,
                _value,
                field.fieldId,
              );
            }
            if (field.fieldId === 'altMobileNumber') {
              const validation =
                MiscUtils.createPhoneNumberValidation(stringType);
              field.validations = field?.validations || [];
              field.validations.push(validation);
            }
            const error = ValidationUtils.validateField(
              field,
              getValue(_value, field.fieldId),
              '',
              enquiry,
            );
            if (!error && field?.fetchAfterUpdate) {
              callApi(field, _value);
            }
            console.log('onChange fieldId', field?.fieldId, _value);

            form.fields[i] = {
              ...field,
              value: _value,
              error: error,
            };
          }
        }

        console.log('onchange form', form);
        newForms.push(form);
        console.log('onchange newFields', newFields, newForms);
      }

      newForms = resetDependencies(newForms, type);
      newForms = await handleDependentFieldsVisibility1(newForms, type);

      tab = {
        ...tab,
        json: {
          ...tab.json,
          forms: newForms,
        },
      };

      newTab.push(tab);
      console.log('tabElement.json.forms', tab);
    }
    setTab([...newTab]);
  }

  /**
   * Handles changes to checkbox fields and updates the form accordingly.
   *
   * @param {Object} params - The parameters for the function.
   * @param {Object} params.field - The field object being changed.
   * @param {String|Object|Array} params.value - The new value of the field.
   * @param {String} params.type - The identifier of the field being changed.
   * @param {Object} params.form - The form object containing the field.
   * @param {String} [params.stringType=""] - An optional prefix for the value.
   * @param {Number} [params.i] - The index of the field in the form.
   * @param {Number} [params.topFieldIndex] - The index of the top-level field, if applicable.
   * @returns {Object} The updated form object.
   */
  const onChangeCheckbox = ({
    field,
    value,
    type,
    form,
    stringType = '',
    i,
    topFieldIndex,
  }) => {
    field.childFields?.forEach((childFields, childIndex) => {
      childFields.fields?.forEach((childField, fieldIndex) => {
        if (childField.fieldId === type) {
          const newValue = stringType
            ? `${stringType.trim()}-${value.trim()}`
            : value;
          memoCache[childField.fieldId] = newValue;

          if (childField.fetchOptions) {
            if (childField.fetchOptions.params) {
              childField.fetchOptions.params = fillDependency(
                childField.fetchOptions.params,
                newValue,
                childField.fieldId,
              );
            }
            if (childField.fetchOptions.queryParams) {
              childField.fetchOptions.queryParams = fillDependency(
                childField.fetchOptions.queryParams,
                newValue,
                childField.fieldId,
              );
            }
          }

          const updatedChildField = {
            ...childField,
            value: newValue,
            error: ValidationUtils.validateField(
              childField,
              getValue(newValue, childField.fieldId),
            ),
          };

          if (ValidationUtils.checkValueExists(topFieldIndex)) {
            form.fields[i].fields[topFieldIndex].childFields[childIndex].fields[
              fieldIndex
            ] = updatedChildField;
          } else {
            form.fields[i].childFields[childIndex].fields[fieldIndex] =
              updatedChildField;
          }
        }
      });
    });

    return form;
  };

  const onChangeCompoundField = (value, type, subType) => {
    const updatedTab = cloneDeep(tab);

    for (const tabElement of updatedTab) {
      if (tabElement.id !== activeTab) continue;

      for (const form of tabElement?.json?.forms) {
        for (let i = 0; i < form.fields.length; i++) {
          const field = form.fields[i];
          if (field.fields?.length) {
            //familyCheckbox
            let totalMember = 0;
            for (let j = 0; j < field.fields.length; j++) {
              const topField = field.fields[j];
              if (topField.fieldId !== type) {
                if (form.fields[i].fields[j]?.isCompoundCheckboxSelected) {
                  totalMember += form.fields[i].fields[j]?.compoundCounter;
                }
                continue;
              }
              if (subType == 'counter') {
                form.fields[i].fields[j] = {
                  ...topField,
                  compoundCounter: value,
                };
              } else if (subType == 'checkbox') {
                form.fields[i].fields[j] = {
                  ...topField,
                  compoundCounter:
                    form.fields[i].fields[j]?.compoundCounter == 0
                      ? 1
                      : form.fields[i].fields[j]?.compoundCounter,
                  isCompoundCheckboxSelected: value,
                };
              }
              if (form.fields[i].fields[j]?.isCompoundCheckboxSelected) {
                totalMember += form.fields[i].fields[j]?.compoundCounter;
              }
            }

            field.attributes.disabled =
              totalMember > TOTAL_MEMBER[countryProductId] ? true : false;
          } else {
            if (field.fieldId !== type) continue;
            if (subType == 'counter') {
              form.fields[i] = {
                ...field,
                compoundCounter: value,
              };
            } else if (subType == 'checkbox') {
              form.fields[i] = {
                ...field,
                compoundCounter:
                  form.fields[i]?.compoundCounter == 0
                    ? 1
                    : form.fields[i]?.compoundCounter,
                isCompoundCheckboxSelected: value,
              };
            }
          }
        }
      }
    }
    setTab(updatedTab);
  };

  const callApi = (field, value) => {
    if (field && value && field?.fetchAfterUpdate?.type == 'docReader') {
      setApiLoading(true);
      callPostApi(field?.fetchAfterUpdate, value, refUrl, countryProductId)
        .then(response => {
          setApiLoading(false);
          if (response?.data?.pbDetails) {
            onUpdateFromPbDetails(
              value,
              {
                [field?.fieldId]: value,
                ...response?.data?.pbDetails,
              },
              field.fieldId,
            );
            console.log('validateField res2', response?.data?.pbDetails);
            console.log('validateField res2', memoCache);
            console.log('validateField res2', enquiryPayload, field.fieldId);
          } else if (!response?.data?.success) {
            onUpdateFromPbDetails(value, null, field.fieldId, {
              error: true,
              errorMessage: response?.data?.message,
            });
          }
        })
        .catch(err => {
          setApiLoading(false);
        });
    }
  };

  async function onUpdateFromPbDetails(
    fieldValue,
    pbDetails,
    fieldId,
    fieldError = null,
  ) {
    //when pbDetails is present then do not check for fieldId and fielIdValue
    const keys = pbDetails ? Object.keys(pbDetails) : [];

    const updatedTab = cloneDeep(tab);
    let newTab = [];
    let isDataNotFound = true;

    for (const tabElement of updatedTab) {
      let tab = {};

      if (tabElement.id !== activeTab) {
        tab = {
          ...tabElement,
        };
        newTab.push(tab);
        continue;
      }

      tab = {
        ...tabElement,
      };
      let newForms = [];
      for (let form of tab.json.forms) {
        let newFields = [];
        for (let i = 0; i < form.fields?.length; i++) {
          const field = form.fields[i];
          newFields.push(field);
          if (
            (keys?.length && !keys?.includes(field.fieldId)) ||
            (!pbDetails && fieldId && field.fieldId != fieldId)
          ) {
            continue;
          }
          isDataNotFound = false;
          if (!fieldError) {
            let _value = pbDetails?.[field.fieldId];
            memoCache[field.fieldId] = _value;
            if (_value?.payloadFields) {
              for (const key in _value?.payloadFields) {
                memoCache[key] = _value?.payloadFields[key];
              }
            }

            if (!!field.fetchOptions?.params) {
              field.fetchOptions.params = fillDependency(
                field.fetchOptions.params,
                _value,
                field.fieldId,
              );
            }
            const error = ValidationUtils.validateField(
              field,
              getValue(_value, field.fieldId),
            );
            form.fields[i] = {
              ...field,
              value: _value,
              error: error,
            };
          } else {
            form.fields[i] = {
              ...field,
              value: fieldValue,
              error: fieldError,
            };
          }
        }
        newForms.push(form);
      }

      tab = {
        ...tab,
        json: {
          ...tab.json,
          forms: newForms,
        },
      };
      newTab.push(tab);
    }
    if (!isDataNotFound) {
      setTab([...newTab]);
    }
  }

  /**
   * @desc handling the dependent fields visibility based on the constraint and value
   * @param {Array}dependentFields
   * @param {Object}forms
   */

  async function handleDependentFieldsVisibility1(formData, key) {
    let forms = [];
    let dependentFields = [];

    let formField = null;
    for (const form of formData) {
      formField = getFormField(form, key);
      if (formField?.dependentFields) {
        dependentFields.push(...formField?.dependentFields);
      }
    }
    for (const form of formData) {
      let fields = [];
      if (dependentFields) {
        for (const field of form?.fields) {
          if (dependentFields?.includes(field?.fieldId)) {
            if (field?.attributes?.requiredChangedFields) {
              //chassis number is valid, then makeId should not be mandatory
              for (const requiredChangedField of field?.attributes
                ?.requiredChangedFields) {
                if (key == requiredChangedField) {
                  let formDependentField = field?.dependencies?.find(
                    dependencyField => dependencyField.id == key,
                  );
                  if (
                    ValidationUtils.checkValueExists(formDependentField?.value)
                  ) {
                    field.attributes['required'] = false;
                  } else {
                    field.attributes['required'] = true;
                  }
                }
              }
            }

            let isConstraintValid = ValidationUtils.isConstraintValid(
              field,
              enquiry,
              ipData,
              memoCache,
            );
            console.log(
              'placeholder field?.fieldId isConstraintValid',
              isConstraintValid,
              field,
            );

            field.attributes['isFieldVisible'] = isConstraintValid;
          }
          fields.push(field);
        }
      } else {
        fields = form?.fields;
      }
      forms.push({
        ...form,
        fields: fields,
      });
    }
    return forms;
  }

  /**
   * @desc here we are handling special value like altNumber.
   * @param {String | Object} val
   * @return {*}
   */
  const getValue = (val, fieldId) => {
    if (fieldId == 'altMobileNumber') {
      let indexOfHyphen = typeof val === 'string' ? val?.indexOf('-') : -1;
      if (indexOfHyphen !== -1) {
        return val.substring(indexOfHyphen + 1).trim();
      }
    }
    return val; // If hyphen is not found, return the original string
  };

  /**
   * @desc checking all the field error if none find we are moving to the next tab,
   *  otherwise we are updating tab with the error
   * @param {Object}currentTab
   * @param {String}label
   */
  const transformObject = obj => {
    if (!obj || typeof obj !== 'object') return {};
    return Object.fromEntries(
      Object.entries(obj).map(([key, value]) => [
        key,
        value && typeof value === 'object' && 'id' in value ? value.id : value,
      ]),
    );
  };

  const cleanPayload = payload => {
    if (!payload?.json?.forms) return {};

    const allFields = payload.json.forms.flatMap(form => form.fields || []);

    const fieldValues = allFields.reduce((accumulator, field) => {
      if (field?.value && field?.value !== undefined && field?.fieldId) {
        accumulator[field.fieldId] = field.value;
      }
      return accumulator;
    }, {});

    return transformObject(fieldValues);
  };

  const moveToNextTab = async (currentTab, label) => {
    let _tab = checkIfTabContainError(currentTab);
    let isTabValid = !!_tab?.isError?.error;

    if (label === 'Next') {
      if (!isTabValid) {
        handleTabChange(currentTab?.next);
      }
    } else if (
      label === 'Update' ||
      label === 'Submit' ||
      currentTab?.json?.next?.type === 'SUBMIT'
    ) {
      if (!isTabValid) {
        await onSubmit(tab);
      }
    }
  };

  /**
   * @desc checking if the tab contain error or not and updating the tab
   * @param {Object}currentTab
   * @return {Object}-currentTab
   */
  const checkIfTabContainError = currentTab => {
    let hasError = false;
    if (!!currentTab) {
      let _tab = currentTab?.json.forms.forEach(form => {
        form.fields.forEach(field => {
          console.log(
            'checkIfTabContainError',
            field?.fieldId,
            field,
            field.attributes['isFieldVisible'],
          );
          if (field.attributes['isFieldVisible']) {
            if (field.fieldType == 'compoundCheckbox') {
              hasError = hasErrorinForm(field, hasError);
            } else if (field.fieldType == 'familyCheckbox') {
              for (
                let topFieldIndex = 0;
                topFieldIndex < field.fields?.length;
                topFieldIndex++
              ) {
                let topField = field.fields[topFieldIndex];

                hasError = hasErrorinForm(topField, hasError);
                console.log('checkIfTabContainError111', topField, hasError);
              }
            } else {
              field.error = ValidationUtils.validateField(
                field,
                getValue(field.value, field.fieldId),
              );
              handlePayloads(field);
              if (field.error?.error) hasError = true;
            }
          } else if (field.fieldType == 'familyCheckbox') {
            for (
              let topFieldIndex = 0;
              topFieldIndex < field?.fields?.length;
              topFieldIndex++
            ) {
              let topField = field?.fields[topFieldIndex];

              topField?.childFields?.forEach(childField => {
                childField?.fields?.forEach(innerChildField => {
                  if (enquiryPayload[innerChildField?.fieldId]) {
                    delete enquiryPayload[innerChildField?.fieldId];
                  }
                });
              });
            }
          } else if (field.fieldType == 'compoundCheckbox') {
            console.log(
              'checkIfTabContainError 1111',
              field?.fieldId,
              field,
              field.attributes['isFieldVisible'],
            );

            field?.childFields?.forEach(childField => {
              childField?.fields?.forEach(innerChildField => {
                if (enquiryPayload[innerChildField?.fieldId]) {
                  delete enquiryPayload[innerChildField?.fieldId];
                }
              });
            });
          }
        });
      });

      console.log('hasError', hasError);
      currentTab.isError = hasError
        ? { error: true, errorMsg: 'Fill the correct data' }
        : false;

      const updatedTab = [...tab];
      updatedTab[currentTab] = _tab;
      setTab(updatedTab);

      return currentTab;
    }
  };

  const hasErrorinForm = (field, isErrorExists) => {
    console.log('checkIfTabContainError hasErrorinForm', field?.fieldId, field);
    let hasError = isErrorExists;
    if (field.isCompoundCheckboxSelected) {
      for (let i = 0; i < field.compoundCounter; i++) {
        field.childFields[i]?.fields?.forEach(childField => {
          childField.error = ValidationUtils.validateField(
            childField,
            getValue(childField.value, childField.fieldId),
          );
          handlePayloads(childField);
          if (childField.error?.error) hasError = true;
        });
      }
      for (let i = field.compoundCounter; i < field?.childFields?.length; i++) {
        field.childFields[i]?.fields.forEach(childField => {
          if (enquiryPayload[childField?.fieldId]) {
            delete enquiryPayload[childField?.fieldId];
          }
        });
      }
    } else {
      for (let i = 0; i < field.compoundCounter; i++) {
        field.childFields[i]?.fields.forEach(childField => {
          if (enquiryPayload[childField?.fieldId]) {
            delete enquiryPayload[childField?.fieldId];
          }
        });
      }
    }
    return hasError;
  };

  const getUrlFromFetchOptions = field => {
    let { url, params = [] } = field?.fetchOptions || {};

    params.forEach(({ id, value }) => {
      const resolvedValue =
        value && typeof value === 'object' && !Array.isArray(value)
          ? value.id
          : value;
      url = url
        .replaceAll(`:${id}`, resolvedValue)
        .replaceAll(id, resolvedValue);
    });

    return url;
  };

  const handlePayloads = field => {
    const { fieldType, fieldId, value, fieldDataTypeId, attributes, options } =
      field;
    console.log('handlePayloads', fieldId, value);
    if (ValidationUtils.checkValueExists(value)) {
      if (!!attributes['ApplyFilter']) {
        let _filterSortMasterId = attributes['filterSortMasterId'];
        const existingFilterIndex = filterPayload?.findIndex(
          item => item.filterSortMasterId === _filterSortMasterId,
        );
        let url = null;
        if (field?.fetch && !options?.length) {
          url = getUrlFromFetchOptions(field);
        }

        if (existingFilterIndex !== -1) {
          filterPayload[existingFilterIndex].values = MiscUtils.getFilterValue(
            value,
            options,
            _filterSortMasterId,
          );
        } else {
          // Create a new filter object if it doesn't exist
          filterPayload.push({
            filterSortMasterId: attributes['filterSortMasterId'],
            values: MiscUtils.getFilterValue(
              value,
              options,
              _filterSortMasterId,
            ),
            url: url,
            fieldId: fieldId,
          });
        }
      }

      if (!!attributes['isFilters']) {
        enquiryPayload['filters'] = filterPayload;
        callFiltersApi = false;
      }

      if (fieldId === 'altMobileNumber') {
        whatsappPayload = getPayLoadForValidatingWhatsappNo(field);
      }

      let Ids = Array.isArray(value)
        ? value.map(item =>
          ValidationUtils.checkValueExists(item.id) ? item.id : item,
        )
        : ValidationUtils.checkValueExists(value?.id)
          ? value?.id
          : value;

      if (fieldId.includes('DD')) {
        enquiryPayload[fieldId] = { value: Ids, dataType: fieldDataTypeId };
        if (fieldId === 'creditCardDesignationDD' && value?.id === 72) {
          enquiryPayload['otherDesignationDD'] = {
            value: value?.name,
            dataType: 1,
          };
        }
      } else if (
        ValidationUtils.checkValueExists(value?.id) &&
        (fieldType === 'dropdown' ||
          fieldType === 'radio' ||
          fieldType == 'selection' ||
          fieldType == 'swap')
      ) {
        enquiryPayload[fieldId] = value?.id;
        if (value?.payloadFields) {
          enquiryPayload = {
            ...enquiryPayload,
            ...value?.payloadFields,
          };
        }
      } else if (fieldId === 'companyId') {
        enquiryPayload['companyId'] = value?.id;
        enquiryPayload['companyName'] = value?.name;
      } else if (fieldId == 'diseases') {
        let Ids = Array.isArray(value)
          ? value.map(item => item.diseaseId)
          : value?.id;
        enquiryPayload[fieldId] = Ids;
        value.map(item => {
          enquiryPayload[item.id] = 1;
        });
      } else if (
        fieldType === 'checkbox' ||
        fieldId == 'destinationCountries'
      ) {
        enquiryPayload[fieldId] = Ids;
      } else {
        console.log('handlePayloads 2', fieldId, value, attributes);

        enquiryPayload[fieldId] =
          attributes?.type === 'number' ? parseInt(value) : value;
      }
    } else {
      delete enquiryPayload[fieldId];
    }
  };

  /**
   *
   * @param {Array} _tab
   * @return {Promise<void>}
   */
  async function onSubmit(_tab) {
    let _updateMsg = '';

    let isTabErrorFree = _tab.reduce((acc, { isError }) => {
      return acc && (isError === false || isError === null);
    }, true);

    console.log('isTabErrorFree', isTabErrorFree, enquiryPayload);

    if (isTabErrorFree) {
      await handleSubmitApi(whatsappPayload, enquiryPayload, filterPayload);
    } else {
      _updateMsg = 'Fill all the required field.';
      setUpdateMsg(_updateMsg);
      setTimeout(() => setUpdateMsg(''), 3000);
    }
  }

  async function handleSubmitApi(
    whatsappPayload,
    enquiryPayload,
    filterPayload,
  ) {
    if (!whatsappPayload) {
      await updatingEnquiryQuoteApi(enquiryPayload, filterPayload);
    } else {
      let { isWhatsappAvailable } = { isWhatsappAvailable: true }; //await getWhatsappValidation(whatsappPayload);

      if (!!isWhatsappAvailable) {
        await updatingEnquiryQuoteApi(enquiryPayload, filterPayload);
      }
    }
  }

  const getPayLoadForValidatingWhatsappNo = ({ customData, value }) => {
    if (value.includes('*')) return;

    let { afterDash } = MiscUtils.getValueAfterBreaking(value);
    if (customData && value) {
      return {
        mobileNumber: afterDash,
        countryCode: customData
          .find(data => data.countryCode)
          ?.countryCode.toString(),
      };
    }
  };

  async function updatingEnquiryQuoteApi(enquiryPayload, filterPayload) {
    try {
      // if (!!filterPayload.length && callFiltersApi) {
      //   await submitFilter(filterPayload, enquiryPayload);
      // } // will work in cc pl

      const { modelYear, enquiryRepairType, comprehensiveDataSavedDD } = enquiry;
      let isUpdateEnquiry = true;
      let enquiryUpdate = {};

      const isTplAndCarAgeGreaterThan15 =
        modelYear &&
        CalculationUtils.calculateCarAge(modelYear) > 9 &&
        enquiryRepairType?.id == 1;
      if (isTplAndCarAgeGreaterThan15 && !comprehensiveDataSavedDD) {
        enquiryPayload = {
          ...enquiryPayload,
          comprehensiveDataSavedDD: { value: true, dataType: 4 },
        };
      }
      if (
        countryProductId == COUNTRY_PRODUCT_IDS.PRODUCT_ID_3 ||
        countryProductId == COUNTRY_PRODUCT_IDS.PRODUCT_ID_2 ||
        countryProductId == COUNTRY_PRODUCT_IDS.PRODUCT_ID_5
      ) {
        let finalPayload = FormPrefillUtils.generatePayload(
          enquiryPayload,
          enquiry,
        );
        enquiryUpdate = {
          ...finalPayload,
          enquiryId,
        };
      } else {
        enquiryUpdate = {
          ...enquiryPayload,
          enquiryId,
        };
      }
      if (abortV2Calls) {
        abortV2Calls();
      }
      if (
        countryProductId == COUNTRY_PRODUCT_IDS.PRODUCT_ID_3 ||
        (countryProductId == COUNTRY_PRODUCT_IDS.PRODUCT_ID_2 &&
          enquiry?.journeyType >= 10)
      ) {
        let memberTab =
          countryProductId == COUNTRY_PRODUCT_IDS.PRODUCT_ID_3
            ? 1
            : countryProductId == COUNTRY_PRODUCT_IDS.PRODUCT_ID_2
              ? 2
              : 1;
        //update gender based on active tab
        if (
          countryProductId == COUNTRY_PRODUCT_IDS.PRODUCT_ID_3 &&
          enquiry?.spouseGender &&
          enquiry?.gender &&
          enquiry?.healthSubCategory?.id != 2 &&
          enquiryPayload?.gender &&
          activeTab == 0 && !questionPopupJson
        ) {
          // not family without self
          enquiryUpdate.spouseGender = enquiryPayload?.gender == 1 ? 2 : 1;
        }

        let updatedHealthMembers = [];
        let isMemberExists = false;

        const cleanedObject = enquiry?.memberInfo
          ? MiscUtils.removeNullUndefinedWithReduce(enquiry?.memberInfo)
          : null;
        let memberEnquiryList = cleanedObject
          ? Object.values(cleanedObject)
          : [];

        //if any value exists, then other value should also be there
        let selfOrSpouseKeys = [
          'selfDateOfBirth',
          'selfGender',
          'spouseDateOfBirth',
          'spouseGender',
        ];

        if (
          countryProductId == COUNTRY_PRODUCT_IDS.PRODUCT_ID_3 ||
          enquiryUpdate?.travelCategory == 1
        ) {
          for (let key of selfOrSpouseKeys) {
            if (enquiryUpdate?.hasOwnProperty(key)) {
              // Determine whether it's for self or spouse
              const isSpouse = key.includes('spouse');
              const prefix = isSpouse ? 'spouse' : 'self';

              let dateOfBirthValue = enquiryPayload?.[`${prefix}DateOfBirth`];
              let genderValue = enquiryPayload?.[`${prefix}Gender`];

              if (!(dateOfBirthValue && genderValue)) {
                setUpdateMsg('Please fill complete details');
                setTimeout(() => setUpdateMsg(''), 3000);
                isUpdateEnquiry = false;
                break;
              }
            }
          }
        }
        if (!isUpdateEnquiry) {
          return;
        }

        for (let key in enquiry?.memberInfo) {
          if (enquiryPayload.hasOwnProperty(key)) {
            if (
              !isMemberExists &&
              memoCache?.hasOwnProperty(key) &&
              memoCache[key]
            ) {
              isMemberExists = true;
            }
            let dobOrGender = key;
            if (key.includes('DateOfBirth')) {
              dobOrGender = 'dateOfBirth';
            } else if (key.includes('Gender')) {
              dobOrGender = 'gender';
            }
            if (enquiry?.memberInfo[key]) {
              let memData = {
                enquiryId: enquiry?.memberInfo[key],
                [dobOrGender]: enquiryPayload[key],
              };
              if (enquiryPayload.isFemalePregnant == 1 && dobOrGender == "gender") {
                if (enquiryPayload[key] == 2) {
                  memData.isPregnant = enquiryPayload.isFemalePregnant;
                } else if (enquiryPayload[key] == 1){
                  memData.isPregnant = 0;
                }
              }
              updatedHealthMembers.push(memData);
            } else {
              updatedHealthMembers.push({
                [key]: enquiryPayload[key],
              });
            }
            if (enquiryUpdate[key]) {
              delete enquiryUpdate[key];
            }
          }
        }
        if (
          updatedHealthMembers?.length &&
          enquiry?.spouseGender &&
          enquiry?.gender &&
          enquiry?.healthSubCategory?.id != 2
        ) {
          let parentHealthMember = updatedHealthMembers?.find(
            healthMembers =>
              !!healthMembers?.gender && healthMembers?.enquiryId == enquiryId,
          );
          let healthMember = updatedHealthMembers?.find(
            healthMembers =>
              !!healthMembers?.gender && healthMembers?.enquiryId != enquiryId,
          );

          if (ValidationUtils.checkValueExists(parentHealthMember?.gender)) {
            enquiryUpdate.gender = parentHealthMember?.gender;
          }
        }
        let enquiryListAfterUpdation = updatedHealthMembers.map(function (
          item,
        ) {
          return item['enquiryId'];
        });

        console.log(
          'updatedHealthMembers enquiryListAfterUpdation',
          isMemberExists,
          updatedHealthMembers,
          enquiryListAfterUpdation,
          memberEnquiryList,
        );
        let enquiryIdsToDelete = [];
        if (
          (isMemberExists ? true : enquiryListAfterUpdation?.length) &&
          memberEnquiryList?.length
        ) {
          enquiryIdsToDelete = MiscUtils.subtractArrayFromAnother(
            memberEnquiryList,
            enquiryListAfterUpdation,
          );
          console.log(
            'updatedHealthMembers enquiryListAfterUpdation',
            enquiryIdsToDelete,
            memberEnquiryList,
            enquiryListAfterUpdation,
          );
          if (activeTab == memberTab && enquiryIdsToDelete?.length) {
            enquiryUpdate.enquiryIdsToDelete = enquiryIdsToDelete;
          }
        }

        let multiMembers =
          MiscUtils.generateDataFromArray(updatedHealthMembers);
        console.log(
          'updatedHealthMembers healthMembers',
          multiMembers,

          updatedHealthMembers,
        );

        if (activeTab == memberTab && multiMembers?.length) {
          enquiryUpdate.updatedHealthMembers = multiMembers;
        }
        if (
          activeTab == memberTab &&
          (!multiMembers || multiMembers?.length == 0)
        ) {
          setUpdateMsg('There should be atleast one member');
          setTimeout(() => setUpdateMsg(''), 3000);
          isUpdateEnquiry = false;
        }
      }

      if (countryProductId == COUNTRY_PRODUCT_IDS.PRODUCT_ID_3 && ValidationUtils.checkValueExists(enquiryUpdate?.isFemalePregnant)) {
        console.log('enquiryUpdate1111', enquiryUpdate);
        if (enquiryUpdate?.updatedHealthMembers?.length) {
          let updatedHealthMembers = enquiryUpdate?.updatedHealthMembers;

          updatedHealthMembers = updatedHealthMembers.map(healthMember => {

            if (enquiry?.selfGender?.id == 2 && healthMember?.enquiryId == enquiry?.memberInfo?.selfIsPregnant) {
              healthMember.isPregnant = enquiryUpdate?.isFemalePregnant;
            } else if (enquiry?.spouseGender?.id == 2 && healthMember?.enquiryId == enquiry?.memberInfo?.spouseIsPregnant) {
              healthMember.isPregnant = enquiryUpdate?.isFemalePregnant;
            }

            return healthMember;
          });
          enquiryUpdate.updatedHealthMembers = updatedHealthMembers;
        } else {
          let updatedHealthMembers = [];
          if (enquiry?.selfGender?.id == 2) {
            updatedHealthMembers.push({
              enquiryId: enquiry?.memberInfo?.selfIsPregnant,
              isPregnant: enquiryUpdate?.isFemalePregnant,
            });
          } else if (enquiry?.spouseGender?.id == 2) {
            updatedHealthMembers.push({
              enquiryId: enquiry?.memberInfo?.spouseIsPregnant,
              isPregnant: enquiryUpdate?.isFemalePregnant,
            });
          }
          if (updatedHealthMembers?.length) {
            enquiryUpdate.updatedHealthMembers = updatedHealthMembers;
          }
          delete enquiryUpdate.isFemalePregnant;
        }
      }

      if (countryProductId == COUNTRY_PRODUCT_IDS.PRODUCT_ID_1) {
        if (enquiry?.mulkiyaExpiryDate && !enquiryUpdate?.mulkiyaExpiryDate) {
          enquiryUpdate.mulkiyaExpiryDate = enquiry?.mulkiyaExpiryDate;
        }
        if (enquiry?.tcfNumber && !enquiryUpdate?.tcfNumber) {
          enquiryUpdate.tcfNumber = enquiry?.tcfNumber;
        }
      }

      if (isUpdateEnquiry) {
        updateForm(enquiryUpdate, enquiryPayload);
      }
    } catch (e) {
      console.log('updatingEnquiryQuoteApi error', e);

      setApiLoading(false);
      setUpdateMsg(e.response?.data?.message);
      setTimeout(() => setUpdateMsg(''), 3000);
    }
  }

  async function updateForm(enquiryUpdate, enquiryPayload) {
    const requiredKeys = ['enquiryId'];
    // Check if the object has only the required keys
    const hasOnlyRequiredKeys =
      Object.keys(enquiryUpdate)?.length === requiredKeys.length &&
      Object.keys(enquiryUpdate)?.every(key => requiredKeys.includes(key));
    console.log('hasOnlyRequiredKeys', hasOnlyRequiredKeys);
    if (hasOnlyRequiredKeys) {
      console.log('The object contains only the specified key(s).');
      onClosePopup();
      return;
    }
    setApiLoading(true);
    if (countryProductId === COUNTRY_PRODUCT_IDS.PRODUCT_ID_5 && enquiry?.userSelections?.[0]?.planId == 2360) {
      if (enquiry?.magnumSuccessDD == 1) {
        enquiryUpdate = {
          ...enquiryUpdate,
          "magnumSuccessDD": {
            value: 0 || false,
            dataType: '4'
          }
        }
      }

      let planId = enquiry.userSelections?.[0]?.planId;
      const isPlanMedicalApplicationUrlExists = enquiry[`${planId}medicalApplicationUrls`]?.[0]?.url;
      if (isPlanMedicalApplicationUrlExists) {
        let params = {
          enquiryId: enquiryId,
          docUrls: [isPlanMedicalApplicationUrlExists],
        };
        deleteMAF(params, countryProductId, refUrl)
          .then(() => {
            console.log('File removed successfully');
          })
          .catch((error) => {
            console.error('Error removing file:', error);
          });
      }

    }

    try {
      StorageUtils.removeDataFromStorage(StorageKeys.SESSION_ID);
      StorageUtils.removeDataFromStorage(StorageKeys.RETRY);
      let res = await updateEnquiry({ ...enquiryUpdate }, refUrl, countryProductId);
      console.log('updateEditUserInfo', res);
      setApiLoading(false);

      if (res?.success) {
        if (
          countryProductId == COUNTRY_PRODUCT_IDS.PRODUCT_ID_1 &&
          enquiryPayload?.chassisNumber &&
          enquiry?.chassisNumber !== enquiryPayload?.chassisNumber
        ) {
          setApiLoading(true);
          await callChassisApi();
        }
        setApiLoading(false);

        // Reset refs
        memoCacheRef.current = {};
        enquiryPayloadRef.current = {};
        isTabVisitedRef.current = [0];
        whatsappPayloadRef.current = null;
        filterPayloadRef.current = [];
        callFiltersApiRef.current = true;

        if (initEnquiriesAndQuotes) {
          //update quotes if required
          initEnquiriesAndQuotes({
            enquiryId: props.enquiryId,
            countryProductId: props.countryProductId,
          });

         
          setQuestionPopupStatus();
        } else {
          let newEnq = await callEnquiryApi(enquiryPayload);
          console.log("newEnq", newEnq);
          if (newEnq) {
            setQuestionPopupStatus();
          }
        }
       
      }
    } catch (e) {
      setApiLoading(false);
      setUpdateMsg(e.response?.data?.message);
      setTimeout(() => setUpdateMsg(''), 3000);
    }
  }

  async function callEnquiryApi() {
    try {
      const response = await getEnquiries(
        { enquiryIds: [enquiry.enquiryId] },
        refUrl,
        countryProductId,
      );
      if (response?.data) {
        dispatch(setEnquiries(cloneDeep(response?.data)));
      }
      return response?.data;
    } catch (e) {
      console.log("error in callEnquiryQuoteApi", e);
    }
  }

  async function callChassisApi() {
    try {
      await getUserVehicleDetails({ enquiryId: enquiryId }, refUrl);
    } catch (error) {
      console.error('Error fetching vehicle details:', error);
    }
  }

  async function getWhatsappValidation(body) {
    try {
      let res = await isWhatsappValid(body);
      return res.data;
    } catch (e) {
      console.log('fetching went wrong for whatsapp validation', e);
    }
  }

  const TabDatum = {
    tabData: tab,
    countryProductId,
    enquiry,
    ipData,
    handleTabChange,
    moveToNextTab,
    onChange,
    loading,
    activeTab,
    updateMsg,
    isTabVisited,
    memoCache,
    onChangeCompoundField,
    isEditDetail,
    onClosePopup,
    apiLoading,
    refUrl,
  };

  return (
    <DetailTabContextWithoutRef.Provider value={TabDatum}>
      {enquiry ? children : null}
    </DetailTabContextWithoutRef.Provider>
  );
};

export default TabsHOC;
