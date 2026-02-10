/**
 * @author Rahul Nishad
 * @component UserFormProvider
 * @file contains userform-central-state setup
 * @note : for debugging , use :  ⬇️ React Context DevTool Extension
 * @ref : https://github.com/deeppatel234/react-context-devtool
 */

//@library
import React, { useReducer } from "react";
import { useSelector } from "react-redux";
//@reducer
import { reducer } from "../reducer/userFormReducer";
//@utils
import { CountryProductIds, PAGE_TYPE_IDS, PRODUCT_SUB_TYPE_IDS, ReducerConstant } from "../../utils/constants";
import { isConstraintFulfill_v2 } from "../utils/formHelpers";
import StorageUtils from "../../../../utilities/StorageUtils";
import StorageKeys from "../../../../utilities/keys/StorageKeys";

/**
 * @context
 */
export const UserFormContext = React.createContext({}); // @IMMUTABLE_CONTEXT
export const UserFormStaticContext = React.createContext(defaultValues); //  @MUTABLE_CONTEXT

//@immutable_varaibles
const defaultValues = {
   preFetchedFormJson: {},
};

const initialState = ({ formJson, ...rest }) => {
   const _state = {
      /**
       * formJson : contains the form structure
       */
      form: [{ ...formJson }],
      /**
       * steps : contains the steps of the form
       */
      steps: formJson.steps || [] /* ref : carJryForm type 10 */,
      isFieldsSummaryDisabled:
         formJson.isFieldsSummaryDisabled ||
         false /* By default, fields summary is enabled , ref : carJryForm type 12 */,
      isSingleForm: formJson.isSingleForm || false,
      /**
       * activeFormIdx : active form index
       */
      activeFormIdx: 0,
      /**
       * activeScreenIdx : active screen index
       */
      activeScreenIdx: 0,
      /**
       *
       * fieldValues : contains the field values
       */
      fieldValues: {
         name: StorageUtils.getDataFromStorage(StorageKeys.USER_NAME) || '',
         mobileNumber: StorageUtils.getDataFromStorage(StorageKeys.PHONE_NUMBER) || '',
         altMobileNumber: StorageUtils.getDataFromStorage(StorageKeys.PHONE_NUMBER) || ''
      },
      /**
       * fieldErrors : contains the field errors
       */
      fieldErrors: {},
      /**
       * isLoading : contains the central-form-loading state
       */
      isLoading: false,
      /**
       *  @deperecated : remove this
       */
      prevUserClickState: "",
      /**
       * otpPopup
       */
      otpPopup: {
         isOpen: false,
         otp: "",
         inValidOtp: false,
         message: "",
      },
      error: "",
      features: formJson.features || null,
      dynamicKeys: formJson.dynamicKeys,
      /**
       * Journey lead generation Source
       */
      leadSource: "",
      homeVisitThankYouScreen: {
         isVisible: false,
         redirectUrl: ''
      },
      ...rest,
   };

   /**
    * ref : carJryForm type 15
    *
    */
   if (formJson.isOffer) {
      _state.isOffer = formJson.isOffer || {};
   }

   const activeForm = _state.form[_state.activeFormIdx];
   const activeScreen = activeForm?.screen?.[_state.activeScreenIdx];
   const fields = activeScreen?.fields;

   /**
    * Handle constraintField.
    * @info here we are checking isConstraintFulfill for all fields of first screen
    * @note we create shallow copies to avoid mutating frozen objects.
    */
   if (fields && fields.length > 0) {
      const updatedFields = fields.map((field) => {
         const updatedField = { ...field };
         updatedField.isConstraintFulfill = isConstraintFulfill_v2(updatedField, _state);
         // Initialize field.value from fieldValues if fieldId matches and value exists
         if (updatedField.fieldId && _state.fieldValues[updatedField.fieldId] !== undefined) {
            updatedField.value = _state.fieldValues[updatedField.fieldId];
         }
         return updatedField;
      });
      // Clone the screen array and the active screen to avoid mutating frozen objects
      const updatedScreen = { ...activeScreen, fields: updatedFields };
      const updatedScreens = [...activeForm.screen];
      updatedScreens[_state.activeScreenIdx] = updatedScreen;
      _state.form[_state.activeFormIdx] = { ...activeForm, screen: updatedScreens };
   }

   return _state;
};

const UserFormProvider = (props) => {
   const { jsonData = {}, isMobile, url = '', queryParams = {} } = useSelector(
      (state) => state[props.reducer || ReducerConstant.ROUTE_REDUCER]
   );
   const { CAR_INSURANCE, TRAVEL_INSURENCE } = CountryProductIds;

   // Safely access metaData with fallbacks
   const metaData = jsonData?.metaData || {};
   const activeCountryProductId = props.activeFormType || metaData.countryProductId || CAR_INSURANCE;
   const pageTypeId = metaData.pageTypeId || null;

   const [state, dispatch] = useReducer(
      reducer,
      {
         formJson: props.userForm || jsonData.userForm,
         productId: activeCountryProductId,
         queryParams,
         toggleUserPopup,
         onshowSeoContent,
         pageTypeId
      },
      initialState
   );

   const staticContextValue = {
      preFetchedFormJson: props.userForm || jsonData.userForm,
      productId: activeCountryProductId,
      productSubTypeId: metaData.productSubTypeId || "",
      jsonData,
      isMobile,
      url,
      isCar: activeCountryProductId === CAR_INSURANCE,
      isTravel: activeCountryProductId === TRAVEL_INSURENCE,
      isHealth: activeCountryProductId === CountryProductIds.HEALTH_INSURANCE,
      isMarketingPage: url ? (url.includes("/apply/") || url.includes("/buy-insurance/")) : false,
      isTerm: activeCountryProductId === CountryProductIds.TERM_INSURANCE,
      isHomeVisit : pageTypeId === PAGE_TYPE_IDS.HOME_VISIT
   };

   if (staticContextValue.productSubTypeId) {
      staticContextValue.isLife =
         staticContextValue.productSubTypeId === PRODUCT_SUB_TYPE_IDS.LIFE_INSURANCE;
      staticContextValue.isCriticalIllness =
         staticContextValue.productSubTypeId === PRODUCT_SUB_TYPE_IDS.CRITICAL_ILLNESS;
   }

   const contextValue = {
      state,
      dispatch,
   };

   function toggleUserPopup() {
      props.toggleUserPopup(false);
   }

   function onshowSeoContent(isShow) {
      props.onshowSeoContent(isShow);
   }

   return (
      <UserFormStaticContext.Provider value={staticContextValue} displayName="userForm_v2_static">
         {/*  UserFormStaticContext - @IMMUTABLE_CONTEXT */}
         <UserFormContext.Provider value={contextValue} displayName="userForm_v2">
            {/* UserFormContext - @MUTABLE_CONTEXT */}
            {props.children}
         </UserFormContext.Provider>
      </UserFormStaticContext.Provider>
   );
};

export default UserFormProvider;
