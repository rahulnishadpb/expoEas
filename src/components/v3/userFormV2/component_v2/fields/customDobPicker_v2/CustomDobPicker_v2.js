//@libraries
import React, { useEffect, useMemo, useState } from "react";
import { View, Text, TextInput, TouchableOpacity, ScrollView } from "react-native";
import dayJs from "../../../../utils/dayJs";
//@customHooks
import useComponentVisible from "../../../hooks/useComponentVisible";
//@constants
import { DATE_DEFAULT_FORMAT } from "../../../utils/constants";
import { MonthNamesShort } from "../../../../utils/constants";
import { calWidth } from "../../../utils/formHelpers";
import { styles } from "./style";

const MIN_DIGIT = 0;
const MAX_DIGIT = 2;
const YEARS = "years";
const MONTHS = "months";
const DAYS = "days";
const YEAR = "year";
const MONTH = "month";
const DAY = "day";
const DATE = "date";

const CustomDobPicker_v2 = (props) => {
   const {
      fieldHeading = "",
      fieldId,
      fieldIdx,
      label,
      attributes = {},
      validations,
      value = "",
      error,
      onChange = () => null,
   } = props;

   const {
      type = "text",
      required = true,
      disabled = false,
      placeholder = "",
      width = "100%",
      autoComplete = "off",
   } = attributes;

   /**
    * custom hook to handle the visibility of the component
    */
   const { ref, isComponentVisible, setIsComponentVisible } = useComponentVisible();

   /**
    * state to store the selected calendric type
    */
   const [selected, setSelected] = useState(null);

   /**
    * state to store the component-level field error
    */
   const [fieldError, setFieldError] = useState("");

   /**
    * state to store the calendric data
    */
   const [calendric, setCalendric] = useState({
      years: [],
      months: [],
      days: [],
      year: "",
      month: "",
      day: "",
   });

   /**
    * state to store the input value
    */
   const [age, setAge] = useState(value || "");

   useEffect(() => {
      value && age === "" && setAge(value);
   }, [value]);

   const {
      max,
      min,
      maxDate,
      minDate,
      errorMessage: _errorMessage,
   } = useMemo(() => {
      const { max, min, errorMessage } =
         validations?.find(({ type, subType }) => type === "range" && subType === "age") || {};
      const maxDate = dayJs().subtract(min, YEAR);
      const minDate = dayJs().subtract(max, YEAR).add(1, DAY);
      return { max, min, maxDate, minDate, errorMessage };
   }, [fieldId, validations]);

   const handleInputChange = (text) => {
      const allDigitsRegex = /^\d+$/;
      let _val = text;
      if (_val && !allDigitsRegex.test(_val)) {
         if (_val.length < age.length) {
            setAge("");
            /**
             * sync the value with the parent component
             */
            onChange("", fieldId, fieldIdx);
         }
         return;
      }
      _val = _val.slice(MIN_DIGIT, MAX_DIGIT);
      setAge(_val);
      if (_val >= min && _val <= max) {
         generateCalendric(_val, { type: YEARS });
         setFieldError("");
      } else {
         setFieldError(_errorMessage);
         setIsComponentVisible(false);
      }
   };

   const generateCalendric = (val, { type }) => {
      switch (type) {
         case YEARS: {
            const ageInYear = dayJs().subtract(val, YEAR).year();
            setCalendric({
               ...calendric,
               years: Array.from({ length: 2 }, (_, i) => {
                  if (ageInYear - i >= minDate.year()) {
                     return {
                        id: ageInYear - i,
                        isActive: true,
                        name: `${ageInYear - i}`,
                     };
                  } else {
                     return {
                        id: ageInYear + i,
                        isActive: true,
                        name: `${ageInYear + i}`,
                     };
                  }
               }),
            });
            setSelected(type);
            break;
         }
         case MONTHS: {
            break;
         }
         case DAYS: {
            break;
         }
         default: {
            console.error("[...generateCalendric] unknown type", type);
         }
      }

      setIsComponentVisible(true);
   };

   /**
    * Checks if the given index is within the allowed range based on the type and value.
    */
   const isInbound = (idx, type, val) => {
      switch (type) {
         case YEARS: {
            if (val === maxDate.year()) {
               return idx <= maxDate.month();
            } else if (val === minDate.year()) {
               return idx >= minDate.month();
            } else return true;
         }
         case MONTHS: {
            if (val === maxDate.month() && calendric.year.id === maxDate.year()) {
               return idx <= maxDate.date();
            } else if (val === minDate.month() && calendric.year.id === minDate.year()) {
               return idx >= minDate.date();
            } else return true;
         }
         case DAYS: {
            return true;
         }
         default: {
            console.error("[...isInbound] unknown type", type);
            return false;
         }
      }
   };

   /**
    * Handles the selection of a value in the date of birth picker.
    */
   const handleSelect = (val, { type }) => {
      switch (type) {
         case YEARS: {
            setCalendric({
               ...calendric,
               months: Array.from({ length: 12 }, (_, i) => {
                  return {
                     isActive: isInbound(i, type, val.id),
                     name: MonthNamesShort[i],
                     id: i++,
                  };
               }),
               year: val,
            });
            setSelected(MONTHS);
            break;
         }
         case MONTHS: {
            const daysInMonth = dayJs()
               .set(YEAR, calendric.year.id)
               .set(MONTH, val.id)
               .set(DATE, 1)
               .daysInMonth();

            setCalendric({
               ...calendric,
               month: val,
               days: Array.from({ length: daysInMonth }, (_, i) => {
                  return {
                     isActive: isInbound(i + 1, type, val.id),
                     id: i + 1,
                     name: i + 1,
                  };
               }),
            });
            setSelected(DAYS);
            break;
         }
         case DAYS: {
            setCalendric({
               ...calendric,
               day: val,
            });
            setSelected("");
            setIsComponentVisible(false);
            const dob = dayJs()
               .set(YEAR, calendric.year.id)
               .set(MONTH, calendric.month.id)
               .set(DATE, val.id)
               .format(DATE_DEFAULT_FORMAT);
            setAge(dob);
            /**
             * sync the value with the parent component
             */
            onChange(dob, fieldId, fieldIdx);
            break;
         }
         default: {
            console.log("default");
         }
      }
   };

   const currentAge = () => {
      let currDate = dayJs();
      const diff = currDate.diff(dayJs(age, DATE_DEFAULT_FORMAT), "year");
      return diff ? diff + " " + "years" : "years";
   };

   const getInputStyle = () => {
      if (error?.errorMessage) {
         return [styles.textInput, styles.errorBorder];
      } else if (!error?.errorMessage && value) {
         return [styles.textInput, styles.successBorder];
      }
      return styles.textInput;
   };

   const getSelectionTitle = () => {
      if (selected === YEARS) return "Select Birth Year";
      if (selected === MONTHS) return "Select Birth Month";
      if (selected === DAYS) return "Select Birth Date";
      return "Select Birth Date";
   };

   return (
      <View style={[styles.customDobPickerAgeFc, calWidth(width)]}>
         {fieldHeading && (
            <Text style={styles.customDobPickerTitle}>{fieldHeading}</Text>
         )}
         
         <View style={styles.inputContainer}>
            <TextInput
               style={getInputStyle()}
               value={age}
               onChangeText={handleInputChange}
               editable={!disabled}
               placeholder={placeholder || ""}
               keyboardType="numeric"
               maxLength={MAX_DIGIT}
            />
            <View style={styles.ageYearBadge}>
               <Text style={styles.ageYearText}>{currentAge()}</Text>
            </View>
            
            {((error && !error.isValid) || fieldError) && (
               <Text style={styles.calendarError}>
                  {fieldError || error?.errorMessage}
               </Text>
            )}
         </View>

         {isComponentVisible && selected && (
            <View style={styles.dropdownContainer}>
               <View style={styles.ageBox}>
                  <View style={styles.ageBoxHead}>
                     <Text style={styles.ageBoxHeadText}>{getSelectionTitle()}</Text>
                  </View>
                  
                  <ScrollView style={styles.ageBoxBody} nestedScrollEnabled={true}>
                     <View style={styles.optionsGrid}>
                        {calendric[selected].map((item) => (
                           <TouchableOpacity
                              key={item.id}
                              style={[
                                 styles.optionButton,
                                 !item.isActive && styles.disabledOption
                              ]}
                              onPress={() => handleSelect(item, { type: selected })}
                              disabled={!item.isActive}
                           >
                              <Text style={[
                                 styles.optionText,
                                 !item.isActive && styles.disabledOptionText
                              ]}>
                                 {item.name}
                              </Text>
                           </TouchableOpacity>
                        ))}
                     </View>
                  </ScrollView>
               </View>
            </View>
         )}
      </View>
   );
};

export default CustomDobPicker_v2;
