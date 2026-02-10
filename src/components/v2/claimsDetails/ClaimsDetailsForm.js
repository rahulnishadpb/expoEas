import { FlatList, Linking, Platform, Text, View } from 'react-native';
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  getRaiseQuery,
  raiseOrUpdateQuery,
  uploadDocuments,
} from './api/claimsDetailsApiCall';

import Accordion from '../../../common/v2/accordion/Accordion';
import Configs from '../../../api/Configs';
import ImageCropPicker from 'react-native-image-crop-picker';
import Loader from '../../../common/v2/loader/Loader';
import { claimDetailsJson } from './json/claimDetailsFormJson';
import createStyles from './style';
import { getsignedurl } from '../quotesV2/api/quoteApiCall';
import { useNavigation } from '@react-navigation/native';
import validate from '../../../utilities/Utils2';
import AppUtils from '../../../utilities/AppUtils';
import RouteKeys, { TabKeys } from '../../../utilities/keys/RouteKeys';
import Strings from '../../../utilities/Strings';
import getColors from '../../../utilities/Color';
import {
  FORM_CONSTANTS,
  ALLOWED_MIME_TYPES,
  IMAGE_PICKER_OPTIONS,
  FILE_DEFAULTS,
  SECTION_KEYS,
  FIELD_KEYS,
  FLAG_VALUES,
  ERROR_CODES,
  BYTES_TO_MB_DIVISOR,
} from './constants';
import {
  FormFieldRenderer,
  FormHeader,
  ListFooter,
  AccordionFieldsList,
  NotificationView,
} from './components';
import StickyFooterContainer from '../profilev2/components/StickyFooterContainer';
import PolicyCard from '../shared/components/PolicyCard';

const REFERER_URL = Configs.MYACCOUNT_URL;

const ClaimsDetailsForm = React.memo(({ item }) => {
  const {
    pbMatrixLeadId,
    countryProductId,
    pbProductId,
    ticketDetails = [],
  } = item;
  const [{ ticketDetailsId = null, refObjectId = null, ticketId = null } = {}] =
    ticketDetails || [];

  const navigator = useNavigation();
  const style = useMemo(() => createStyles(), []);
  const Colors = getColors();
  const { userForm } = claimDetailsJson?.jsonData;
  const sections = userForm?.sections;

  const [loading, setLoading] = useState(false);
  const [fetchingExistingValue, setFetchingExistingValue] = useState(false);
  const [isError, setIsError] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [errorFields, setErrorFields] = useState({});
  const [state, setState] = useState({});
  const [prefilled, setPrefilled] = useState({});
  const [accordionsStatus, setAccordionsStatus] = useState({});

  const evaluateExpression = useCallback((equation, state) => {
    try {
      const expression = equation.replace(
        /\b([a-zA-Z_][a-zA-Z0-9_]*)\b/g,
        match => {
          if (!state.hasOwnProperty(match)) return undefined;
          const value = state[match];

          if (value === null || value === undefined) return 'null';
          if (typeof value === 'boolean' || typeof value === 'number')
            return value;
          if (typeof value === 'string') return `"${value}"`;
          if (typeof value === 'object')
            return value.id ?? JSON.stringify(value);
          return value;
        },
      );
      return new Function(`return ${expression};`)();
    } catch (error) {
      console.error('Error evaluating equation:', error);
      return false;
    }
  }, []);

  const isConstraintsFullfilled = useCallback(
    (field, state) => {
      if (!field.constraints?.equations) return true;

      const { equations, masterEquation } = field.constraints;
      const results = {};

      for (const eq of equations) {
        results[eq.id] = evaluateExpression(eq.equation, state);
      }

      return masterEquation
        ? evaluateExpression(masterEquation, results)
        : true;
    },
    [evaluateExpression],
  );

  // Track constraint-relevant state keys for efficient dependency tracking
  const constraintStateRef = useRef({});

  // Get all field IDs that are used in constraints
  const constraintFieldIds = useMemo(() => {
    const fieldIds = new Set();
    if (!sections?.length) return fieldIds;

    for (const section of sections) {
      for (const form of section.forms || []) {
        for (const row of form?.rows || []) {
          for (const field of row?.fields || []) {
            if (field.constraints?.equations) {
              for (const eq of field.constraints.equations) {
                const matches = eq.equation.match(/\b([a-zA-Z_][a-zA-Z0-9_]*)\b/g) || [];
                matches.forEach(m => fieldIds.add(m));
              }
            }
          }
        }
      }
    }
    return fieldIds;
  }, [sections]);

  // Create a stable key for constraint-relevant state changes
  const constraintStateKey = useMemo(() => {
    const relevantState = {};
    for (const fieldId of constraintFieldIds) {
      relevantState[fieldId] = state[fieldId];
    }
    constraintStateRef.current = relevantState;
    return Object.entries(relevantState)
      .map(([k, v]) => `${k}:${typeof v === 'object' ? (v?.id ?? '') : v}`)
      .join('|');
  }, [constraintFieldIds, state]);

  const claimReferenceNo = prefilled[FIELD_KEYS.CLAIM_REFERENCE_NO];

  const [flattenedFields, flattenedSections] = useMemo(() => {
    const fields = [];
    const processedSections = [];

    if (!sections?.length) return [[], []];

    for (const section of sections) {
      if (section.key === SECTION_KEYS.SECTION_3 && section.sectionType === 'form') {
        if (!ticketDetailsId || !claimReferenceNo) {
          continue;
        }
      }

      const sectionForms = [];
      let sectionHasFields = false;

      for (const form of section.forms) {
        const formFields = [];

        for (const row of form?.rows || []) {
          for (const field of row?.fields || []) {
            if (isConstraintsFullfilled(field, constraintStateRef.current)) {
              fields.push(field);
              formFields.push(field);
              sectionHasFields = true;
            }
          }
        }

        sectionForms.push({
          ...form,
          flattenedFields: formFields,
        });
      }

      if (sectionHasFields) {
        processedSections.push({
          key: section.key,
          label: section.label,
          name: section.name,
          sectionType: section.sectionType,
          flattenedForms: sectionForms,
        });
      }
    }

    return [fields, processedSections];
  }, [
    sections,
    ticketDetailsId,
    claimReferenceNo,
    constraintStateKey,
    isConstraintsFullfilled,
  ]);
  const checkValue = useCallback((key, value) => {
    if (key === FIELD_KEYS.VEHICLE_REPAIR_FLAG && typeof value === 'string' && value) {
      return value.toLocaleLowerCase() === 'yes' ? FLAG_VALUES.YES : FLAG_VALUES.NO;
    } else {
      return value;
    }
  }, []);
  useEffect(() => {
    if (!refObjectId || !ticketDetailsId) return;

    const fetchData = async () => {
      setLoading(true);
      setIsError(false);
      setFetchingExistingValue(true);

      try {
        const { queries = [] } = await getRaiseQuery(
          ticketDetailsId,
          refObjectId,
          REFERER_URL,
        );

        const prefilledValue = {};
        const qna = queries[0]?.qNa || [];

        for (const q of qna) {
          prefilledValue[q.Question] = Array.isArray(q.Answer)
            ? q.Answer.map(a => ({
              filename: a.name,
              name: a.name,
              filetype: a.name?.split('.')[1],
              type: a.name?.split('.')[1],
              docId: a.id,
              ...a,
            }))
            : checkValue(q.Question, q.Answer);
        }

        setState(prev => ({
          ...prev,
          ...prefilledValue,
          claimReferenceFlag: prefilledValue.claimReferenceFlag ?? FLAG_VALUES.DEFAULT,
        }));
        setPrefilled(prev => ({
          ...prev,
          ...prefilledValue,
          claimReferenceFlag: prefilledValue.claimReferenceFlag ?? FLAG_VALUES.DEFAULT,
        }));
      } catch (error) {
        setIsError(true);
        setErrorMessage(error?.message);
      } finally {
        setFetchingExistingValue(false);
        setLoading(false);
      }
    };

    fetchData();
  }, [refObjectId, ticketDetailsId]);

  useEffect(() => {
    const newAccordionsStatus = {};

    for (const section of flattenedSections) {
      if (section.sectionType !== 'accordion') continue;

      let isOpen = true;

      for (const form of section.flattenedForms) {
        for (const field of form.flattenedFields) {
          if (!isOpen) break;
          isOpen = !!state[field.fieldId];
        }
        if (!isOpen) break;
      }

      newAccordionsStatus[section.key] = isOpen;
    }

    setAccordionsStatus(prev => ({ ...prev, ...newAccordionsStatus }));
  }, [flattenedSections, state]);

  const getSignedUrlHandler = useCallback(
    async docId => {
      setLoading(true);
      setIsError(false);

      try {
        const res = await getsignedurl(
          {
            pbMatrixLeadId,
            url: docId,
          },
          REFERER_URL,
        );

        Linking.openURL(res.ttlDocUrl);
      } catch (error) {
        setIsError(true);
        setErrorMessage(error?.message);
      } finally {
        setLoading(false);
      }
    },
    [pbMatrixLeadId],
  );

  const uploadDocumentsHandler = useCallback(
    async field => {
      setLoading(true);
      setIsError(false);
      setErrorFields(prev => ({ ...prev, [field?.fieldId]: '' }));

      try {
        const images = await ImageCropPicker.openPicker(IMAGE_PICKER_OPTIONS);

        if (!images?.length) return;

        const currentCount = state[field?.fieldId]?.length || 0;
        const maxAllowed = field?.attributes?.docLimit;

        if (currentCount + images.length > maxAllowed) {
          throw new Error(Strings.MAXIMUM_FILES_ALLOWED.replace('{count}', maxAllowed));
        }

        const validImages = [];

        for (const image of images) {
          const fileSizeMB = image.size / BYTES_TO_MB_DIVISOR;
          const uri =
            Platform.OS === 'ios'
              ? image.path.replace('file://', '')
              : image.path;

              console.log('image111', image);
          if (!ALLOWED_MIME_TYPES.includes(image.mime)) {
            throw new Error(Strings.ONLY_IMAGE_FILES_ARE_ALLOWED);
          }

          if (fileSizeMB > FORM_CONSTANTS.MAX_FILE_SIZE_MB) {
            throw new Error(Strings.FILE_SIZE_SHOULD_BE_LESS_THAN_5MB);
          }

          validImages.push({
            uri,
            name:
              (image.filename || FILE_DEFAULTS.DEFAULT_NAME)
                .toLowerCase()
                .replace(/\.[^/.]+$/, '') + FILE_DEFAULTS.DEFAULT_EXTENSION,
            type: image.mime || FILE_DEFAULTS.DEFAULT_TYPE,
            size: image.size,
            path: image.path,
          });
        }

        const uploadPromises = validImages.map(image => {
          const formData = new FormData();
          formData.append('file', {
            uri: image.uri || image.path,
            type: image.type || FILE_DEFAULTS.DEFAULT_TYPE,
            name: image.name || FILE_DEFAULTS.DEFAULT_IMAGE_NAME,
          });
          formData.append('pbMatrixLeadId', String(pbMatrixLeadId || ''));
          formData.append('countryProductId', String(countryProductId || ''));
          formData.append(
            'documentId',
            String(field?.attributes?.documentId || FORM_CONSTANTS.DEFAULT_DOCUMENT_ID),
          );
          return uploadDocuments(formData, REFERER_URL);
        });

        const responses = await Promise.all(uploadPromises);

        setState(prev => ({
          ...prev,
          [field.fieldId]: [
            ...(prev[field.fieldId] || []),
            ...validImages.map((img, i) => ({
              filename: img.name,
              name: img.name,
              filetype: img.type,
              type: img.type,
              ...responses[i],
            })),
          ],
        }));
      } catch (error) {
        if (
          ![ERROR_CODES.USER_CANCELLED, ERROR_CODES.USER_CANCELLED_CODE].includes(
            error?.message || error.code,
          )
        ) {
          setIsError(true);
          setErrorMessage(error?.message);
          setErrorFields(prev => ({ ...prev, [field.fieldId]: error?.message }));
        }
      } finally {
        setLoading(false);
      }
    },
    [state, pbMatrixLeadId, countryProductId],
  );

  const validateFields = useCallback((fields, formData) => {
    const errors = {};

    for (const field of fields) {
      if (field.fieldType === 'compound') {
        for (const subField of field.fields) {
          validateField(subField, formData, errors);
        }
      } else {
        validateField(field, formData, errors);
      }
    }

    return errors;
  }, []);

  const validateField = useCallback((field, formData, errors) => {
    let value = formData[field.fieldId];

    if (value === 0) return;
    if (value === null) value = '';
    if (typeof value === 'string' && value.includes('*')) return;

    if (field.validations) {
      errors[field.fieldId] = validate(value, field.validations);
    }
  }, []);

  const transformPayload = useCallback(
    (inputData, leadId, productId, updateTicketProps = {}) => ({
      qnA: Object.entries(inputData).map(([key, value]) => ({
        Question: key,
        Answer: Array.isArray(value)
          ? value.map(({ docId, name }) => ({ id: docId, name }))
          : value,
      })),
      issueId: FORM_CONSTANTS.DEFAULT_ISSUE_ID,
      leadId,
      productId,
      ...updateTicketProps,
    }),
    [],
  );

  const handleChangeText = useCallback(
    (field, value) => {
      setErrorFields(prev => ({ ...prev, [field.fieldId]: null }));

      const error = {};
      validateField(field, { [field.fieldId]: value }, error);

      setState(prev => ({
        ...prev,
        [field.fieldId]: value,
      }));
    },
    [validateField],
  );

  const removeDocumentHandler = useCallback((field, docId) => {
    setErrorFields(prev => ({ ...prev, [field.fieldId]: null }));

    setState(prev => ({
      ...prev,
      [field.fieldId]: (prev[field.fieldId] || []).filter(
        item => item.docId !== docId,
      ),
    }));
  }, []);

  const handleAlert = useCallback(
    ticketDetailsId => {
      AppUtils.showAlert(
        {
          title: Strings.YOUR_QUERY_HAS_BEEN_RECEIVED,
          message: `${Strings.QUERY_ID}: ${ticketDetailsId}`,
          okMessage: Strings.VIEW_QUERY,
          negativeMessage: Strings.CLOSE,
          cancelable: true,
        },
        status => {
          
          if (status) {
            navigator.navigate(RouteKeys.PB_TABS, {
              screen: TabKeys.QUERIES,
            });
          } else {
            navigator.goBack()
          }
        },
      );
    },
    [ticketDetailsId, navigator],
  );

  const handleSubmit = useCallback(async () => {
    setIsError(false);
    setErrorMessage('');
    setLoading(true);

    try {
      const dynamicPayload = {};

      for (const field of flattenedFields) {
        if (field.fieldType === 'compound') {
          for (const subField of field.fields) {
            if (isConstraintsFullfilled(subField, state)) {
              dynamicPayload[subField.fieldId] =
                state[subField.fieldId] ?? null;
            }
          }
        } else if (isConstraintsFullfilled(field, state)) {
          dynamicPayload[field.fieldId] = state[field.fieldId] ?? null;
        }
      }

      const transformedPayload = {};

      for (const [key, value] of Object.entries(dynamicPayload)) {
        transformedPayload[key] =
          value && typeof value === 'object' && 'id' in value
            ? value.id
            : value;
      }

      const validationErrors = validateFields(
        flattenedFields,
        transformedPayload,
      );
      setErrorFields(validationErrors);

      if (Object.values(validationErrors).some(Boolean)) {
        throw new Error(Strings.PLEASE_FIX_VALIDATION_ERRORS);
      }
      const isUpdated = ticketDetailsId && claimReferenceNo;
      const response = await raiseOrUpdateQuery(
        transformPayload(
          transformedPayload,
          pbMatrixLeadId,
          pbProductId,
          isUpdated ? { refObjectId, ticketDetailsId, ticketId } : null,
        ),
        REFERER_URL,
        isUpdated,
      );
      handleAlert(response.TicketDetailsID || ticketDetailsId);
    } catch (error) {
      setIsError(true);
      setErrorMessage(error?.message || Strings.SOMETHING_WENT_WRONG);
    } finally {
      setLoading(false);
    }
  }, [
    flattenedFields,
    state,
    pbMatrixLeadId,
    pbProductId,
    isConstraintsFullfilled,
    validateFields,
    transformPayload,
    handleAlert,
  ]);

  const isButtonDisabled = useMemo(() => {
    // Check if state matches prefilled (no changes made)
    const hasChanges = flattenedFields.some(field => {
      if (field.fieldType === 'compound') {
        return field.fields.some(subField =>
          state[subField.fieldId] !== prefilled[subField.fieldId]
        );
      }
      return state[field.fieldId] !== prefilled[field.fieldId];
    });

    if (!hasChanges && Object.keys(prefilled).length > 0) return true;

    // Validate all fields
    for (const field of flattenedFields) {
      if (field.fieldType === 'compound') {
        for (const subField of field.fields) {
          const value = state[subField.fieldId];
          const validatedValue = value === null ? '' : value;

          if (typeof value === 'string' && value.includes('*')) continue;

          if (
            subField.validations &&
            validate(validatedValue, subField.validations)
          ) {
            return true;
          }
        }
      } else {
        const value = state[field.fieldId];
        const validatedValue = value === null ? '' : value;

        if (typeof value === 'string' && value.includes('*')) continue;

        if (field.validations && validate(validatedValue, field.validations)) {
          return true;
        }
      }
    }

    return false;
  }, [flattenedFields, state, prefilled]);

  const vehicleRepairFlag = state[FIELD_KEYS.VEHICLE_REPAIR_FLAG];

  const isButtonVisible = useMemo(() => {
    return vehicleRepairFlag === undefined ? true : (vehicleRepairFlag?.id ?? vehicleRepairFlag) === FLAG_VALUES.YES;
  }, [vehicleRepairFlag]);

  const renderFormField = useCallback(
    ({ field }) => (
      <FormFieldRenderer
        key={field.fieldId}
        field={field}
        state={state}
        isError={isError}
        errorFields={errorFields}
        ticketDetailsId={ticketDetailsId}
        prefilled={prefilled}
        loading={loading}
        style={style}
        onChangeText={handleChangeText}
        onUpload={uploadDocumentsHandler}
        onRemove={removeDocumentHandler}
        onView={getSignedUrlHandler}
      />
    ),
    [
      state,
      isError,
      errorFields,
      ticketDetailsId,
      prefilled,
      loading,
      style,
      handleChangeText,
      uploadDocumentsHandler,
      removeDocumentHandler,
      getSignedUrlHandler,
    ],
  );

  // Prepare flat list data from sections - flatten everything for optimal performance
  const listData = useMemo(() => {
    const data = [];

    for (const section of flattenedSections) {
      if (section.sectionType === 'accordion') {
        section.flattenedForms
          .filter(form => form.flattenedFields.length)
          .forEach((form, i) => {
            // Add accordion as single item (content rendered inside)
            data.push({
              id: `accordion-${section.key}-${i}`,
              type: 'accordion',
              section,
              form,
            });
          });
      } else if (ticketDetailsId && claimReferenceNo) {
        // Add section header
        data.push({
          id: `section-header-${section.key}`,
          type: 'section-header',
          section,
        });

        // Flatten all forms and fields
        section.flattenedForms
          .filter(form => form.flattenedFields.length)
          .forEach((form, formIndex) => {
            // Add form header if exists
            if (form.label) {
              data.push({
                id: `form-header-${section.key}-${formIndex}`,
                type: 'form-header',
                label: form.label,
              });
            }

            // Add each field as separate item
            form.flattenedFields.forEach(field => {
              data.push({
                id: `field-${section.key}-${field.fieldId}`,
                type: 'field',
                field,
              });
            });
          });
      }
    }

    return data;
  }, [flattenedSections, ticketDetailsId, claimReferenceNo]);

  const renderListItem = useCallback(({ item }) => {
    switch (item.type) {
      case 'accordion':
        return (
          <View style={style.accordionWrapper}>
            <Accordion
              active={!(ticketDetailsId && claimReferenceNo)}
              sections={[
                {
                  ...item.section,
                  title: item.section.label,
                  content: (
                    <AccordionFieldsList
                      fields={item.form.flattenedFields}
                      renderFormField={renderFormField}
                      listKey={`accordion-fields-${item.id}`}
                    />
                  ),
                },
              ]}
            />
          </View>
        );

      case 'section-header':
        return (
          <View style={style.sectionHeaderContainer}>
            <Text style={style.sectionHeaderText}>{item.section.label}</Text>
          </View>
        );

      case 'form-header':
        return <View style={style.sectionHeaderContainer}>
          <Text style={style.sectionHeaderText}>{item.label}</Text>
        </View>

      case 'field':
        return (
          <View style={style.fieldContainer}>
            {renderFormField({ field: item.field })}
          </View>
        );

      default:
        return null;
    }
  }, [ticketDetailsId, claimReferenceNo, style, renderFormField]);

  const keyExtractor = useCallback((item) => item.id, []);

  // Show loader for any API call in progress
  const isLoading = loading || fetchingExistingValue;

  console.log('isButtonDisabled', isButtonDisabled, isButtonVisible);

  return (
    <View style={style.formContainer}>
      {isLoading && (
        <Loader
          isLoader={true}
          color={Colors?.IC_BLUE || Colors?.BLUE1}
          overlay={true}
        />
      )}
      <FlatList
        data={listData}
        ListHeaderComponent={() => <View style={style.policyCardContainer}>
        <PolicyCard item={item} disabled={false} />
          </View>}
        renderItem={renderListItem}
        keyExtractor={keyExtractor}
        contentContainerStyle={style.listContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      />
      {/* Sticky Footer with Message Banner and Save Button */}
      {isButtonVisible ?
        <StickyFooterContainer
          buttonText={userForm.nextButton.label}
          loading={loading}
          onSavePress={handleSubmit}
          styles={style}
          isButtonDisabled={isButtonDisabled}
          message={errorMessage}
        /> :
        <NotificationView style={style} />
      }
    </View>
  );
});

export default ClaimsDetailsForm;
