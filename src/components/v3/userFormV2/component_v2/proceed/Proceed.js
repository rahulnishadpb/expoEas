/**
 * @author Rahul Nishad
 * @component Proceed
 */
//@libary
import React from "react";
import { View, TouchableOpacity, Text } from "react-native";
//@custom_hooks
import useUserFormContext from "../../hooks/useUserFormContext";
//@utils
import {
   captureGTMEvent,
   captureWebEngageEvent,
   getActiveForm,
   getActiveScreen,
   nextScreen,
   validateScreen,
} from "../../utils/formHelpers";
import { EVENTS } from "../../utils/constants";
import useUserFormStaticContext from "../../hooks/useUserFormStaticContext";
import { styles } from "./style";
import { useNavigation } from "@react-navigation/native";
import { CountryProductIds } from "../../utils/constants";

const Proceed = ({ type}) => {
   const {
      state,
      userFormContextActions: { userForm },
   } = useUserFormContext();

   const { isMarketingPage } = useUserFormStaticContext();

   const navigation = useNavigation();

   const activeForm = getActiveForm(state) || {};
   const activeScreen = getActiveScreen(state) || {};
   const { label = "" } = activeForm?.nextButton || {};
   const { isLoading, productId } = state;

   const proceedClickHandler = () => {
      if (isLoading) return;
      const isScreenValid = validateScreen(state, userForm); // important step
      if (!isScreenValid) return;

      const payload = {};
      for (const field of activeScreen.fields) {
         const { fieldId, value, error } = field || {};
         if (value && fieldId !== "altMobileNumber") {
            payload[fieldId] = value;
         }
      }
      if (payload.termAndCondition) {
         delete payload.termAndCondition;
      }


      if (payload.email || payload.mobileNumber) {
         captureGTMEvent({
            event: EVENTS.JOURNEY_TRACKING,
            action: activeScreen.screenHeading || "Please Fill Your Contact Details",
            label: "submitted",
            url: "mobile-app", // React Native doesn't have window.location
            productId,
         });

         captureWebEngageEvent({
            event: EVENTS.LEAD_SUBMITTED,
            url: "mobile-app", // React Native doesn't have window.location
            productId,
            ...payload,
         });
      }
      nextScreen(state, userForm, navigation); // revisit
   };

   function isActiveScreenValid() {
      for (const field of activeScreen.fields) {
         const { value } = field || {};
         if (!value) return false;
      }
      return true;
   }

   const buttonText = activeScreen.proceedBtnLabel 
   ? activeScreen.proceedBtnLabel || label || "Proceed"
      : activeScreen.secondaryProceedBtnLabel || label || "Proceed"


   function getBtnStyle() {
      switch(type){
         case 'carScreen1' : return {
            container: styles.carBtnPrimary,
            btnText: styles.carBtnText
         }
         case 'healthScreen1' : return {
            container: styles.healthBtnPrimary,
            btnText: styles.btnText
         }
         default: return {
            container: styles.btnPrimary,
            btnText: styles.btnText
         }
      }
   }

   return (
      <View style={styles.buttonSection}>
         <TouchableOpacity
            style={getBtnStyle().container}
            onPress={proceedClickHandler}
            disabled={state.isLoading}
         >
            <Text style={getBtnStyle().btnText}>{buttonText}</Text>
         </TouchableOpacity>
      </View>
   );
};

export default Proceed;
