//@library
import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import MaterialIcons from "react-native-vector-icons/MaterialIcons";
//@utils
import { calWidth } from "../../../utils/formHelpers";
import { styles } from "./style";
import ParseHTML from "../../../common/parseHtml/ParseHTML";
import getColors from '../../../../../../utilities/Color';

const Colors = getColors();

const CustomViewMoreCheckbox_v2 = ({
   label,
   attributes = {},
   fieldErrors = {},
   value,
   onChange,
   fieldId,
   fieldIdx,
   error,
}) => {
   const {
      required,
      disabled = false,
      width = "100%",
      showCheckBox = false,
      type = "checkbox",
      readOnly = false,
   } = attributes;

   const _onChange = () => {
      /**
       * for unchecked value will be null for required field
       */
      const _val = required ? !value || null : !value;
      onChange(_val, fieldId, fieldIdx);
   };

   const isError = (error  && !error.isValid);

   return (
      <View style={[calWidth(width), styles.customViewMoreCheckbox]}>
         <TouchableOpacity 
            style={[styles.checkingSection, isError && styles.checkboxError]}
            onPress={_onChange}
            disabled={disabled || readOnly}
         >
            {showCheckBox && (
               <View style={styles.cutomeNoteField}>
                  <View style={[styles.checkbox, value && styles.checkboxChecked]}>
                     {value && (
                        <MaterialIcons 
                           name="check" 
                           size={16} 
                           color={Colors.WHITE} 
                        />
                     )}
                  </View>
                  <View style={styles.noteFieldSize}/>
               </View>
            )}
            <View style={styles.customeNote}>
               <ParseHTML 
                  htmlContent={label} 
                  baseFontStyle={{ fontSize: 12, lineHeight: 18, color: Colors.BLACK, textAlign: 'left' }}
                  tagsStyles={{
                     p: { fontSize: 12, lineHeight: 18, textAlign: 'left' },
                     div: { fontSize: 12, lineHeight: 18, textAlign: 'left' },
                     body: { fontSize: 12, lineHeight: 18, textAlign: 'left' },
                  }}
               />
            </View>
         </TouchableOpacity>
      </View>
   );
};

export default CustomViewMoreCheckbox_v2;
