import { get, set } from "../../utils/jsUtils";
import { USER_CLICK } from "../utils/constants";
import {
   retrieveDataFromCache,
   storeDataToCache,
   deleteCacheData,
   captureEvents,
   isObject,
   deepClone,
   skipScreen,
   isConstraintFulfill_v2,
} from "../utils/formHelpers";
import { USER_FORM_ACTIONS } from "./userFormActionTypes";

export const reducer = (state, { type = "", payload }) => {
   const {
      APPEND_FORM,
      SET_VALUE,
      UNSET_VALUE,
      SET_ERROR,
      SET_SCREEN,
      SET_FORM,
      SET_OPTIONS,
      INCREMENT_SCREEN,
      DECREMENT_SCREEN,
      SET_LOADING,
      // SET_IS_CONSTRAINT_FULFILL,
      RETRIEVE_CACHE_DATA,
      // SET_VISIBLE,
      SET_FORM_ERROR,
      // SYNC_STATE,
      SET_MODAL,
      SET_OTP_POPUP,
      SET_LEAD_SOURCE,
      SET_LEAD_CREATED_AT,
      SET_HOME_VISIT_THANK_YOU_SCREEN
   } = USER_FORM_ACTIONS;

   const { PREV, NEXT } = USER_CLICK;

   switch (type) {
      case APPEND_FORM: {
         return appendForm();
      }
      case SET_VALUE: {
         return setValue();
      }
      case UNSET_VALUE: {
         return unsetValue();
      }
      case SET_ERROR: {
         // FIELD_SPECIFIC
         return setError();
      }
      case SET_SCREEN: {
         return setScreen();
      }
      case SET_FORM: {
         return setForm();
      }
      case SET_OPTIONS: {
         return setOptions();
      }
      case INCREMENT_SCREEN: {
         return incrementScreen();
      }
      case DECREMENT_SCREEN: {
         return decrementScreen();
      }
      case SET_LOADING: {
         return setLoading();
      }
      // case SET_IS_CONSTRAINT_FULFILL: { // disable
      //    return setIsConstraintFulfill(); // not in use
      // }
      case RETRIEVE_CACHE_DATA: {
         return retrieveCacheData();
      }
      // case SET_VISIBLE: { // disable
      //    return setVisible();
      // }
      case SET_FORM_ERROR: {
         return setFormError();
      }
      // case SYNC_STATE: { // disable
      //    return syncState();
      // }
      case SET_MODAL: {
         return setModal();
      }
      case SET_OTP_POPUP: {
         return setOtpPopup();
      }
      case SET_LEAD_SOURCE: {
         return {
            ...state,
            leadSource: payload.value, // value should be string or null
         };
      }
      case SET_LEAD_CREATED_AT: {
         if (!payload.value) return state;
         return {
            ...state,
            tplLeadCreatedAt: payload.value,
         };
      }
      case SET_HOME_VISIT_THANK_YOU_SCREEN: {
         return setHomeVisitThankYouScreen();
      }
      default:
         return state;
   }

   function setValue() {
      if (!payload.fieldId) return { ...state }; // throw error
      const _state = deepClone(state);
      const { fields = [] } = _state.form[state.activeFormIdx].screen[state.activeScreenIdx];
      const idx = payload.idx || fields.findIndex((field) => field.fieldId === payload.fieldId);

      /**
       * safe check
       */
      if (idx === -1 || fields[idx]?.fieldId !== payload.fieldId) {
         if (payload.deepSearch) {
            /**
             * Note : deepSearch flag is used to search field across form.
             * only first occurance of matched field is updated & rest is untouched.
             */
            _deepSearchLoop: for (const form of _state.form) {
               for (const screen of form.screen) {
                  const _field = screen.fields.find((field) => field.fieldId === payload.fieldId);
                  if (_field) {
                     _field.value = payload.value;
                     _field.isDirty = true;

                     /**
                      * handle fieldValues
                      */
                     _state.fieldValues = {
                        ..._state.fieldValues,
                        [payload.fieldId]: payload.value,
                     };

                     /**
                      * handled extraPayLoad for constrained and enquiry call
                      */
                     if (isObject(payload.value) && payload.value?.["payloadFields"]) {
                        _state.fieldValues = {
                           ..._state.fieldValues,
                           ...payload.value["payloadFields"],
                        };
                     }

                     if (payload.whetherToCache) {
                        storeDataToCache(payload.fieldId, payload.value);
                     }

                     /**
                      * break the loop when field is found
                      */
                     break _deepSearchLoop;
                  }
               }
            }
            return _state;
         }
         return _state;
      }

      /**
       * @note : cleanExtraPayload Func is mutating the state object directly.
       * if field is Dirty then clean the extraPayload field from fieldValues.
       */
      if (fields[idx].isDirty) cleanExtraPayload(_state);

      // _state.form[state.activeFormIdx].isFormDirty = true;
      fields[idx].value = payload.value;
      fields[idx].isDirty = true;

      /**
       * reset formError
       */
      _state.formError = "";

      /**
       * handle fieldValues
       */
      _state.fieldValues = {
         ..._state.fieldValues,
         [payload.fieldId]: payload.value,
      };

      /**
       * handled extraPayLoad for constrained and enquiry call
       */
      if (isObject(payload.value) && payload.value?.["payloadFields"]) {
         _state.fieldValues = {
            ..._state.fieldValues,
            ...payload.value["payloadFields"],
         };
      }

      if (payload.whetherToCache) {
         /**
          * cache data when field is valid
          */
         storeDataToCache(payload.fieldId, payload.value);

         /**
          * capture events
          */
         captureEvents(fields[idx], _state.productId);

         /**
          * check for isConstraintFulfill for activeScreen fields
          */
         if (fields.length > 1) {
            for (const field of fields) {
               field.isConstraintFulfill = isConstraintFulfill_v2(field, _state);
            }
         }
      }

      return _state;
   }

   function unsetValue() {
      if (!payload.fieldId)
         return {
            ...state,
         };
      deleteCacheData(payload.fieldId);
      const _state = deepClone(state);

      for (const _form of _state.form) {
         for (const screen of _form.screen) {
            for (const field of screen.fields) {
               if (field.fieldId === payload.fieldId) {
                  field.value = ""; // todo : reconfirm
                  if (field.fetchOptions && field.fetchOptions.url) {
                     field.options = [];
                     field.fetch = true;
                  }
                  delete field.error;
                  // delete field.fetched;
               }
            }
         }
      }

      /**
       * delete extraPayload field from fieldValues
       * @note : cleanExtraPayload Func is mutating the state object directly.
       */
      cleanExtraPayload(_state);
      // let extraPayload = isObject(_state.fieldValues[payload.fieldId])
      //    ? _state.fieldValues[payload.fieldId]["payloadFields"]
      //    : undefined;
      // if (extraPayload) {
      //    for (let field in extraPayload) {
      //       delete _state.fieldValues[field];
      //    }
      // }
      // delete _state.fieldValues[payload.fieldId];
      return {
         ..._state,
      };
      //...unset value of field by searching across form
   }

   function setError() {
      const _state = deepClone(state);
      const { fields } = _state.form[state.activeFormIdx].screen[state.activeScreenIdx];
      fields[payload.idx].error = { ...payload.error };
      fields[payload.idx].isDirty = true;
      return {
         ..._state,
         fieldErrors: {
            ..._state.fieldErrors,
            [payload.fieldId]: { ...payload.error },
         },
         formError: "", // reset form formError
      };
   }

   function setScreen() {
      if (payload.value > state.form[state.activeFormIdx].screen.length - 1 || payload.value < 0) {
         // handled array boundary.
         // throw error
         return {
            ...state,
         };
      }
      if (payload.value === 0 && state.activeFormIdx === 0) {
         /**
          * Interaction fix (this leads to ui flicker on low end devices)
          * @usecase  showSeoContent is used to show the seo content when user is on first screen
          */
         // scheduleTask(() => {
         //    state.onshowSeoContent(true);
         // }, "user-visible");
      }
      return {
         ...state,
         activeScreenIdx: payload.value,
      };
   }

   function setOptions() {
      const _state = deepClone(state);
      const { fields } = _state.form[state.activeFormIdx].screen[state.activeScreenIdx];
      const field = fields.find((field) => field.fieldId === payload?.fieldId);
      if (payload.idx <= fields.length - 1 && field) {
         // check for correct value updation
         fields[payload.idx].options = payload.value || [];
         fields[payload.idx].fetch = Array.isArray(payload.value) ? false : true;
         // Array.isArray(payload.value) && payload.value.length === 0 ? true : false;
         return {
            ..._state,
         };
      }
      return {
         ..._state,
      };
   }

   function appendForm() {
      const _state = deepClone(state);
      // _state.form[_state.activeFormIdx].isFormDirty = false;
      /**
       * retrieve data from cache & append form
       */
      const { formJson, fieldValues } = retrieveDataFromCache(payload.value);

      /**
       * manipulate state
       */
      _state.form.push(formJson);
      _state.activeFormIdx = _state.activeFormIdx + 1;
      _state.activeScreenIdx = 0; // reset
      _state.fieldValues = {
         ..._state.fieldValues,
         ...fieldValues,
      };
      _state.prevUserClickState = NEXT;
      _state.activeScreenIdx = 0 + skipScreen(_state, INCREMENT_SCREEN, false);
      
      /**
       * @usecase  handleDynamicKeys is used to update the dynamic keys based on the constraint.
       * this func modifies the state object directly.
       */
      if (_state.dynamicKeys) handleDynamicKeys(_state, _state.dynamicKeys);
      return _state;
   }

   function setForm() {
      if (payload.value > state.form[state.activeFormIdx].length - 1 || payload.value < 0) {
         // handled array boundary.
         return {
            ...state,
         };
      }
      return {
         ...state,
         activeFormIdx: payload.value,
      };
   }

   function incrementScreen() {
      const _state = deepClone(state);
      _state.formError = ""; // revisit
      _state.prevUserClickState = NEXT;

      /**
       * @todo handle repetated invocation of handleDynamicKeys on every incrementScreen action
       * @usecase  handleDynamicKeys is used to update the dynamic keys based on the constraint.
       * this func modifies the state object directly.
       */
      if (_state.dynamicKeys) handleDynamicKeys(_state, _state.dynamicKeys);

      /**
       * @usecase  skipCount is used to skip the screen which is not constraintFulfilled
       * @note For action type "INCREMENT_SCREEN"  the value of skipCount is positive or zero
       */
      const skipCount = skipScreen(_state, INCREMENT_SCREEN);
      const _value = _state.activeScreenIdx + 1 + skipCount;
      if (_value > _state.form[_state.activeFormIdx].screen.length - 1 || _value < 0) {
         return incrementForm(_state);
      } else {
         _state.activeScreenIdx = _state.activeScreenIdx + 1 + skipCount;
         return _state;
      }
   }

   function incrementForm(_state) {
      if (_state.activeFormIdx < _state.form.length - 1) {
         _state.activeFormIdx = _state.activeFormIdx + 1;
         _state.activeScreenIdx = 0; // reset
         _state.activeScreenIdx = 0 + skipScreen(_state, INCREMENT_SCREEN, false);
         return _state;
      } else return _state;
   }

   function decrementScreen() {
      const _state = deepClone(state);
      _state.formError = ""; // revisit
      _state.prevUserClickState = PREV;

      /**
       * @usecase  skipCount is used to skip the screen which is not constraintFulfill
       * @note For action type "DECREMENT_SCREEN"  the value of skipCount is negative or zero
       */
      const skipCount = skipScreen(_state, DECREMENT_SCREEN);
      const _value = _state.activeScreenIdx - 1 + skipCount;
      if (_value > _state.form[_state.activeFormIdx].screen.length - 1 || _value < 0) {
         // handled array boundary.
         return decrememtForm(_state);
      } else {
         _state.activeScreenIdx = _state.activeScreenIdx - 1 + skipCount;
         return _state;
      }
   }

   function decrememtForm(_state) {
      if (_state.activeFormIdx - 1 >= 0) {
         _state.activeFormIdx = _state.activeFormIdx - 1;
         _state.activeScreenIdx = _state.form[_state.activeFormIdx].screen.length - 1;
         _state.activeScreenIdx =
            _state.activeScreenIdx + skipScreen(_state, DECREMENT_SCREEN, false);
         return _state;
      } else return _state;
   }

   function setLoading() {
      return {
         ...state,
         isLoading: payload.value,
      };
   }

   function setModal() {
      return {
         ...state,
         modal: {
            ...payload.value,
         },
      };
   }

   // function setIsConstraintFulfill() { // disable
   //    // not in use
   //    if (!payload.fieldId) return { ...state }; // throw error
   //    const _state = deepClone(state);
   //    const { fields = [] } = _state.form[state.activeFormIdx].screen[state.activeScreenIdx];
   //    const idx = payload.idx || fields.findIndex((field) => field.fieldId === payload.fieldId); // safe check
   //    if (idx === -1) return { ...state }; // throw error
   //    fields[idx].isConstraintFulfill = payload.value;
   //    return {
   //       ..._state,
   //    };
   // }

   // function setVisible() { // disable
   //    if (!payload.fieldId) return { ...state }; // throw error
   //    const _state = deepClone(state);
   //    const { fields = [] } = _state.form[state.activeFormIdx].screen[state.activeScreenIdx];
   //    const idx = payload.idx || fields.findIndex((field) => field?.fieldId === payload.fieldId);
   //    if (idx === -1) return { ...state }; // throw error
   //    fields[idx].isVisible = payload.value;
   //    return {
   //       ..._state,
   //    };
   // }

   function setFormError() {
      return {
         ...state,
         formError: payload.value || "",
      };
   }

   function setOtpPopup() {
      return {
         ...state,
         otpPopup: {
            ...state.otpPopup,
            ...payload.value,
         },
      };
   }

   function setHomeVisitThankYouScreen() {  
      return {
         ...state,
         homeVisitThankYouScreen: {
            ...payload.value,
         },
      };
   }

   // function syncState() { // disbale
   //    const _payLoadState = deepClone(payload.state);
   //    for (let _form of state.form || []) {
   //       let index = _payLoadState.form?.findIndex((form) => form.key === _form.key);
   //       if (index === -1 && _payLoadState.form)
   //          _payLoadState.form = [..._payLoadState.form, deepClone(_form)];
   //    }
   //    return {
   //       ..._payLoadState,
   //       fieldValues: {
   //          ...state.fieldValues,
   //          ..._payLoadState.fieldValues,
   //       },
   //       fieldErrors: {
   //          ...state.fieldErrors,
   //          ..._payLoadState.fieldErrors,
   //       },
   //    };
   // }

   function cleanExtraPayload(state) {
      const fieldValue = state.fieldValues[payload.fieldId];
      if (isObject(fieldValue) && fieldValue.payloadFields) {
         for (const field in fieldValue.payloadFields) {
            delete state.fieldValues[field];
         }
      }
      delete state.fieldValues[payload.fieldId];

      /**
       * @usecase rebuild extraPayload values in fiedValues
       */
      // for (const field in state.fieldValues) {
      //    if (isObject(state.fieldValues[field]) && state.fieldValues[field]?.payloadFields) {
      //       for (const childField in state.fieldValues[field].payloadFields) {
      //          state.fieldValues[childField] = state.fieldValues[field].payloadFields[childField];
      //       }
      //    }
      // }
   }

   /**
    * Updates the state based on dynamic keys and their conditions.
    * @note this func modifies the state object directly.
    * @param {Object} _state - The current state object to be updated.
    * @param {Array} dynamicKeys - An array of dynamic key objects.
    * @returns {Object} The updated state object.
    */
   function handleDynamicKeys(_state, dynamicKeys) {
      // safe check
      if (!dynamicKeys || !Array.isArray(dynamicKeys) || dynamicKeys.length === 0) return;

      for (let i = 0; i < dynamicKeys.length; i++) {
         const { conditions, path, defaultVal } = dynamicKeys[i];
         //check if path exists in state
         if (get(_state, path, undefined) === undefined) continue;

         for (let condition of conditions) {
            let isFulFilled = isConstraintFulfill_v2(
               { constraints: condition.constraints },
               _state
            );
            if (isFulFilled) {
               set(_state, path, condition.value);
               break;
            } else {
               set(_state, path, defaultVal);
            }
         }
      }
      return _state;
   }

   function retrieveCacheData() {
      const _state = deepClone(state);
      const { formJson, cache, fieldValues } = retrieveDataFromCache(
         _state.form[state.activeFormIdx]
      );

      // let _fieldValues = {
      //    ..._state.fieldValues,
      //    ...cache,
      // };

      // for (const key in cache) {
      //    let value = cache[key];
      //    if (isObject(value) && value?.["payloadFields"]) {
      //       // Handled extra payload case
      //       _fieldValues = {
      //          ..._fieldValues,
      //          ...value["payloadFields"],
      //       };
      //    }
      // }

      return {
         ..._state,
         form: [formJson],
         fieldValues: {
            ..._state.fieldValues,
            ...fieldValues,
         },
      };
   }
};
