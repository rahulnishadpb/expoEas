//@library
import React, { useEffect, useRef, useState } from "react";
import { View, Text, TextInput, TouchableOpacity, Animated, Image } from "react-native";
import { SvgUri } from "react-native-svg";
//@utils
import { calWidth, isValueExists } from "../../../utils/formHelpers";
import { styles } from "./style";
import getColors from '../../../../../../utilities/Color';

const Colors = getColors();

const TYPE = {
   MOBILE: "mobile",
   COUNTRY_CODE: "countryCode",
};

const CustomMobile_v2 = ({
   fieldHeading = "",
   label,
   fieldId,
   fieldIdx,
   attributes = {},
   value = "",
   error,
   name = "",
   onChange = () => null,
}) => {
   const {
      type = "text",
      countryCode: _countryCode,
      disabled = false,
      isCountryFixed,
      keyboardType,
      maxlength = 10,
      pattern,
      placeholder = "Mobile Number",
      required = true,
      readOnly = false,
      autoFocus = false,
      width = "100%",
      isSpamTextDisable = false,
      icon = "",
   } = attributes;

   // Disable field if value is already filled
   const isDisabled = disabled || isValueExists(value);

   const isCountryCodeDisable = isCountryFixed;
   const { MOBILE, COUNTRY_CODE } = TYPE;

   /**
    *focus on input field
    */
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

   /**
    * sync central state with local state in case of mismatch
    */

   useEffect(() => {
      if(!!value)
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

   const inputChangeHandler = (text, type) => {
      // Prevent changes if field is disabled
      if (isDisabled) return;
      
      let value = text;
      switch (type) {
         case MOBILE: {
            value = value.replace(/^0+/, "");
            if (value.length <= maxlength) {
               if (pattern === "numeric") value = value.replace(/[^0-9]/g, "");
               value = isValueExists(value) ? parseInt(value) : "";
               setInputvalue(value);
            }
            break;
         }
         case COUNTRY_CODE: {
            // Country code edit feature disabled
            break;
         }
         default:
            break;
      }
   };

   const getInputStyle = () => {
      const baseStyle = [styles.textInput];
      if (isDisabled) {
         baseStyle.push(styles.disabledTextInput);
      }
      return baseStyle;
   };

   const getContainerStyle = () => {
      const baseStyle = [styles.inputContainer];
      
      if (isDisabled) {
         baseStyle.push(styles.disabledContainer);
      } else if (error?.errorMessage) {
         baseStyle.push(styles.errorBorder);
      } else if (isFocused) {
         baseStyle.push(styles.focusedBorder);
      }
      
      return baseStyle;
   };

   const handleClick = () => {
      if (inputRef && inputRef.current) inputRef.current.focus();
   };

   const labelTop = labelPosition.interpolate({
      inputRange: [0, 1],
      outputRange: [15, -10],
   });

   const labelLeft = labelPosition.interpolate({
      inputRange: [0, 1],
      outputRange: isCountryCodeDisable ? [90, 22] : [20, 22],
   });

   const labelFontSize = labelScale.interpolate({
      inputRange: [0, 1],
      outputRange: [14, 14],
   });

   return (
      <View style={[styles.container, calWidth(width)]}>
         {fieldHeading && (
            <Text style={styles.fieldHeading}>{fieldHeading}</Text>
         )}
         <View style={styles.inputWrapper}>
            <TouchableOpacity 
               onPress={handleClick} 
               style={getContainerStyle()} 
               activeOpacity={1}
               pointerEvents="box-none"
            >
               <Animated.Text
                  style={[
                     styles.floatingLabel,
                     {
                        top: labelTop,
                        left: labelLeft,
                        fontSize: labelFontSize,
                        color: error?.errorMessage 
                           ? Colors.RED 
                           : isDisabled 
                              ? Colors.GRAY1
                              : isFocused
                                 ? Colors.BLUE_D1
                                 : Colors.GRAY1,
                        backgroundColor: isDisabled ? Colors.DISABLE_GRAY || "#f5f5f5" : Colors.WHITE,
                     },
                  ]}
                  pointerEvents="none"
               >
                  {label || placeholder}
               </Animated.Text>
               {isCountryCodeDisable && (
                  <>
                     <View style={[styles.countryCodeContainer, isDisabled && styles.disabledCountryCodeContainer]}>
                        {icon && (
                           icon.toLowerCase().endsWith('.svg') ? (
                              <SvgUri 
                                 uri={icon} 
                                 width={18} 
                                 height={18} 
                                 style={styles.countryCodeIcon}
                              />
                           ) : (
                              <Image 
                                 source={{ uri: icon }} 
                                 style={[styles.countryCodeIcon, { width: 18, height: 18 }]}
                                 resizeMode="contain"
                              />
                           )
                        )}
                        <Text style={[styles.countryCodeText, isDisabled && styles.disabledCountryCode]}>
                           {_countryCode || "971"}
                        </Text>
                     </View>
                     <View style={styles.separator} />
                  </>
               )}
               <TextInput
                  ref={inputRef}
                  style={getInputStyle()}
                  value={inputValue.toString()}
                  onChangeText={(text) => inputChangeHandler(text, MOBILE)}
                  placeholder={""}
                  placeholderTextColor="#999"
                  maxLength={maxlength}
                  editable={!isDisabled && !readOnly}
                  keyboardType="numeric"
                  autoFocus={autoFocus}
                  onFocus={() => setIsFocused(true)}
                  onBlur={() => setIsFocused(false)}
               />
            </TouchableOpacity>
         </View>
         {error?.errorMessage && (
            <Text style={styles.errorText}>{error.errorMessage}</Text>
         )}
      </View>
   );
};

export default CustomMobile_v2;
