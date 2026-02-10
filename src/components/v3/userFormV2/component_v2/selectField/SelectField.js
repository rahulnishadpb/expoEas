/**
 * @author Ankit Gupta
 * @component SelectField
 */
//@library
import React from "react";
//@custom_hooks
import useUserFormContext from "../../hooks/useUserFormContext";
import useUserFormStaticContext from "../../hooks/useUserFormStaticContext";
//@reducer
import { reducer } from "../../reducer/userFormReducer";
//@utils
import { nextScreen, validateField, validateScreen } from "../../utils/formHelpers";
import { FIELD_TYPE, SET_TYPE } from "../../utils/constants";
//@component
import Fields_v2 from "./Fields_v2";
import { useNavigation } from "@react-navigation/native";

/**
 * @note : actions are only dispatched from here.
 * @info All the custom handlers are defined here.
 *
 * Field unique class name: cls--${fieldId} ex : cls--dateOfBirth
 * Product specific field class name: cls--${productId}-${fieldId} ex: cls--1-dateOfBirth
 */

const SelectField = ({ field, idx }) => {
   const {
      userFormContextActions: { userForm },
      state: { fieldValues, fieldErrors, isLoading, prevUserClickState },
      state,
   } = useUserFormContext();

   const navigation = useNavigation();

   const { isMobile, productId } = useUserFormStaticContext();

   const {
      INPUT,
      DATE,
      DOB_PICKER,
      SELECT,
      MOBILE,
      ALT_MOBILE,
      SWITCH_BUTTON,
      VIEW_MORE_CHECKBOX,
      RADIO,
      UPLOAD,
      MULTI_SELECT,
      DATE_RANGE,
      MISCLLEANEOUS,
      INFO,
      MEMBER_DETAILS,
      FAMILY_DETAILS,
      INPUT_WITH_SLIDER,
      COUNTRY_PAGES,
      CHECK_BOX,
      INCOME_SELECT,
      DATE_TIME_SLOT_PICKER,
      DATE_TIME,
      DEFAULT,
   } = FIELD_TYPE;

   const { VALUE, OPTIONS, ERROR, SUBMIT, SET_DEPENDENT, UNSET_DEPENDENT } = SET_TYPE;

   const { fieldType = DEFAULT, fieldSubType = "" } = field;

   /*--- Field Handlers start ---*/

   function customInputHandler(value, fieldId, fieldIdx) {
      // const value = value || e?.target.value;
      // validateDependentAndDependsOnFields(value);
      const error = validateField(field, value); // todo : add debounce in validation if needed
      if (error.isValid) validateDependentAndDependsOnFields(`375-${value}`);
      //batch-update
      userForm.setValue(value, fieldId, fieldIdx, error.isValid);
      userForm.setError(error, fieldId, fieldIdx);
   }

   function customSelectHandler(e, fieldId, fieldIdx, value, type) {
      if (type === OPTIONS) userForm.setOptions(value, fieldId, fieldIdx);
      else if (type === VALUE) {
         const { idKey = "id" } = field.fetchOptions || {};
         if (value[idKey] != field.value?.[idKey]) {
            // check for backForward screen with-out change in fieldValue
            validateDependentAndDependsOnFields(value);
         }
         const error = validateField(field, value);
         userForm.setValue(value, fieldId, fieldIdx, error.isValid);
         userForm.setError(error, fieldId, fieldIdx);

         if (field.isAutoProceed && error.isValid) {
            /**
             * note: extract latest state. (imp***)
             * todo :(Ankit) move logic to useEffect
             * */
            const latestState = reducer(state, {
               type: "setValue",
               payload: { value, fieldId, fieldIdx },
            });
            // todo : validate screen for autoProceed fields - need : safety check.
            nextScreen(latestState, userForm, navigation);
         }
      }
   }

   function customDateHandler(value, fieldId, fieldIdx) {
      // const { value } = e.target;
      const error = validateField(field, value);
      if (error.isValid) validateDependentAndDependsOnFields(value); // todo : revisit
      //batch-update
      userForm.setValue(value, fieldId, fieldIdx, error.isValid);
      userForm.setError(error, fieldId, fieldIdx);

      if (field.isAutoProceed && error.isValid) {
         /**
          * note: extract latest state. (imp***)
          * todo :(Ankit) move logic to useEffect
          * */
         const latestState = reducer(state, {
            type: "setValue",
            payload: { value, fieldId, fieldIdx },
         });
         // todo : validate screen for autoProceed fields - need : safety check.
         nextScreen(latestState, userForm, navigation);
      }
   }

   function customDobPickerHandler(value, fieldId, fieldIdx) {
      // const { value } = e.target;
      const error = validateField(field, value);
      if (error.isValid) validateDependentAndDependsOnFields(value); // todo : revisit
      //batch-update
      userForm.setValue(value, fieldId, fieldIdx, error.isValid);
      userForm.setError(error, fieldId, fieldIdx);
   }

   function customMobileHandler(value, fieldId, fieldIdx) {
      const error = validateField(field, value);
      if (error.isValid) validateDependentAndDependsOnFields(`375-${value}`);
      //batch-update
      userForm.setValue(value, fieldId, fieldIdx, error.isValid);
      userForm.setError(error, fieldId, fieldIdx);
   }

   function customAltMobileHandler(value, fieldId, fieldIdx) {
      const error = validateField(field, value);
      if (error.isValid) validateDependentAndDependsOnFields(`375-${value}`);
      //batch-update
      userForm.setValue(value, fieldId, fieldIdx, error.isValid);
      userForm.setError(error, fieldId, fieldIdx);

      //todo : unset  dependesOn field
   }

   function customSwitchButtonHandler(value, fieldId, fieldIdx) {
      const error = validateField(field, value);
      if (error.isValid) validateDependentAndDependsOnFields(`375-${value}`);
      //batch-update
      userForm.setValue(value, fieldId, fieldIdx, error.isValid);
      userForm.setError(error, fieldId, fieldIdx);
   }

   function customViewMoreCheckboxHandler(value, fieldId, fieldIdx) {
      const error = validateField(field, value);
      if (error.isValid) validateDependentAndDependsOnFields(value);
      //batch-update
      userForm.setValue(value, fieldId, fieldIdx, error.isValid);
      userForm.setError(error, fieldId, fieldIdx);
   }

   function customRadioHandler(value, fieldId, fieldIdx) {
      const error = validateField(field, value);
      if (error.isValid) validateDependentAndDependsOnFields(value);
      //batch-update
      userForm.setValue(value, fieldId, fieldIdx, error.isValid);
      userForm.setError(error, fieldId, fieldIdx);

      if (field.isAutoProceed && error.isValid) {
         const latestState = reducer(state, {
            type: "setValue",
            payload: { value, fieldId, fieldIdx },
         });
         nextScreen(latestState, userForm, navigation);
      }
   }

   const customInfoHandler = () => {
      nextScreen(state, userForm, navigation);
      // userForm.incrementScreen();
   };

   const customMultiSelectHandler = (value, fieldId, fieldIdx, type) => {
      if (type === OPTIONS) userForm.setOptions(value, fieldId, fieldIdx);
      else if (type === VALUE) {
         const { idKey = "id" } = field.fetchOptions || {};
         if (value?.[idKey] != field.value?.[idKey]) {
            // check for backForward screen with-out change in fieldValue
            validateDependentAndDependsOnFields(value);
         }
         const error = validateField(field, value);
         userForm.setValue(value, fieldId, fieldIdx, error.isValid);
         userForm.setError(error, fieldId, fieldIdx);

         if (field.isAutoProceed && error.isValid) {
            /**
             * note: extract latest state. (imp***)
             * todo :(Ankit) move logic to useEffect
             * */
            const latestState = reducer(state, {
               type: "setValue",
               payload: { value, fieldId, fieldIdx },
            });
            // todo : validate screen for autoProceed fields - need : safety check.
            nextScreen(latestState, userForm, navigation);
         }
      }
   };

   const customDateRangeHandler = (value, fieldId, fieldIdx) => {
      const error = validateField(field, value);
      if (error.isValid) validateDependentAndDependsOnFields(value);
      //batch-update
      userForm.setValue(value, fieldId, fieldIdx, error.isValid);
      userForm.setError(error, fieldId, fieldIdx);
   };

   function customUploadHandler(value, fieldId, fieldIdx, type) {
      switch (type) {
         case ERROR: {
            userForm.setError(value, fieldId, fieldIdx);
            break;
         }
         case VALUE: {
            const error = validateField(field, value);
            userForm.setValue(value, fieldId, fieldIdx, error.isValid);
            userForm.setError(error, fieldId, fieldIdx);
            if (field.isAutoProceed && error.isValid) {
               /**
                * note: extract latest state. (imp***)
                * */
               const latestState = reducer(state, {
                  type: "setValue",
                  payload: { value, fieldId, fieldIdx },
               });
               // todo : validate screen for autoProceed fields - need : safety check.
               setTimeout(() => {
                  nextScreen(latestState, userForm, navigation);
               }, 1000);
            }
            break;
         }
         case SUBMIT: {
            if (isLoading) return;
            const isScreenValid = validateScreen(state, userForm);
            if (!isScreenValid) return;
            nextScreen(state, userForm, navigation);
            break;
         }
         default: {
            console.error(
               "customUploadHandler : Invalid type. [ERROR, VALUE, SUBMIT] are allowed."
            );
         }
      }
   }

   function customMemberDetailsHandler(value, fieldId, fieldIdx, wheterToSetError = false) {
      const error = validateField(field, value);
      if (error.isValid) validateDependentAndDependsOnFields(value); // todo : revisit
      userForm.setValue(value, fieldId, fieldIdx, error.isValid);
      if (wheterToSetError) userForm.setError(error, fieldId, fieldIdx);
   }

   function customFamilyDetailsHandler(value, fieldId, fieldIdx, wheterToSetError) {
      const error = validateField(field, value);
      if (error.isValid) validateDependentAndDependsOnFields(value); // todo : revisit
      userForm.setValue(value, fieldId, fieldIdx, error.isValid);
      if (wheterToSetError) userForm.setError(error, fieldId, fieldIdx);
   }

   function customInputWithSliderHandler(value, fieldId, fieldIdx, wheterToSetError = true) {
      const error = validateField(field, value);
      if (error.isValid) validateDependentAndDependsOnFields(value); // todo : revisit
      userForm.setValue(value, fieldId, fieldIdx, error.isValid);
      if (wheterToSetError) userForm.setError(error, fieldId, fieldIdx);
   }

   function customIncomeSelectHandler(value, fieldId, fieldIdx, wheterToSetError = true) {
      const error = validateField(field, value);
      if (error.isValid) validateDependentAndDependsOnFields(value); // todo : revisit
      userForm.setValue(value, fieldId, fieldIdx, error.isValid);
      if (wheterToSetError) userForm.setError(error, fieldId, fieldIdx);
   }

   function customCountryPagesHandler(value, fieldId, fieldIdx, type) {
      switch (type) {
         case SET_DEPENDENT: {
            validateDependentAndDependsOnFields(value);
            break;
         }
         case UNSET_DEPENDENT: {
            validateDependentAndDependsOnFields();
            const error = validateField(field, value);
            if (field.isAutoProceed && error.isValid) {
               /**
                * note: extract latest state. (imp***)
                * todo :(Ankit) move logic to useEffect
                * */
               const latestState = reducer(state, {
                  type: "unsetValue",
                  payload: { fieldId },
               });
               // todo : validate screen for autoProceed fields - need : safety check.
               nextScreen(latestState, userForm, navigation);
            }
            break;
         }
         case SUBMIT: {
            const error = validateField(field, value);
            if (field.isAutoProceed && error.isValid) {
               nextScreen(state, userForm, navigation);
            }
            break;
         }
         case VALUE: {
            userForm.setValue(value, fieldId, fieldIdx);
            break;
         }
         default: {
         }
      }
   }

   function customCheckBoxHandler(value, fieldId, fieldIdx) {
      const error = validateField(field, value);
      if (error.isValid) validateDependentAndDependsOnFields(value);
      userForm.setValue(value, fieldId, fieldIdx, error.isValid);
      userForm.setError(error, fieldId, fieldIdx);
   }

   function dateTimeSlotSelectHandler(value, fieldId, fieldIdx) {
      const error = validateField(field, value);
      if (error.isValid) validateDependentAndDependsOnFields(value); // todo : revisit
      userForm.setValue(value, fieldId, fieldIdx, error.isValid);
      userForm.setError(error, fieldId, fieldIdx);
   }
   const customDateTimeHandler = (value, fieldId, fieldIdx) => {
      const error = validateField(field, value);
      if (error.isValid) validateDependentAndDependsOnFields(value);
      //batch-update
      userForm.setValue(value, fieldId, fieldIdx, error.isValid);
      userForm.setError(error, fieldId, fieldIdx);
   };

   /*--- Field Handlers end ---*/

   function validateDependentAndDependsOnFields(value) {
      if (!field.dependentFields && !field.dependsOn) {
         return;
      }
      field.dependentFields?.length > 0 &&
         field.dependentFields.map((fieldId) => {
            // console.log(reducer(state, { type: "unsetValue", payload: { fieldId } }));
            if (field.dependentFieldsAction === "SET_VALUE" && value) {
               userForm.setValue(value, fieldId, undefined, true, true);
            } else userForm.unsetValue(fieldId);
         });
   }

   const handler = {
      [INPUT]: customInputHandler,
      [SELECT]: customSelectHandler,
      [DATE]: customDateHandler,
      [DOB_PICKER] : customDobPickerHandler,
      [MOBILE]: customMobileHandler,
      [ALT_MOBILE]: customAltMobileHandler,
      [SWITCH_BUTTON]: customSwitchButtonHandler,
      [VIEW_MORE_CHECKBOX]: customViewMoreCheckboxHandler,
      [RADIO]: customRadioHandler,
      [MISCLLEANEOUS]: {
         [INFO]: customInfoHandler,
         [MEMBER_DETAILS]: customMemberDetailsHandler,
         [FAMILY_DETAILS]: customFamilyDetailsHandler,
         [COUNTRY_PAGES]: customCountryPagesHandler,
      },
      [UPLOAD]: customUploadHandler,
      [MULTI_SELECT]: customMultiSelectHandler,
      [INPUT_WITH_SLIDER]: customInputWithSliderHandler,
      [DATE_RANGE]: customDateRangeHandler,
      [CHECK_BOX]: customCheckBoxHandler,
      [INCOME_SELECT]: customIncomeSelectHandler,
      [DATE_TIME_SLOT_PICKER] : dateTimeSlotSelectHandler,
      [DATE_TIME]: customDateTimeHandler,
      [DEFAULT]: () => null,
   };

   // Extract value from fieldValues if field.value is not present
   // Priority: field.value > fieldValues[fieldId] > empty string
   // Only use fieldValues as fallback if field.value is truly not set (undefined/null)
   const fieldValue = (field.value !== undefined && field.value !== null) 
      ? field.value 
      : (fieldValues[field.fieldId] !== undefined ? fieldValues[field.fieldId] : '');
   
   const fieldProps = {
      ...field,
      value: fieldValue, // Ensure value is set from fieldValues if field.value is missing
      onChange: fieldType && fieldSubType ? handler[fieldType][fieldSubType] : handler[fieldType],
      fieldIdx: idx,
      fieldValues,
      fieldErrors,
      productId,
      isMobile,
      prevUserClickState,
   };

   return <Fields_v2 fieldProps={fieldProps} />;
};

export default SelectField;
