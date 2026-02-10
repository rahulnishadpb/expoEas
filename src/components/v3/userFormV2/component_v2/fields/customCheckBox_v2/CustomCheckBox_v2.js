//@libraries
import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
//@utils
import { calWidth } from "../../../utils/formHelpers";
import { styles } from "./style";

const CustomCheckBox_v2 = (props) => {
   const {
      fieldHeading = "",
      fieldDescription,
      fieldId,
      fieldIdx,
      attributes = {},
      value = "",
      error,
      onChange = () => null,
      options = [],
   } = props;

   const { width = "100%" } = attributes;
   
   return (
      <View style={[styles.customCheckBox, calWidth(width)]}>
         {fieldHeading && (
            <Text style={styles.customCheckBoxTitle}>
               {fieldHeading}
            </Text>
         )}
         {fieldDescription && <Text style={styles.customCheckBoxDesc}>{fieldDescription}</Text>}
         <CheckBoxes
            style={styles.customCheckBoxBlock}
            options={options}
            value={value}
            onChange={(value) => onChange(value, fieldId, fieldIdx)}
         />
         {error && !error.isValid && <Text style={styles.inputError}>{error?.errorMessage}</Text>}
      </View>
   );
};

function CheckBoxes({ options, value, onChange, style }) {
   const handleCheckBoxChange = (option) => {
      let newValue = [];
      const isCurrentlyChecked = value ? value.findIndex((val) => val?.id === option.id) !== -1 : false;
      
      if (!isCurrentlyChecked) {
         // if none is selected, then remove all other options
         if (option.isNone) newValue = [option];
         else newValue = [...value, option];
      } else {
         newValue = value.filter((val) => val.id !== option.id);
      }
      onChange(newValue);
   };

   return (
      <View style={style}>
         {options.map((option) => {
            const { id, name } = option;
            let isChecked = value ? value.findIndex((val) => val?.id === id) !== -1 : false;
            const isDisabled = value.length === 1 && value[0]?.isNone && value[0]?.id !== id;
            
            return (
               <CheckBox
                  key={id}
                  id={id}
                  name={name}
                  value={isChecked}
                  disabled={isDisabled}
                  onChange={() => !isDisabled && handleCheckBoxChange(option)}
               />
            );
         })}
      </View>
   );
}

function CheckBox({ id, name, value, onChange, disabled }) {
   return (
      <View style={styles.checkBoxWrapper}>
         <TouchableOpacity 
            style={styles.checkBoxContainer}
            onPress={onChange}
            disabled={disabled}
         >
            <View style={[styles.checkBoxBlock, value && styles.checkBoxChecked]} />
            <Text style={[styles.checkBoxText, disabled && styles.labelDisabled]}>
               {name}
            </Text>
         </TouchableOpacity>
      </View>
   );
}

export default CustomCheckBox_v2;
