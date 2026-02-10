/**
 * @author Rahul Nishad
 * @component Next
 */
//@library
import React from "react";
import { TouchableOpacity, Text, View } from "react-native";
import MaterialIcons from "react-native-vector-icons/MaterialIcons";
//@custom-hooks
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
import { styles } from "./style";
import { useNavigation } from "@react-navigation/native";

const Next = (props) => {
   const {
      btnText = "Next",
   } = props;

   const {
      state,
      userFormContextActions: { userForm },
   } = useUserFormContext();

   const activeScreen = getActiveScreen(state) || {};
   const navigation = useNavigation();

   const { isLoading } = state;

   const nextClickHandler = () => {
      // check validation
      if (isLoading) return;
      const isScreenValid = validateScreen(state, userForm);
      if (!isScreenValid) return;

      const payload = {};
      for (const field of activeScreen.fields) {
         const { fieldId, value, error } = field || {};
         if (value && fieldId !== "altMobileNumber") payload[fieldId] = value;
      }

      if (payload.termAndCondition) {
         delete payload.termAndCondition;
      }


      if (payload.email || payload.mobileNumber) {
         // captureWebEngageEvent({ //TODO RAHUL WEBENGAGE
         //    event: EVENTS.LEAD_SUBMITTED,
         //    productId: state.productId,
         //    url: "mobile-app", // React Native doesn't have window.location
         //    ...payload,
         // });
      }
      nextScreen(state, userForm, navigation);
   };

   return (
      <TouchableOpacity 
         style={[styles.btnNext]} 
         disabled={isLoading} 
         onPress={nextClickHandler}
      >
         <Text style={styles.btnText}>{btnText}</Text>
         <MaterialIcons name="arrow-forward" size={26} color="#0065ff" />
      </TouchableOpacity>
   );
};

export default Next;
