import React from "react";
import { View, Text } from "react-native";
import { styles } from "./style";

const CustomSwitchButton_v2 = ({
   fieldHeading = "",
   label,
   fieldId,
   fieldIdx,
   attributes = {},
   value = 1,
   error,
   fieldErrors = {},
   onChange,
}) => {
   if (fieldErrors.mobileNumber && !fieldErrors.mobileNumber.isValid) {
      return null;
   }

   return (
      <View style={styles.container}>
         {fieldHeading && (
            <Text style={styles.fieldHeading}>{fieldHeading}</Text>
         )}
         <View style={styles.switchContainer}>
            <Text style={styles.label}>{label}</Text>
         </View>
         {error?.errorMessage && (
            <Text style={styles.errorText}>{error.errorMessage}</Text>
         )}
      </View>
   );
};

export default CustomSwitchButton_v2;
