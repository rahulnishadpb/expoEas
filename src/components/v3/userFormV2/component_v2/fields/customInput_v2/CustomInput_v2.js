//@library
import React, { useState, useEffect, useRef } from "react";
import { View, Text, TextInput, TouchableOpacity, Animated } from "react-native";
//@utils
import { calWidth } from "../../../utils/formHelpers";
import { styles } from "./style";
import getColors from '../../../../../../utilities/Color';

const Colors = getColors();

const FORBIDDEN_CHARS = ["e", "E", "+", "-", "."];

const EMAIL_FORBIDDEN_CHARS = ["*"];

const EMAIL_FORBIDDEN_CHARS_REGEX = new RegExp("[*]", "g");

const formatVal = (type, value) => {
   if (type === "number" && typeof value === "string" && value !== "") {
      return Number(value.replace(/[^0-9]/g, ""));
   }
   if (type === "email" && value !== "") {
      // Remove forbidden characters for email
      return value.replace(EMAIL_FORBIDDEN_CHARS_REGEX, "");
   }
   return value;
};

const CustomInput_v2 = ({
   fieldHeading = "",
   label,
   fieldId,
   fieldIdx,
   attributes = {},
   value = "",
   error,
   name = "",
   onChange,
   info = "",
}) => {
   const {
      type = "text",
      placeholder = "",
      required = false,
      maxLength = 70,
      readOnly = false,
      disabled = false,
      width = "100%",
      icon = "",
   } = attributes;

   const inputRef = useRef(null);

   /**
    * restrict central-sync process for firstRender
    */
   const firstRender = useRef(false);
   /**
    * @note A component-state flow has been added to enable delayed synchronization** with the central state.
    */
   const [inputValue, setInputvalue] = useState(value);
   const [isFocused, setIsFocused] = useState(false);

   // Animation values for Material UI style label
   const labelPosition = useRef(new Animated.Value(value ? 1 : 0)).current;
   const labelScale = useRef(new Animated.Value(value ? 1 : 0)).current;

   useEffect(() => {
      if (!!value)
         onChange(value, fieldId, fieldIdx);
   }, []);

   useEffect(() => {
      if (value !== inputValue) {
         setInputvalue(value);
      }
   }, [value]);

   // Animate label when input has value or is focused
   useEffect(() => {
      const shouldFloat = isFocused || inputValue;
      Animated.parallel([
         Animated.timing(labelPosition, {
            toValue: shouldFloat ? 1 : 0,
            duration: 200,
            useNativeDriver: false,
         }),
         Animated.timing(labelScale, {
            toValue: shouldFloat ? 1 : 0,
            duration: 200,
            useNativeDriver: false,
         }),
      ]).start();
   }, [isFocused, inputValue]);

   useEffect(() => {
      let timer;
      if (firstRender && firstRender.current) {
         /**
          * @usecase : debounce central state sync.
          */
         timer = setTimeout(() => {
            onChange(inputValue, fieldId, fieldIdx);
         }, 400);
      }
      firstRender.current = true;
      return () => {
         clearTimeout(timer);
      };
   }, [inputValue]);

   const handleClick = () => {
      if (inputRef && inputRef.current) inputRef.current.focus();
   };

   const _onChange = (text) => {
      setInputvalue(formatVal(type, text));
   };

   const getInputStyle = () => {
      const baseStyle = [styles.textInput];

      if (error?.errorMessage) {
         baseStyle.push(styles.errorBorder);
      } else if (isFocused) {
         baseStyle.push(styles.textInputFocused);
      }

      return baseStyle;
   };

   const labelTop = labelPosition.interpolate({
      inputRange: [0, 1],
      outputRange: [22, -6],
   });

   const labelLeft = labelPosition.interpolate({
      inputRange: [0, 1],
      outputRange: [15, 15],
   });

   const labelFontSize = labelScale.interpolate({
      inputRange: [0, 1],
      outputRange: [14, 14],
   });

   return (
      <View style={[styles.fieldControl, calWidth(width)]}>
         {fieldHeading && (
            <View style={styles.selectTitle}>
               <Text style={styles.fieldHeading}>{fieldHeading}</Text>
            </View>
         )}
         <View style={styles.inputWrapper}>
            <TouchableOpacity
               onPress={handleClick}
               style={styles.inputContainer}
               activeOpacity={1}
               pointerEvents="box-none"
            >
               {label && <Animated.Text
                  style={[
                     styles.floatingLabel,
                     {
                        top: labelTop,
                        left: labelLeft,
                        fontSize: labelFontSize,
                        color: error?.errorMessage
                           ? Colors.RED
                           : isFocused
                              ? Colors.BLUE_D1
                              : Colors.GRAY1,
                     },
                  ]}
                  pointerEvents="none"
               >
                  {label}
               </Animated.Text>
               }
               <TextInput
                  ref={inputRef}
                  style={getInputStyle()}
                  value={inputValue}
                  onChangeText={_onChange}
                  placeholder={""}
                  placeholderTextColor="#999"
                  maxLength={maxLength}
                  editable={!disabled && !readOnly}
                  keyboardType={type === "number" ? "numeric" : "default"}
                  autoCapitalize={type === "email" ? "none" : "sentences"}
                  onFocus={() => setIsFocused(true)}
                  onBlur={() => setIsFocused(false)}
               />
            </TouchableOpacity>
         </View>
         {error?.errorMessage && (
            <Text style={styles.errorText}>{error.errorMessage}</Text>
         )}
         {/* {info && <Text style={styles.infoText}>{info}</Text>} */}
      </View>
   );
};

export default CustomInput_v2;
