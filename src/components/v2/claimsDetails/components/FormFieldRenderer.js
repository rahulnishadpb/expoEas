import React, {useMemo, useCallback} from 'react';
import {View} from 'react-native';
import CustomCheckbox from '../../../../common/v2/fields/customCheckbox/CustomCheckbox';
import CustomDateInput from '../../../../common/v2/fields/customDateInput/CustomDateInput';
import CustomTextInput from '../../../../common/v2/fields/customTextInput/CustomTextInput';
import CustomUpload from '../../../../common/v2/fields/customUpload/CustomUpload';
import RadioButtonGroup from '../../../../common/v2/fields/customRadioButton/RadioButtonGroup';

const FormFieldRenderer = React.memo(({
  field,
  state = {},
  isError = false,
  errorFields = {},
  ticketDetailsId,
  prefilled = {},
  loading = false,
  style,
  onChangeText,
  onUpload,
  onRemove,
  onView,
}) => {
  // Memoize common props to prevent unnecessary re-renders
  const commonProps = useMemo(() => ({
    field,
    title: field?.label || '',
    value: state[field?.fieldId],
    isErrorProp: isError && !!errorFields[field?.fieldId],
    errorMessageProp: errorFields[field?.fieldId] || '',
    disabled: !!(ticketDetailsId && prefilled[field?.fieldId]),
    feildName: field?.fieldId,
  }), [
    field,
    state[field?.fieldId],
    isError,
    errorFields[field?.fieldId],
    ticketDetailsId,
    prefilled[field?.fieldId],
  ]);

  // Memoize handlers to prevent unnecessary re-renders
  const handleTextChange = useCallback(
    (value) => onChangeText(field, value),
    [field, onChangeText]
  );

  const handleDateChange = useCallback(
    (value) => onChangeText(field, value),
    [field, onChangeText]
  );

  const handleRadioChange = useCallback(
    (value) => onChangeText(field, value),
    [field, onChangeText]
  );

  const handleCheckboxChange = useCallback(
    (value) => onChangeText(field, value),
    [field, onChangeText]
  );

  const handleUpload = useCallback(
    () => onUpload(field),
    [field, onUpload]
  );

  const handleRemove = useCallback(
    (docId) => onRemove(field, docId),
    [field, onRemove]
  );

  const handleView = useCallback(
    (docId) => onView(docId),
    [onView]
  );

  // Memoize field components based on field type
  const renderedField = useMemo(() => {
    if (!field?.fieldType) return null;

    const fieldType = field.fieldType;

    switch (fieldType) {
      case 'input':
        return (
          <CustomTextInput
            {...commonProps}
            onTypingComplete={handleTextChange}
          />
        );

      case 'upload':
        return (
          <CustomUpload
            {...commonProps}
            isLoading={loading}
            onUpload={handleUpload}
            onRemove={handleRemove}
            onView={handleView}
          />
        );

      case 'date':
        return (
          <CustomDateInput
            {...commonProps}
            onChange={handleDateChange}
          />
        );

      case 'radio':
        return (
          <RadioButtonGroup
            {...commonProps}
            options={field.values || []}
            onChange={handleRadioChange}
          />
        );

      case 'checkbox':
        return (
          <CustomCheckbox
            {...commonProps}
            options={field.values || []}
            onChange={handleCheckboxChange}
          />
        );

      default:
        return null;
    }
  }, [
    field,
    commonProps,
    loading,
    handleTextChange,
    handleDateChange,
    handleRadioChange,
    handleCheckboxChange,
    handleUpload,
    handleRemove,
    handleView,
  ]);

  if (!renderedField) return null;

  return (
    <View style={style?.NoncompoundInput}>
      {renderedField}
    </View>
  );
}, (prevProps, nextProps) => {
  // Custom comparison function for better performance
  const fieldId = prevProps.field?.fieldId;
  
  if (!fieldId || fieldId !== nextProps.field?.fieldId) {
    return false;
  }

  return (
    prevProps.state[fieldId] === nextProps.state[fieldId] &&
    prevProps.isError === nextProps.isError &&
    prevProps.errorFields[fieldId] === nextProps.errorFields[fieldId] &&
    prevProps.ticketDetailsId === nextProps.ticketDetailsId &&
    prevProps.prefilled[fieldId] === nextProps.prefilled[fieldId] &&
    prevProps.loading === nextProps.loading &&
    prevProps.style === nextProps.style &&
    prevProps.onChangeText === nextProps.onChangeText &&
    prevProps.onUpload === nextProps.onUpload &&
    prevProps.onRemove === nextProps.onRemove &&
    prevProps.onView === nextProps.onView
  );
});

FormFieldRenderer.displayName = 'FormFieldRenderer';

export default FormFieldRenderer;

