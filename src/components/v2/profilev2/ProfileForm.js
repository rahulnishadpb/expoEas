import React, {useMemo, useCallback, useEffect, useRef, useState} from 'react';
import {View, FlatList} from 'react-native';
import createStyles from './style';
import {useForm} from '../../../hooks/use-form.hook';
import ProfileField from './components/ProfileField';
import {useProfileContext} from './context/ProfileContext';
import StickyFooterContainer from './components/StickyFooterContainer';

const ProfileForm = ({selectedTab}) => {
  const style = useMemo(() => createStyles(), []);
  const {loading, error, success, profileData, updateProfile} =
    useProfileContext();
  const [noChangeMessage, setNoChangeMessage] = useState(null);

  // Initialize form state with profileData values
  const initialFormState = useMemo(() => {
    if (!selectedTab?.form?.length) {
      return [];
    }
    return selectedTab.form.map(field => ({
      ...field,
      value:
        profileData && profileData[field.fieldId] !== undefined
          ? profileData[field.fieldId]
          : field.value,
    }));
  }, [selectedTab?.form, profileData]);

  const {state, handleChange, handleSubmit} = useForm(initialFormState);

  // Track previous initialFormState to detect changes
  const prevInitialFormStateRef = useRef(initialFormState);
  const isInitialMountRef = useRef(true);

  // Store original form state to compare for changes
  const originalFormStateRef = useRef(null);

  // Track if we just saved successfully (to prevent re-sync after save)
  const justSavedRef = useRef(false);

  // Keep handleChange in a ref to avoid dependency issues
  const handleChangeRef = useRef(handleChange);
  useEffect(() => {
    handleChangeRef.current = handleChange;
  }, [handleChange]);

  // Set original form state when profileData loads
  useEffect(() => {
    if (initialFormState.length > 0 && originalFormStateRef.current === null) {
      originalFormStateRef.current = initialFormState;
    }
  }, [initialFormState]);

  // Update form state when initialFormState changes (when profileData or form config changes)
  useEffect(() => {
    // Skip on initial mount since useForm already initializes with initialFormState
    if (isInitialMountRef.current) {
      isInitialMountRef.current = false;
      prevInitialFormStateRef.current = initialFormState;
      return;
    }

    // Skip re-sync if we just saved successfully - form already has correct values
    if (justSavedRef.current) {
      justSavedRef.current = false;
      prevInitialFormStateRef.current = initialFormState;
      // Update originalFormStateRef after successful save to track new baseline
      originalFormStateRef.current = initialFormState;
      return;
    }

    const prevState = prevInitialFormStateRef.current;
    const hasChanged =
      prevState.length !== initialFormState.length ||
      prevState.some((prevField, index) => {
        const currentField = initialFormState[index];
        return (
          !currentField ||
          prevField.fieldId !== currentField.fieldId ||
          prevField.value !== currentField.value
        );
      });

    if (hasChanged && initialFormState.length > 0) {
      // Use setTimeout to ensure state update happens after render cycle
      setTimeout(() => {
        initialFormState.forEach(field => {
          const prevField = prevState.find(f => f.fieldId === field.fieldId);
          // Only update if the value actually changed
          if (!prevField || prevField.value !== field.value) {
            // Skip validation during initial sync to prevent showing errors on load
            handleChangeRef.current(field.fieldId)(field.value, null, true);
          }
        });
      }, 0);
      prevInitialFormStateRef.current = initialFormState;
    }
  }, [initialFormState]);

  // Memoized form submit handler
  const handleFormSubmit = useCallback(
    formState => {
      const payload = {};
      formState.forEach(item => {
        const {fieldId, value} = item;
        // Handle dropdown values (objects with id)
        if (typeof value === 'object' && value !== null && 'id' in value) {
          payload[fieldId] = {
            value: value?.id,
          };
        } else {
          payload[fieldId] = {
            value: value,
          };
        }
      });
      // Mark that we're saving - this prevents re-sync after API response
      justSavedRef.current = true;
      updateProfile(payload, selectedTab);
    },
    [updateProfile, selectedTab],
  );

  // Check if form data has changed from original
  const hasDataChanged = useCallback(() => {
    const originalState = originalFormStateRef.current;
    if (!originalState || !state) {
      return false;
    }

    return state.some(currentField => {
      const originalField = originalState.find(
        f => f.fieldId === currentField.fieldId,
      );
      if (!originalField) {
        return true;
      }

      const currentValue = currentField.value;
      const originalValue = originalField.value;

      // Handle dropdown values (objects with id)
      if (typeof currentValue === 'object' && currentValue !== null) {
        if (typeof originalValue === 'object' && originalValue !== null) {
          return String(currentValue.id) !== String(originalValue.id);
        }
        return true;
      }

      return String(currentValue) !== String(originalValue);
    });
  }, [state]);

  // Memoized submit function
  const submitForm = useCallback(() => {
    // Clear any previous no-change message
    setNoChangeMessage(null);

    if (!hasDataChanged()) {
      setNoChangeMessage('No data updated');
      // Auto-clear message after 3 seconds
      setTimeout(() => {
        setNoChangeMessage(null);
      }, 3000);
      return;
    }
    handleSubmit(handleFormSubmit)();
  }, [handleSubmit, handleFormSubmit, hasDataChanged]);

  // Memoize onChange handlers to prevent unnecessary re-renders
  const onChangeHandlersRef = useRef(new Map());

  // Get or create onChange handler for a field
  const getOnChangeHandler = useCallback(
    fieldId => {
      if (!onChangeHandlersRef.current.has(fieldId)) {
        onChangeHandlersRef.current.set(fieldId, handleChange(fieldId));
      }
      return onChangeHandlersRef.current.get(fieldId);
    },
    [handleChange],
  );

  // Render individual form field
  const renderField = useCallback(
    ({item}) => (
      <ProfileField {...item} onChange={getOnChangeHandler(item.fieldId)} />
    ),
    [getOnChangeHandler],
  );

  // Key extractor for FlatList
  const keyExtractor = useCallback(
    (item, index) => item.fieldId || `field-${index}`,
    [],
  );

  // Memoize message to avoid recalculation (include noChangeMessage)
  const message = useMemo(
    () => success || error || noChangeMessage,
    [success, error, noChangeMessage],
  );

  // Calculate footer height for proper padding (button + message banner + padding)
  const footerPadding = useMemo(() => {
    // Approximate height: button (~60px) + message banner (~50px if visible) + padding (~20px)
    return message ? 130 : 100;
  }, [message]);

  // Memoize FlatList props
  const flatListProps = useMemo(
    () => ({
      data: state,
      renderItem: renderField,
      keyExtractor: keyExtractor,
      contentContainerStyle: [
        style.scrollContentContainer,
        {paddingBottom: footerPadding},
      ],
      showsVerticalScrollIndicator: false,
      keyboardShouldPersistTaps: 'handled',
      removeClippedSubviews: true,
      maxToRenderPerBatch: 10,
      windowSize: 10,
      initialNumToRender: 10,
    }),
    [
      state,
      renderField,
      keyExtractor,
      style.scrollContentContainer,
      footerPadding,
    ],
  );

    // Derived values - simple computations don't need useMemo
    const isSuccess = Boolean(success || noChangeMessage);

  return (
    <View style={style.formContainer}>
      <FlatList {...flatListProps} />

      {/* Sticky Footer with Message Banner and Save Button */}
      <StickyFooterContainer
        message={message}
        isSuccess={isSuccess}
        loading={loading}
        onSavePress={submitForm}
        styles={style}
      />
    </View>
  );
};

ProfileForm.displayName = 'ProfileForm';

export default ProfileForm;
