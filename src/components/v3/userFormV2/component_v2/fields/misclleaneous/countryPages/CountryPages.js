//@library
import React, { useEffect } from "react";
import { View, Text, TouchableOpacity } from "react-native";
//@utils
import { calWidth } from "../../../../utils/formHelpers";
import { SET_TYPE } from "../../../../utils/constants";
import { styles } from "./style";

const CountryPages = (props) => {
   const {
      fieldHeading = "",
      fieldId,
      fieldIdx,
      attributes = {},
      value = undefined,
      error,
      options = [],
      onChange = () => null,
   } = props;

   const { width = "100%", defaultValue } = attributes;
   const { VALUE, SUBMIT, SET_DEPENDENT, UNSET_DEPENDENT } = SET_TYPE;

   useEffect(() => {
      onChange(defaultValue, fieldId, fieldIdx, VALUE);
      onChange([options[1]], fieldId, fieldIdx, SET_DEPENDENT);
   }, []);

   const handleClick = (e, type) => {
      if (e && e.stopPropagation) e.stopPropagation();
      onChange(defaultValue, fieldId, fieldIdx, type);
   };

   return (
      <View style={[calWidth(width), styles.countryPages]}>
         {fieldHeading && (
            <Text style={styles.selectTitle}>{fieldHeading}</Text>
         )}
         <View style={styles.destPickDropContainer}>
            {options.map((option, idx) => {
               const isLast = idx === options.length - 1;
               const isFirst = idx === 0;
               return (
                  <TouchableOpacity
                     style={[
                        styles.nameInputFld,
                        isFirst && styles.disableLbl
                     ]}
                     onPress={(e) => isLast ? handleClick(e, SUBMIT) : null}
                     key={idx}
                     disabled={isFirst}
                  >
                     <Text style={[
                        styles.optionText,
                        isFirst && styles.disabledText
                     ]}>
                        {option.name}
                     </Text>
                     {isLast && (
                        <TouchableOpacity
                           style={styles.clsBtnInp}
                           onPress={(e) => handleClick(e, UNSET_DEPENDENT)}
                        >
                           <Text style={styles.clsBtnInpText}>+</Text>
                        </TouchableOpacity>
                     )}
                  </TouchableOpacity>
               );
            })}
         </View>
         {error && !error.isValid && (
            <Text style={styles.inputError}>{error?.errorMessage}</Text>
         )}
      </View>
   );
};

export default CountryPages;
