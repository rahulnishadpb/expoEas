/**
 * @author Rahul Nishad
 * @file Contains userForm_v2 helper functions.
 */
//@library
// import moment from "moment";
import dayJs from "../../utils/dayJs";
// //@reducer
// import { reducer } from "../reducer/userFormReducer";
//@utils
import { USER_FORM_ACTIONS } from "../reducer/userFormActionTypes";
import {
   ALIAS_TEXT,
   CACHE,
   DATE_DEFAULT_FORMAT,
   DEVICE_ID,
   DEVICE_UUID,
   DISABLE_FIELD,
   EVENTS,
   FIELD_TYPE,
   PROOF_TYPE_VALUE_MAPPING,
   SOURCE_ID,
   VALIDATE_SUB_TYPE,
   VALIDATE_TYPE,
   VISIT_ID,
} from "./constants";
/**
 * todo : rewrite common.service imported function while seperating bundle for userForm_v2
 */
import {
   getSourceId as _getSourceId,
   getUtmParams,
   getCacheId,
   getCookie,
   flatContent,
} from "../../services/common.service";
import { trackEvent } from "../../utils/webEngageUtils";
import { pushCustomEvent } from "../../utils/dataLayerUtil";
import PrequoteService from "../../services/prequote.service";
import { cloneDeep as deepClone } from "../../utils/jsUtils";
// Re-export deepClone for use in other modules
export { deepClone };
import config from "../../config/config";
import {  CountryProductIds, ENABLE_JOURNEY_TABS, EnvConstant , GTM_ID } from "../../utils/constants";
import { URL_CONSTANT } from "../../utils/urls";
import { getJourneyType, queryStringToObject, getUrl } from "../../utils/utils";
import URLUtils from "../../../../utilities/URLUtils";
import AppNav from "../../../../config/AppNav";
import StorageUtils from "../../../../utilities/StorageUtils";
import StorageKeys from "../../../../utilities/keys/StorageKeys";
import { getRequestHeaders, getSourceId } from "../../../../api/MobileDeviceService";

/**
 * Retrieve and set cached data
 * @param {object} formJson
 * @returns {object}
 */
export function retrieveDataFromCache(formJson) {
   //todo : take deep clone of formjson
   let cache;
   let fieldValues = {};
   if (isOnClient()) {
      // check client side
      cache = StorageUtils.getDataFromStorage(CACHE);
      if (cache && formJson?.screen.length > 0) {
         cache = typeof cache === 'string' ? JSON.parse(cache) : cache;
         const { screen = [] } = formJson;
         for (const _screen of screen) {
            for (const field of _screen.fields) {
               // const { fieldId } = field || {};
               if (
                  field.fieldId &&
                  [field.fieldId] in cache &&
                  isValueExists(cache[field.fieldId])
               ) {
                  let value = cache[field.fieldId];
                  field.value = value;
                  fieldValues[field.fieldId] = value;
                  if (isObject(value) && value?.["payloadFields"]) {
                     // Handled extra payload case
                     fieldValues = {
                        ...fieldValues,
                        ...value["payloadFields"],
                     };
                  }
               }
            }
         }
      }
   }
   return { formJson, cache: cache || {}, fieldValues };
}

/**
 * Store fieldvalue to storage
 * todo : handle extra payload case
 * @param {string} fieldId
 * @param {any} value
 * @returns {void}
 */
export function storeDataToCache(fieldId, value) {
   // StorageUtils with 10 min expiry
   if (isOnClient() && fieldId) {
      let cache = StorageUtils.getDataFromStorage(CACHE);
      cache = cache ? (typeof cache === 'string' ? JSON.parse(cache) : cache) : {};
      cache[fieldId] = value;
      StorageUtils.saveDataToStorage(CACHE, cache, 10); // 10 minutes expiry
   }
}

/**
 * Delete fieldValue from storage
 * todo : handle extra payload case
 * @param {string} fieldId
 * @returns {void}
 */
export function deleteCacheData(fieldId) {
   if (isOnClient() && fieldId) {
      let cache = StorageUtils.getDataFromStorage(CACHE);
      cache = cache ? (typeof cache === 'string' ? JSON.parse(cache) : cache) : {};
      delete cache[fieldId];
      StorageUtils.saveDataToStorage(CACHE, cache, 10); // 10 minutes expiry
   }
}

/**
 * Disabled
 * @param {object} event
 * @param {object} userForm
 */
// export function syncContextState(event, userForm) {
//    userForm.syncState(event.detail.state);
//    const latestState = reducer(event.detail.state, {
//       type: "syncState",
//       payload: { state: event.detail.state },
//    });
//    nextScreen(latestState, userForm);
// }

/**
 * Checks if the given field constraints are fulfilled based on the provided state.
 *
 * @param {object} field - The field object containing constraints.
 * @param {object} state - The state object.
 * @returns {boolean} - Returns true if the constraints are fulfilled, otherwise false.
 */
export function isConstraintFulfill_v2(field = {}, state) {
   try {
      let isFulFill = true;
      if (!field.constraints || isObjectEmpty(field.constraints)) return isFulFill;

      const _fieldvalues = { ...state.fieldValues, dayJs };
      let utmParams = "mobileApp"; //TODO
      _fieldvalues.utm_source = utmParams?.utmSource || utmParams?.utm_source || "";

      const _constraints = deepClone(field.constraints); // deep clone
      let { equations = [], masterEquation } = _constraints;

      /**
       * keep track of param and args
       */
      const param = [];
      const args = [];

      for (const equ of equations) {
         for (const { type, key, wildCard } of equ.keys || []) {
            const regex = new RegExp(key, "g");
            const val = extractValue(_fieldvalues[key], type, undefined, key);
            if (val != null && val != undefined) {
               if (wildCard && equ.equation) {
                  equ.equation = equ.equation?.replace(regex, wildCard);
                  param.push(wildCard);
                  args.push(val);
               } else if (!Array.isArray(val) && equ.equation)
                  equ.equation = equ.equation?.replace(regex, val) || false;
            } else {
               /**
                * handled special case for wildCard
                * ref : travel jry 7 step 1 -(fieldId : 'travelNotBegin') || health jry type 11
                * todo : revisit this case
                */
               if (wildCard) equ.equation = false;
               else equ.equation = equ.equation?.replace(regex, null) || false;
               console.info("Field Value Not Found", key, val);
            }
         }
      }

      for (const equ of equations) {
         masterEquation = masterEquation.replace(equ.id, equ.equation);
      }
      isFulFill = new Function(...param, `return ${masterEquation}`)(...args);
      return isFulFill;
   } catch (error) {
      console.error(error, "[.... Failed in isConstraintFulfill]");
      return true;
   }
}

/**
 * Validate active screen
 * @param {object} state
 * @param {object} userForm dispatch actions
 * @returns {boolean}
 */
export function validateScreen(state, userForm) {
   const activeScreen = getActiveScreen(state) || {};
   const { fields } = activeScreen;
   let isScreenValid = true;

   for (const [idx, field] of fields.entries()) {
      if (
         field.fieldType !== FIELD_TYPE.MISCLLEANEOUS &&
         field.isDirty &&
         field.error &&
         field.error.isValid
      )
         continue;
      else {
         if (isConstraintFulfill_v2(field, state)) {
            let error = validateField(field, field.value);
            if (error && !error.isValid) isScreenValid = false;
            userForm.setError(error, field.fieldId, idx);
         }
         // isScreenValid = false;
      }
   }

   // for (const field of activeScreen.fields) {
   //    // check error of fields in screen (optional check & extra check)
   //    if (field.error && !field.error.isValid) {
   //       isScreenValid = false;
   //    }
   // }
   return isScreenValid;
}

/**
 * Validate single field and dispatch error action
 * @param {string} field
 * @param {any} value
 * @returns {object} error object
 */
export const validateField = (field, value) => {
   const { validations = [], fieldType } = field;

   let error = {
      isValid: true,
      type: "",
      errorMessage: "",
   };

   if (validations.length === 0) return error;

   const { REQUIRED, REGEX, RANGE, DATE, MISCLLEANEOUS } = VALIDATE_TYPE;
   const { AGE, DATE: _DATE, MEMBER, UNIQUE, LENGTH } = VALIDATE_SUB_TYPE;

   const validate = {
      [REQUIRED]: (validation, value) => required(validation, value),
      [REGEX]: (validation, value) => regex(validation, value),
      [RANGE]: (validation, value) => range(validation, value),
      [DATE]: (validation, value) => date(validation, value),
      [MISCLLEANEOUS]: (validation, value) => miscellaneous(validation, value),
   };

   function required(validation, value) {
      let _error = {
         isValid: false,
         errorMessage: validation.errorMessage,
         type: validation.type || REQUIRED,
      };

      if (!isValueExists(value)) return _error;
      else if (Array.isArray(value)) {
         if (value.length === 0) return _error;
         for (const val of value) {
            if (!isValueExists(val)) return _error;
         }
      } else return error;
   }

   function regex(validation, value) {
      if (!value) return error;

      if (Array.isArray(value) && value.length > 0) {
         for (const val of value) {
            const _error = isValid(val);
            if (!_error.isValid) return _error;
         }
      } else return isValid(value);

      function isValid(val) {
         let regex = new RegExp(validation.pattern);
         if (!regex.test(val)) {
            return {
               errorMessage: validation.errorMessage,
               type: validation.type || REGEX,
               isValid: false,
            };
         } else return error;
      }
   }

   function range(validation, value) {
      if (!isValueExists(value)) {
         return error;
      }
      const { subType, errorMessage, type } = validation;
      /**
       * @ref : travel jry 7
       * deperacated key :  min , max
       * new key : minDateType , maxDateType , minDate , maxDate
       */
      let { min, max, minDateType, maxDateType, minDate, maxDate } = validation;
      let _error = { isValid: true, type: "", errorMessage: "" };

      switch (subType) {
         case AGE: {
            let currDate = dayJs();
            let date = dayJs(value, "DD/MM/YYYY");
            const isValid =
               currDate.diff(date, "years") >= min && currDate.diff(date, "years") < max;

            if (!isValid) {
               _error = {
                  errorMessage: errorMessage,
                  type: type,
                  isValid: false,
               };
            }
            return _error;
         }
         case _DATE: {
            /**
             * min max case handled for backward compatibility
             * @note Avoid using CURRENT_DATE alias instead use ${CURRENT_DATE} alias_text
             * here we are handling the case for CURRENT_DATE alias for backward compatibility
             */
            if (min && min === "CURRENT_DATE") min = dayJs().format(DATE_DEFAULT_FORMAT);
            if (max && max === "CURRENT_DATE") max = dayJs().format(DATE_DEFAULT_FORMAT);

            if (minDate) minDate = getDateByDateType(minDateType, minDate);
            if (maxDate)
               maxDate = getDateByDateType(
                  maxDateType,
                  maxDate,
                  Array.isArray(value) ? value[0] : value
               );

            if (Array.isArray(value) && value.length > 0) {
               for (const val of value) {
                  if (!isValid(val)) {
                     _error = {
                        errorMessage: errorMessage,
                        type: type,
                        isValid: false,
                     };
                     break;
                  }
               }
            } else {
               if (!isValid(value)) {
                  _error = {
                     errorMessage: errorMessage,
                     type: type,
                     isValid: false,
                  };
               }
            }

            function isValid(val) {
               const date = dayJs(val, DATE_DEFAULT_FORMAT);
               const minDateValue = dayJs(min || minDate, DATE_DEFAULT_FORMAT);
               const maxDateValue = dayJs(max || maxDate, DATE_DEFAULT_FORMAT);

               // Always check if date is same or after minDate
               const isAfterMin = date.isSameOrAfter(minDateValue);

               // Only check maxDate if max or maxDate is provided
               const isBeforeMax = max || maxDate ? date.isSameOrBefore(maxDateValue) : true;

               return isAfterMin && isBeforeMax;
            }

            return _error;
         }
         /**
          * @note : MEMBER Case Moved to type -> MISCLLEANEOUS & subType -> LENGTH
          */
         // case MEMBER: {
         //    const val = Array.isArray(value) ? value.length : value;
         //    const isValid = min <= val && val <= max;
         //    if (!isValid) {
         //       _error = {
         //          errorMessage: errorMessage,
         //          type: type,
         //          isValid: false,
         //       };
         //    }
         //    return _error;
         // }
         default: {
            const isValid = min <= parseInt(value) && parseInt(value) <= max;
            if (!isValid) {
               _error = {
                  errorMessage: errorMessage,
                  type: type,
                  isValid: false,
               };
            }
            return _error;
         }
      }
   }

   function date(validation, value) {
      if (!value) return error;

      if (Array.isArray(value) && value.length > 0) {
         for (const val of value) {
            const _error = isValid(val);
            if (!_error.isValid) return _error;
         }
      } else return isValid(value);

      function isValid(val) {
         const isValid = dayJs(val, validation.pattern, true).isValid();
         if (!isValid) {
            return {
               errorMessage: validation.errorMessage,
               type: validation.type || DATE,
               isValid: false,
            };
         } else return error;
      }
   }

   function miscellaneous(validation, value) {
      if (!value) {
         return error;
      }
      const { subType, errorMessage, type, requiredId, min, max } = validation;
      let _error = { isValid: true, type: "", errorMessage: "" };
      switch (subType) {
         case MEMBER: {
            let isValid = true;
            for (const val of value) {
               if (!isValueExists(val)) {
                  isValid = false;
                  break;
               }

               /**
                * check for object
                */
               if (isObject(val)) {
                  for (const key in val) {
                     if (!isValueExists(val[key])) {
                        isValid = false;
                        break;
                     }
                  }
               }
            }

            if (requiredId) {
               let _val = value.find((val) => requiredId.find((id) => id === val.id));
               if (!_val) isValid = false;
            }

            if (!isValid) {
               _error = {
                  errorMessage: errorMessage,
                  type: type,
                  isValid: false,
               };
            }
            return _error;
         }
         case UNIQUE: {
            let isValid = true;
            /**
             * @note : dataType handled String, Number
             * check uniqueness
             */
            if (Array.isArray(value) && value.length > 0) {
               const uniqueValues = new Set(value);
               if (uniqueValues.size !== value.length) {
                  isValid = false;
               }
            }

            if (!isValid) {
               _error = {
                  errorMessage: errorMessage,
                  type: type,
                  isValid: false,
               };
            }
            return _error;
         }
         case LENGTH: {
            const val = Array.isArray(value) ? value.length : value;
            const isValid = min <= val && val <= max;
            if (!isValid) {
               _error = {
                  errorMessage: errorMessage,
                  type: type,
                  isValid: false,
               };
            }
            return _error;
         }
         default: {
            return _error;
         }
      }
   }

   for (const validation of validations) {
      error = validate[validation.type]?.(validation, value) || error;
      if (!error.isValid) {
         return error;
      }
   }

   return error;
};

/**
 *
 * @param {string} dateType
 * @param {string|number} dateValue
 * @param {string} value
 * @returns {string} Date string in (DD/MM/YYYY) Format
 */
export function getDateByDateType(dateType, dateValue, value) {
   let _val;
   switch (dateType) {
      case "date": {
         _val = dayJs(dateValue, DATE_DEFAULT_FORMAT);
         break;
      }
      case "macro": {
         if (dateValue === ALIAS_TEXT.CURRENT_DATE) _val = dayJs().format(DATE_DEFAULT_FORMAT);
         else if (dateValue === ALIAS_TEXT.UP_TO_ONE_YEAR_FROM_START_DATE)
            _val = dayJs(value || new Date(), DATE_DEFAULT_FORMAT).add(1, "years");
         else _val = dayJs().format(DATE_DEFAULT_FORMAT);
         break;
      }
      case "days":
      case "years":
      case "months": {
         if (dateValue >= 0) _val = dayJs().add(dateValue, [dateType]).format(DATE_DEFAULT_FORMAT);
         else
            _val = dayJs()
               .subtract(dateValue * -1, [dateType])
               .format(DATE_DEFAULT_FORMAT);
         break;
      }
      default: {
         _val = dayJs().format(DATE_DEFAULT_FORMAT);
      }
   }
   return _val;
}

/**
 * Initiator logic of fetch or increment screen.
 * @note : validateScreen before invoking nextScreen function
 * @imp : The state object should not be mutated. Therefore, a deep clone is required before any modifications are made.
 * @param {object} state
 * @param {object} userForm dispatch actions
 * @returns {void}
 */
export function nextScreen(state, userForm, navigator) {
   const {
      form,
      activeScreenIdx,
      activeFormIdx,
      isLoading,
      error,
      productId,
      otpPopup,
      leadSource,
      queryParams,
   } = state;
   const activeForm = getActiveForm(state);

   /**
    * @usecase  skipCount is used to skip the screen which is not constraintFulfilled
    * @note For action type "INCREMENT_SCREEN" the value of skipCount is positive or zero
    */
   const skipCount = skipScreen(deepClone(state), USER_FORM_ACTIONS.INCREMENT_SCREEN);

   const isFormLastElement = form.length - 1 === activeFormIdx;
   const isScreenLastElement =
      form[activeFormIdx].screen.length - 1 === activeScreenIdx + skipCount;
   const firstScreen = activeScreenIdx === 0 && activeFormIdx === 0;

   if (isScreenLastElement && !error) {
      // var error for safety check
      preQuoteEnquiry({
         form,
         activeForm,
         userForm,
         isFormLastElement,
         isLoading,
         productId,
         otpPopup,
         leadSource,
         queryParams,
         navigator
      });
   } else userForm.incrementScreen();
}

/**
 * Calculates the number of screens to skip based on the provided state and type.
 * @note This func will mutated the state obj by adding a new property isConstraintFulfill to each field object.
 * @param {Object} state - The current state object.
 * @param {string} type - The type of action to perform (INCREMENT_SCREEN or DECREMENT_SCREEN).
 * @returns {number} - The number of screens to skip.
 */
export function skipScreen(state, type, isVisited = true) {
   const activeForm = state.form[state.activeFormIdx];
   const { activeScreenIdx } = state;
   let skipCount = 0;

   switch (type) {
      case USER_FORM_ACTIONS.INCREMENT_SCREEN:
         for (let i = activeScreenIdx; i < activeForm.screen.length; i++) {
            const screen = activeForm.screen[i];
            for (const field of screen.fields) {
               /**
                * mutate the state object by adding a new property isConstraintFulfill to each field object.
                */
               field.isConstraintFulfill = isConstraintFulfill_v2(field, state);
            }

            /**
             * important check to skip the current active screen
             */
            if (i === activeScreenIdx && isVisited) continue;

            const whetherToSkip = screen.fields.every(
               (field) => field.isConstraintFulfill === false
            );
            if (whetherToSkip) skipCount++;
            else break;
         }
         break;
      case USER_FORM_ACTIONS.DECREMENT_SCREEN:
         for (let i = activeScreenIdx; i >= 0; i--) {
            const screen = activeForm.screen[i];
            for (const field of screen.fields) {
               /**
                * mutate the state object by adding a new property isConstraintFulfill to each field object.
                */
               field.isConstraintFulfill = isConstraintFulfill_v2(field, state);
            }

            /**
             * important check to skip the current active screen
             */
            if (i === activeScreenIdx && isVisited) continue;

            const whetherToSkip = screen.fields.every(
               (field) => field.isConstraintFulfill === false
            );
            if (whetherToSkip) skipCount--;
            else break;
         }
         break;
      default: {
         console.error(type, "[skipScreen] Invalid action type provided.");
      }
   }
   return skipCount;
}

/**
 * todo:
 * Remaining:--
 * check jounreySource
 * cachedEnquiryId
 * formData.otp
 * catch block
 */

/**
 * Handles the pre-quote enquiry process, including form submission, event tracking, and navigation to the next step.
 *
 * @param {object} params - The parameters for the pre-quote enquiry.
 * @param {object} params.form - The form data containing user inputs.
 * @param {object} params.activeForm - The currently active form data, including fields and validation status.
 * @param {object} params.userForm - The user form instance, which may include methods for form manipulation.
 * @param {boolean} params.isFormLastElement - Indicates whether the current form element is the last one in the sequence.
 * @param {boolean} params.isLoading - Indicates whether the form is currently in a loading state (e.g., during submission).
 * @param {string} params.productId - The unique identifier for the product associated with the enquiry.
 * @param {object} params.otpPopup - Data related to the OTP (One-Time Password) popup, if applicable.
 * @param {string} params.leadSource - The source of the lead (e.g., website, referral, etc.).
 * @returns {Promise<void>} - A promise that resolves when the pre-quote enquiry process is complete, including form submission and any subsequent navigation or event tracking.
 */
export async function preQuoteEnquiry({
   form,
   activeForm,
   userForm,
   isFormLastElement,
   isLoading,
   productId,
   otpPopup,
   leadSource,
   queryParams,
   navigator
}) {
   if (isLoading && !productId) return;
   let isNewUser = false;
   let {
      action: { url, method, urlParams = [], label } = {},
      events = [],
      ocrData,
   } = activeForm.nextButton || {};


   const payload = createPayLoad(productId, activeForm, otpPopup, leadSource);
   const headers = {...getRequestHeaders()};
   const _pbMatrixLeadId = getPbMatrixLeadId(productId);

   if (!payload.enquiryId || !_pbMatrixLeadId) isNewUser = true;

   if (urlParams.length > 0) {
      urlParams.forEach((urlParam) => {
         if (payload[urlParam]) {
            url = url.replace(":" + urlParam, payload[urlParam]);
         }
      });
   }

   userForm.setLoading(true); // start loading
   try {
      /**
       *  fetch and store ocr data to cache
       *  parallel request
       *  @note disabled for cachedEnquirey case
       */
      if (ocrData && !isEnquiryCached()) fetchAndStoreOcrDataToCache(ocrData, form, productId);

      const data = await PrequoteService.callRequest(url, method, payload, headers);

      if (!data) throw new Error("Empty Response");

      const { enquiryId, pbMatrixLeadId, next, redirectToInsurer, status, success, tplLeadCreatedAt } =
         data || {};
      
      // Set tplLeadCreatedAt
      if (tplLeadCreatedAt) {
         userForm.setLeadCreatedAt(tplLeadCreatedAt);
      }

      /**
       * reset enquiryId
       */
      if (productId) {
         if (enquiryId) StorageUtils.saveDataToStorage("enquiryId_" + productId, enquiryId, 10); // 10 minutes expiry
         if (pbMatrixLeadId) StorageUtils.saveDataToStorage("pbMatrixLeadId_" + productId, pbMatrixLeadId, 10); // 10 minutes expiry
      }

      if (payload.enquiryId !== enquiryId) isNewUser = true;

      if (redirectToInsurer?.type === "REDIRECT") {
         URLUtils.validateDeepLinkingRedirection(navigator, AppNav, redirectToInsurer.config.url)
         return;
      }

      if (status == -1 || (!(success == null) && !success)) {
         userForm.setLoading(false);
         return;
      }

      console.log("Is New User :", isNewUser);
      if (events?.length > 0 && isNewUser && config.ENV === EnvConstant.PROD){}
      else goNext(next, enquiryId, isFormLastElement, navigator);
   } catch (error) {
      console.log(error);
      // Trigger Form Submit Failure Custom Event
      let _errorMessage = "Something Went Wrong.";

      if (error.response && error.response.data?.code == "INVALID_OTP") {
         _errorMessage = error.response.data?.message;
         /**
          * Otp verification failed
          */
         userForm.setOtpPopup({
            isOpen: true,
            otp: "",
            inValidOtp: true,
            message: _errorMessage,
         });
      } else if (error.response?.data) {
         _errorMessage =
            error.response.data?.message || error.response.data?.error || _errorMessage;
         userForm.setFormError(_errorMessage);
      } else {
         userForm.setFormError(_errorMessage);
      }

      userForm.setLoading(false);

      pushCustomEvent({
         event: "formSubmitFailure",
         errorDescription: error.message,
         ctaName: nextButton?.label || "proceed",
         productId: productId,
      });
   }

   /**
    * Function to handle navigation to the next step based on the type of the next step.
    *
    * @param {object} next - The next step object containing type and configuration.
    * @param {string} enquiryId - enquiry id
    * @param {boolean} isFormLastElement - Flag to determine if the current form element is the last one.
    * @return {Promise<void>}
    */
   async function goNext(next, enquiryId, isFormLastElement, navigator) {
      if (!next) return;

      if (next.type === "REDIRECT") {
         // GTM Track Event TODO
         // captureGTMEvent({
         //    event: EVENTS.FORM_SUBMIT_SUCCESS,
         //    ctaName: label,
         //    leadId: enquiryId,
         //    productId: productId,
         //    leadCount: 1,
         // });

         // // Webengage Track Event
         // captureWebEngageEvent({
         //    event: EVENTS.FORM_SUBMIT_SUCCESS,
         //    ctaName: label,
         //    leadId: enquiryId,
         //    productId: productId,
         //    leadCount: 1,
         // });

         /**
          * close otp popup
          */
         userForm.setOtpPopup({ isOpen: false, otp: "", inValidOtp: false, message: "" });
         userForm.setLoading(false);
         if (next.subType === 'HOME_VISIT') {
            userForm.setHomeVisitThankYouScreen({ isVisible: true, redirectUrl: next.config?.url || '' });
         }
         else {
            URLUtils.validateDeepLinkingRedirection(navigator ,AppNav ,next.config.url)
         }

      } else if (next.type === "STEP") {

         userForm.setOtpPopup({ isOpen: false, otp: "", inValidOtp: false, message: "" });

         /**
          * check for next step is already available or not
          */
         if (!isFormLastElement) {
            /**
             * @usecase : car ocr json
             * prefill field value
             */
            // userForm.retrieveCacheData();
            userForm.incrementScreen();
            userForm.setLoading(false);
         } else {
            try {
               /**
                * get next step json
                */
               const response = await getSteps(next, enquiryId, productId);
               if (response.success) {
                  /**
                   * append next step json
                   */
                  userForm.appendForm(response.data);
                  userForm.setLoading(false);
               } else throw new Error("Something Went Wrong !!!");
            } catch (error) {
               console.error(error, "[...goNext] Failed to Fetch Next json");
               userForm.setOtpPopup({ isOpen: false, otp: "", inValidOtp: false, message: "" });
               userForm.setFormError("Failed to Fetch Next Step");
               userForm.setLoading(false);
            }
         }
      } else if (next.type === "POPUP" && next.subType === "OTP_VERIFICATION") {
         /**
          * @usecase : OTP Verification
          * Invoke OTP Popup (OtpModal.js)
          */
         userForm.setOtpPopup({ isOpen: true, otp: "", inValidOtp: false });
         userForm.setLoading(false);
      } else {
         userForm.setOtpPopup({ isOpen: false, otp: "", inValidOtp: false, message: "" });
         userForm.setLoading(false);
      }
   }

   async function getSteps(next, enquiryId, productId) {
      try {
         if (isObject(next) && next.type === "STEP") {
            const url = next.config.url;
            const resp = await PrequoteService.callRequest(
               url,
               "GET",
               {},
               { ...getRequestHeaders(), countryProductId: productId, enquiryId }
            );
            if (resp) {
               return {
                  success: true,
                  data: resp,
               };
            } else {
               throw new Error("Something Went Wrong !!!");
            }
         } else {
            return {
               success: true,
               data: {},
            };
         }
      } catch (err) {
         console.error(err, "[... getSteps] Failed to Fetch Next json");
         return {
            success: false,
            data: null,
         };
      }
   }
}

/**
 * Fetch Ocr data and store in cache
 * @param {object} ocrData
 * @param {array} form
 * @returns {Promise<void>}
 */
export async function fetchAndStoreOcrDataToCache(ocrData, form, productId, methodCallCount = 0) {
   try {
      const { url, docIdFields } = ocrData;

      if (docIdFields.length === 0 || !url) return;

      const enquiryId = getEnquiryId_V2(productId);
      const docs = [];

      docIdFields.forEach((field) => {
         const { fieldId } = field;
         let val = getFieldValue(form, fieldId);
         val = val[0];
         if (!val) return;
         val = extractValue(val, "string", "url");
         if (val) docs.push({ ...field, docId: val });
      });

      if (docs.length === 0) return;

      /**
       * get ocr data
       *  */
      const res = await PrequoteService.getOcrData(url, {
         docIds: docs.map((doc) => doc.docId),
         enquiryId,
      });

      if (!res?.data) throw new Error("Unable to Fetch OCR Data");

      if (Array.isArray(res.data)) {
         docs.forEach((doc) => {
            let { docId, docSubTypeId, fieldsToCache } = doc;
            let ocrData = res.data.find((data) => data.documentId === docId);
            let _data = ocrData.result.find((data) => data.subTypeId === docSubTypeId);

            fieldsToCache.forEach((fieldId) => {
               if (fieldId in _data.mappingData)
                  storeDataToCache(fieldId, _data.mappingData[fieldId]);
            });
         });
      } else if (res.data.isVerificationInProcess && methodCallCount === 0) {
         /**
          * retry one more time for OCR Data
          */
         setTimeout(() => {
            fetchAndStoreOcrDataToCache(ocrData, form, productId, methodCallCount++);
         }, [2000]);
      }
   } catch (error) {
      console.error("[fetchAndStoreOcrDataToCache] Error: ", error);
   }
}

/**
 * Retrieves the value of a field with the specified fieldId from the form.
 *
 * @param {[]} form - The form to search for the field.
 * @param {string} fieldId - The fieldId to retrieve the value for.
 * @return {any} The value of the field with the specified fieldId, or undefined if the field is not found.
 */
export function getFieldValue(form, fieldId) {
   if (!form || !fieldId || form.length === 0) return;

   for (const _form of form) {
      for (const screen of _form.screen) {
         for (const field of screen.fields) {
            if (field.fieldId === fieldId) return field.value;
         }
      }
   }
}

/**
 * Extract and format fieldValues
 * @param {object} activeForm active form object
 * @returns {object} formatedFieldValues
 */
export function formatFieldValues(activeForm) {
   let formatedFieldValues = {};
   // for (const [fieldName, fieldValue] of Object.entries(fieldValues)) {
   //    if (typeof fieldValue === "object") formatedFieldValues[fieldName] = fieldValue["id"];
   //    else formatedFieldValues[fieldName] = fieldValue;
   // }

   for (const _screen of activeForm.screen) {
      for (const field of _screen.fields) {
         const { fieldId, value, fieldType, DDDataType } = field || {};
         if (isObject(value)) {
            if (isValueExists(value["id"])) formatedFieldValues[fieldId] = value["id"];
            /**
             * Handled special case of fieldId = "buyingFor" in car form json
             */
            if (value.payloadFields) {
               // spread extra payLoad
               formatedFieldValues = { ...formatedFieldValues, ...value.payloadFields };
            }
         } else if (
            ![FIELD_TYPE.MISCLLEANEOUS, FIELD_TYPE.UPLOAD].includes(fieldType) &&
            Array.isArray(value)
         ) {
            if (value.length > 0) {
               formatedFieldValues[fieldId] = value.map((val) => {
                  if (isObject(val)) return val["id"];
                  return val;
               });
            }
         } else if (fieldType === FIELD_TYPE.MISCLLEANEOUS && Array.isArray(value)) {
            /**
             * Handled special case of fieldId = "familyMembers" in travel form json
             */
            formatedFieldValues[fieldId] = value.map((val) => {
               const _val = deepClone(val); // deep clone
               if (isObject(_val)) {
                  Object.keys(_val).forEach((key) => {
                     if (isObject(_val[key])) _val[key] = _val[key]?.["id"] || _val[key];
                  });
               }
               return _val;
            });
         } else if (fieldId.endsWith("DD")) {
            // DD fields handled
            formatedFieldValues[fieldId] = {
               value: value,
               dataType: DDDataType ? DDDataType : 2,
            };
         } else if (isValueExists(value)) formatedFieldValues[fieldId] = value;
      }
   }
   return formatedFieldValues;
}

/**
 * create enquiry payload
 * @param {number} productId
 * @param {object} activeForm active form object
 * @returns {object} payload
 */
export function createPayLoad(productId, activeForm, otpPopup = {}, leadSource) {
   const _fieldvalues = formatFieldValues(activeForm);
   const enquiryId = getEnquiryId_V2(productId);
   const visitId = getVisitId(productId);
   const deviceUuid = getDeviceUuid();
   const sourceId = getSourceId();
   let utmSource = "mobileApp"; //TODO
   const getCache = getCacheId(_fieldvalues);
   const { isOpen, otp, inValidOtp } = otpPopup;

   const payload = {
      countryProductId: productId,
      ..._fieldvalues,
      utmSource,
   };

   if (leadSource) payload.utmMedium = leadSource;
   if (isOpen && otp && !inValidOtp) {
      payload.otp = parseInt(otp);
      payload.verifyBy = "mobileNumber";
   }

   if (isValueExists(enquiryId)) payload.enquiryId = enquiryId;
   if (isValueExists(getCache?.cachedEnquiryId))
      payload.cachedEnquiryId = getCache?.cachedEnquiryId;
   else if (isValueExists(getCache?.cachedLeadId)) payload.cachedLeadId = getCache?.cachedLeadId;

   if (visitId) payload.visitId = visitId;
   if (deviceUuid) payload.deviceUuid = deviceUuid;
   if (sourceId) payload.sourceId = sourceId;

   // if ("mobileNumber" in payload) { //TODO
   //    let gclAw = getCookie("_gcl_aw");
   //    let clientID = getCookie("ClientID");
   //    if (gclAw) {
   //       payload["gclAw"] = gclAw;
   //    }
   //    if (clientID) {
   //       payload["clientID"] = clientID;
   //    }
   // }

   delete payload.pbSource;
   return payload;
}

export function extractValue(val, type, valueKey = "id", key) {
   if (type !== "macro" && (val == null || val == undefined)) return null;
   let _val = val && deepClone(val); // deep clone

   if (isObject(val)) {
      _val = val?.[valueKey];
   }
   switch (type) {
      // case "object":
      //    return val?.[valueKey];
      case "string":
         return _val.toString();
      case "number":
         return parseInt(_val);
      case "boolean":
         return _val == "true" ? true : false;
      case "array":
         return Array.isArray(_val) ? _val : [_val];
      case "macro":
         if (key === "CURRENT_DATE") return dayJs().format(DATE_DEFAULT_FORMAT);
      default:
         return _val;
   }
}

/**
 * format dateString
 * @param {dateString | dateObject} value
 * @param {string} formatTo
 * @returns {dateString} formated dateString
 */
export function formatDate(value, formatTo = "YYYY-MM-DD") {
   if (value) {
      const date = dayJs(value, DATE_DEFAULT_FORMAT, true);
      if (date.isValid()) {
         return date.format(formatTo);
      }
   }
   return value;
}

/**
 * Capture events (GTM & WEBENGAGE)
 * @param {object} field
 * @param {number} productId
 * @returns {void}
 */
export function captureEvents(field, productId) {
   if (!isOnClient()) return;

   const { fieldId, label, value, trackingId } = field;
   const { JOURNEY_TRACKING, EMAIL_CAPTURED, PHONE_NUMBER_CAPTURED } = EVENTS;
   let action = label
      ? label.toLowerCase().replace(/ /g, "-")
      : fieldId.toLowerCase().replace(/ /g, "-");
   let url = StorageUtils.getDataFromStorage(StorageKeys.PREQUOTE_PATHNAME);

   // GTM Track Event
   captureGTMEvent({ fieldId, event: JOURNEY_TRACKING, action, label: value, productId, url });

   // Webengage Track Event
   if (trackingId === "email") {
      // event = "emailCaptured";
      captureWebEngageEvent({
         fieldId,
         event: EMAIL_CAPTURED,
         value: isObject(value) ? value["name"] : value,
         productId,
         url, // revisit
      });
   } else if (trackingId === "mobileNumber") {
      // event = "phoneNumberCaptured";
      captureWebEngageEvent({
         fieldId,
         event: PHONE_NUMBER_CAPTURED,
         value: isObject(value) ? value["name"] : value,
         productId,
         url, // revisit
      });
   } else {
      captureWebEngageEvent({
         fieldId,
         event: JOURNEY_TRACKING,
         action: trackingId || fieldId,
         label: isObject(value) ? value["name"] : value,
         productId,
         url,
      });
   }
}

export function captureGTMEvent({ fieldId = "", event, productId, ...rest }) {
   if (!isOnClient()) return;
   const { GTM } = DISABLE_FIELD;
   if (!fieldId || !GTM.includes(fieldId)) {
      // @note : To override if check , dont pass fieldId
      pushCustomEvent({
         event,
         productId,
         ...rest,
      });
   }
}

export function captureWebEngageEvent({ fieldId = "", event, productId, ...rest }) {
   if (!isOnClient()) return;
   const { WEB_ENGAGE } = DISABLE_FIELD;
   if (!fieldId || !WEB_ENGAGE.includes(fieldId)) {
      // @note : To override if check , dont pass fieldId
      trackEvent({
         event,
         productId,
         ...rest,
      });
   }
}

/**
 * Check if the enquiryId is cached.
 *
 * @returns {boolean} Returns true if the enquiryId is cached, false otherwise.
 */
export function isEnquiryCached() {
   if (typeof window === "undefined") return false;
   const searchString = StorageUtils.getDataFromStorage(StorageKeys.PREQUOTE_SEARCH);
   const urlParams = queryStringToObject(searchString);
   let enquiryId = urlParams?.enquiryId;
   /**
    * check for multiple enquiryId
    */
   if (enquiryId?.includes("?")) {
      enquiryId = enquiryId.split("?")?.[0];
   }
   if (/^\d+$/.test(enquiryId)) return false;
   return !!enquiryId;
}

/**
 *
 * @returns {boolean} Returns true if the leadId is cached, false otherwise.
 */
export function isLeadId() {
   if (!isOnClient()) return false;
   const searchString = StorageUtils.getDataFromStorage(StorageKeys.PREQUOTE_SEARCH);
   const urlParams = queryStringToObject(searchString);
   let leadId = urlParams?.leadId;
   /**
    * check for multiple leadId
    */
   if (leadId?.includes("?")) {
      leadId = leadId.split("?")?.[0];
   }
   if (/^\d+$/.test(leadId)) return false;
   return !!leadId;
}

export function resetLeadDetails() {
   let tempCache = StorageUtils.getDataFromStorage("cache");
   if (tempCache) {
      tempCache = typeof tempCache === 'string' ? JSON.parse(tempCache) : tempCache;
      delete tempCache.altMobileNumber;
      delete tempCache.mobileNumber;
      delete tempCache.email;
      delete tempCache.enquiryId;
      tempCache = { ...tempCache };
      StorageUtils.saveDataToStorage("cache", tempCache, 10); // 10 minutes expiry
   }
}

export function createHeaders(countryProductId) {
   const search = StorageUtils.getDataFromStorage(StorageKeys.PREQUOTE_SEARCH);
   const { muid, uid } = queryStringToObject(search) || {};
   const headers = {
      [DEVICE_UUID]: getDeviceUuid(),
      [SOURCE_ID]: getSourceId(),
      ...(countryProductId && { countryProductId: parseInt(countryProductId) }),
      ...(uid && muid && { uid }),
   };
   return headers;
}

export function getDeviceUuid() {
   return StorageUtils.getDataFromStorage(StorageKeys.DEVICE_UUID);
}

export function getEnquiryId_V2(productId) {
   if (!productId) return null;
   return StorageUtils.getDataFromStorage("enquiryId_" + productId);
}

export function getPbMatrixLeadId(productId) {
   if (!productId) return null;
   const pbMatrixLeadId = StorageUtils.getDataFromStorage("pbMatrixLeadId_" + productId);
   return isValueExists(pbMatrixLeadId) ? pbMatrixLeadId : null;
}

export function getVisitId(productId) {
   if (!productId) return null;
   const visitId = StorageUtils.getDataFromStorage(StorageKeys.VISIT_ID);
   return visitId ? parseInt(visitId) : null;
}

export function getDeviceId() {
   return StorageUtils.getDataFromStorage(StorageKeys.DEVICE_ID);
}

export function isInternalIp() {
   let value = isOnClient() ? StorageUtils.getDataFromStorage("isInternalIp") : false;
   return value ? (typeof value === 'string' ? JSON.parse(value) : value) : false;
}

export function getActiveForm(state) {
   const { form, activeFormIdx } = state;
   return form[activeFormIdx];
}

export function getActiveScreen(state) {
   const { form, activeScreenIdx, activeFormIdx } = state;
   return form[activeFormIdx]?.screen?.[activeScreenIdx];
}
/**
 * @param {any} objValue
 * @returns true if argument is object else return falsy value (ex: false|null|undefined (depends on argument) )
 */
export function isObject(objValue) {
   return objValue && typeof objValue === "object" && objValue.constructor === Object;
}

/**
 * check whether object is empty or not
 * @param {object} value
 * @returns {null | undefined | true | false}
 */
export function isObjectEmpty(value) {
   return value && Object.keys(value).length === 0 && value.constructor === Object;
}

export function isOnClient() {
   return typeof window === "object";
}

// export function isLocalHost() {
//     if (!isOnClient()) return false;
//     return location.hostname === "localhost" || location.hostname === "127.0.0.1";
// }

export const isValueExists = (value) => {
   if (
      value !== null &&
      value !== undefined &&
      value !== "" &&
      value !== "null" &&
      value !== "undefined"
   ) {
      if (typeof value === "string" && value.trim() === "") {
         return false;
      } else {
         return true;
      }
   }

   return false;
};

export function calWidth(width) {
   if (width === "100%") return "w--100";
   if (width === "70%") return "w--70";
   if (width === "50%") return "w--50";
   if (width === "30%") return "w--30";
   return "w--100";
}

/**
 * Custom Deep clone Function for object and array
 * @note : It can't handle class instances, functions and other special cases.
 * @param {object} obj
 * @returns {object}
 */
// export function deepClone(obj) {
//    // return JSON.parse(JSON.stringify(obj));
//    if (obj === null) return null;
//    let clone = Object.assign({}, obj); // shallow copy
//    Object.keys(clone).forEach(
//       (key) => (clone[key] = typeof obj[key] === "object" ? deepClone(obj[key]) : obj[key])
//    );
//    if (Array.isArray(obj)) {
//       clone.length = obj.length;
//       return Array.from(clone);
//    }
//    return clone;
// }

/**
 * Calculates a step-wise summary based on the provided state.
 *
 * @param {object} state The state object.
 * @return {object} The step-wise summary object.
 */
export const getStepWiseSummary = (state) => {
   if (!state) return {};
   const { form, activeScreenIdx, activeFormIdx, steps } = state;
   const fieldSummary = {};
   for (let formidx = 0; formidx < form.length; formidx++) {
      const _form = form[formidx];
      for (let screenidx = 0; screenidx < _form.screen.length; screenidx++) {
         const screen = _form.screen[screenidx];
         if (screen.stepNo && steps[screen.stepNo - 1]?.isFieldsSummary) {
            const fields = screen.fields;
            for (let fieldIdx = 0; fieldIdx < fields.length; fieldIdx++) {
               const field = fields[fieldIdx];
               if (isValueExists(field.value) && (field.error ? field.error.isValid : true)) {
                  if (!fieldSummary[screen.stepNo]) fieldSummary[screen.stepNo] = [];
                  let value = field.value;
                  if (field.fieldId === "proofType") value = PROOF_TYPE_VALUE_MAPPING[value]; // hardcoded mapping
                  fieldSummary[screen.stepNo].push({
                     value,
                     formidx,
                     screenidx,
                     fieldIdx,
                     fieldId: field.fieldId,
                     isActive:
                        formidx < activeFormIdx ||
                        (formidx === activeFormIdx && screenidx <= activeScreenIdx),
                  });
               }
            }
         }
      }
   }
   return fieldSummary;
};

export async function getUserFormOnClient({ url, reqQuery, productId, isMarketing, pageTypeId }) {
   // try {
   const type = reqQuery.journeyType
      ? Number(reqQuery.journeyType)
      : getJourneyType(productId, isMarketing, false, false, pageTypeId);
   const screenUrl = URL_CONSTANT.CAR_USER_FORM(type, pageTypeId);
   const headers = {
      ...createHeaders(productId),
      "accept-language": url.includes("ar-ae") ? "ar" : "en",
   };
   const response = await PrequoteService.callRequest(screenUrl, "GET", {}, headers);
   return response.data;
   // } catch (error) {
   //    console.error("[...getUserForm] Error in getUserForm", error.name, error.message);
   //    return null;
   // }
}

export async function getHeaderCallOnCient({ productId, sourceId, isMobile, url }) {
   // try {
   let headers = {
      countryproductId: productId || CountryProductIds.HOME,
      sourceId: sourceId || getSourceId(),
      refererUrl: StorageUtils.getDataFromStorage(StorageKeys.PREQUOTE_HREF),
      'x-original-url': getUrl(url),

   };

   const response = await PrequoteService.callRequest(
      URL_CONSTANT.GET_HEADER_LOGO,
      "GET",
      {},
      headers
   );

   if (isMobile) {
      response.data.header = flatContent(response.data.header);
   }
   return response && response.data;
   // } catch (error) {
   //    console.error(
   //       `[getHeaderCallOnCient] error : { name  : ${error?.name} , message : ${error?.message} , apiEndpoint : ${url} }`
   //    );
   //    return null;
   // }
}

export const getJourneyTabs = (countryProductId, productSubTypeId, url) => {
   const config = ENABLE_JOURNEY_TABS[countryProductId];

   if (!config) return null;
   if (config.enableForAll) return config.tabs;
   if (config?.productSubTypeIds?.includes(productSubTypeId)) return config.tabs;
   if (config?.urls?.includes(url)) return config.tabs;

   return null;
};

export const storeMuidInCache = (muid) => {
   storeDataToCache("mobileNumber", muid);
   const altMobileNumber = `375-${muid}`;
   storeDataToCache("altMobileNumber", altMobileNumber);
};
