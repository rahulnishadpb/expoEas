//@library
import React, { useMemo, useRef, useState, useEffect } from "react";
import { View, Text, TextInput, TouchableOpacity, Image, StyleSheet, Modal, Pressable, Dimensions, Animated, Platform, StatusBar } from "react-native";
import { SvgUri } from "react-native-svg";
// import moment from "moment";
import dayJs from "../../../../utils/dayJs";
//@utils
import { getDateByDateType } from "../../../utils/formHelpers";
import { DATE, DATE_DEFAULT_FORMAT } from "../../../utils/constants";
//@components
import useComponentVisible from "../../../hooks/useComponentVisible";
import CustomCalendarView from "./calendarView/CustomCalendarView";
import getColors from '../../../../../../utilities/Color';

const Colors = getColors();

const { width: screenWidth } = Dimensions.get("window");
const STATUS_BAR_HEIGHT = Platform.OS === 'android' ? StatusBar.currentHeight || 0 : 0;

const CustomDate_v2 = ({
   fieldHeading = "",
   fieldId,
   fieldIdx,
   label,
   attributes = {},
   validations,
   value = "",
   error,
   onChange = () => null,
}) => {
   const {
      type = "text",
      required = true,
      disabled = false,
      placeholder = DATE_DEFAULT_FORMAT,
      width = "100%",
      showTotalAge = false,
      showDate = [],
      defaultAge = "",
      icon = "",
   } = attributes;

   const { ref, isComponentVisible, setIsComponentVisible } = useComponentVisible(false);
   const inputRef = useRef(null);
   const [inputLayout, setInputLayout] = useState({ x: 0, y: 0, width: 0, height: 0 });
   const wrapperRef = useRef(null);
   
   // Animation values for Material UI style label
   const labelPosition = useRef(new Animated.Value(value ? 1 : 0)).current;
   const labelScale = useRef(new Animated.Value(value ? 1 : 0)).current;

   /**
    * Memoized function to get the current age
    * @returns {string} - Current Age in Y or M or D Format
    */
   const currentAge = useMemo(() => getCurrentAgeinYMDFormat(), [value]);

   /**
    * Memoized function to get the min and max date
    */
   const {
      maxDate = null,
      minDate = null,
      _defaultAge,
   } = useMemo(() => getMinMaxDate(validations), []);

   // Animate label when input has value or calendar is visible
   useEffect(() => {
      const shouldFloat = isComponentVisible || value;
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
   }, [isComponentVisible, value]);

   /**
    *
    * @returns {string} - Current Age in Y or M or D Format
    */
   function getCurrentAgeinYMDFormat() {
      let currDate = dayJs();
      let selectedDate = dayJs(value, DATE_DEFAULT_FORMAT);
      const diffYear = currDate.diff(selectedDate, "year");
      if (diffYear <= 0) {
         const diffMonth = currDate.diff(selectedDate, "month");
         const diffDay = currDate.diff(selectedDate, "day");
         if (diffMonth <= 0) {
            return diffDay ? diffDay + " " + "days" : "0 day";
         } else {
            return diffMonth ? diffMonth + " " + "months" : "0 month";
         }
      } else return diffYear ? diffYear + " " + "years" : "0 year";
   }

   /**
    * todo : Refactor the code
    */
   const inputChangeHandler = (text) => {
      function setValue(regex, _value) {
         if (regex.test(_value)) {
            if (value.length < _value.length) {
               if (_value.length == 1) {
                  if (parseInt(_value) > 3) _value = "0" + _value + "/";
               }
               if (_value.length == 2) {
                  if (parseInt(_value) > 31) _value = "0" + (parseInt(_value) % 10) + "/";
                  else _value = _value + "/";
               }
               if (_value.length == 4) {
                  const splitVal = _value.split("/");
                  if (splitVal.length >= 2 && parseInt(splitVal[1]) > 1)
                     _value = splitVal.join("/0");
               }
               if (_value.length == 5) {
                  const splitVal = _value.split("/");
                  if (splitVal.length >= 2 && parseInt(splitVal[1]) > 12)
                     _value = splitVal[0] + "/0" + (splitVal[1] % 10) + "/";
                  else _value = _value + "/";
               }
            }
            onChange(_value, fieldId, fieldIdx);
         }
      }

      if (text.length <= 2) {
         const regex = /^\d*$/;
         setValue(regex, text);
      } else if (text.length == 3) {
         const regex = /^\d{2}\/$/;
         setValue(regex, text);
      } else if (text.length > 3 && text.length <= 5) {
         const regex = /^\d{2}\/\d{1,2}$/;
         setValue(regex, text);
      } else if (text.length == 6) {
         const regex = /^\d{2}\/\d{2}\/$/;
         setValue(regex, text);
      } else if (text.length > 6 && text.length <= 10) {
         const regex = /^\d{2}\/\d{2}\/\d{1,4}$/;
         setValue(regex, text);
      }
   };

   const dateChangehandler = (date) => {
      onChange(date, fieldId, fieldIdx);
      setIsComponentVisible(false);
   };

   const dateSelectHandler = (dateOf) => {
      let date;
      if (dateOf === DATE.TODAY) {
         date = dayJs().format(DATE_DEFAULT_FORMAT);
      }
      if (dateOf === DATE.TOMMORROW) {
         date = dayJs().add(1, "days");
         date = date.format(DATE_DEFAULT_FORMAT);
      }
      onChange(date, fieldId, fieldIdx);
      isComponentVisible && setIsComponentVisible(false);
   };

   function getMinMaxDate(validations = []) {
      const { min, max, minDate, maxDate, minDateType, maxDateType, subType } =
         validations?.find((validation = {}) => validation.type === "range") || {};

      let _maxDate, _minDate, _min, _max;

      let _defaultAge = defaultAge ? dayJs().subtract(defaultAge, "year").toDate() : new Date();

      if (subType === "age") {
         _max = dayJs().subtract(min, "year").toDate();
         _min = dayJs().subtract(max, "year").add(1, "day").toDate();
      } else if (subType === "date") {
         if (min === "CURRENT_DATE") _min = dayJs().format(DATE_DEFAULT_FORMAT);
         if (max === "CURRENT_DATE") _max = dayJs().format(DATE_DEFAULT_FORMAT);

         if (minDate) {
            _minDate = getDateByDateType(minDateType, minDate);
            _minDate = dayJs(_minDate, DATE_DEFAULT_FORMAT).toDate();
         }
         if (maxDate) {
            _maxDate = getDateByDateType(maxDateType, maxDate);
            _maxDate = dayJs(_maxDate, DATE_DEFAULT_FORMAT).toDate();
         }
         if (min && min !== "CURRENT_DATE") {
            _min = dayJs(min, DATE_DEFAULT_FORMAT, true)?.isValid()
               ? dayJs(min, DATE_DEFAULT_FORMAT).toDate()
               : null;
         }
         if (max && max !== "CURRENT_DATE") {
            _max = dayJs(max, DATE_DEFAULT_FORMAT, true)?.isValid()
               ? dayJs(max, DATE_DEFAULT_FORMAT).toDate()
               : null;
         }
      }

      return { maxDate: _max || _maxDate, minDate: _min || _minDate, _defaultAge };
   }

   function ShowDate({ showDate }) {
      return (
         <View style={styles.sectionWeeks}>
            {showDate.map((date) => {
               if (date in DATE) {
                  let _date;
                  if (date === "TODAY") {
                     _date = dayJs().format(DATE_DEFAULT_FORMAT);
                  }

                  if (date === "TOMMORROW") {
                     _date = dayJs().add(1, "days");
                     _date = _date.format(DATE_DEFAULT_FORMAT);
                  }

                  const isSelected = value === _date;

                  return (
                     <TouchableOpacity
                        key={_date}
                        style={[
                           styles.btnToday,
                           isSelected && styles.btnTodaySelected,
                        ]}
                        onPress={() => dateSelectHandler(DATE[date])}
                     >
                        <Text style={styles.btnTodayText}>{DATE[date]}</Text>
                        {_date && <Text style={styles.btnTodayDate}>{_date}</Text>}
                     </TouchableOpacity>
                  );
               }
            })}
         </View>
      );
   }

   const getInputStyle = () => {
      const baseStyle = [styles.textInput];
      
      // Active state styling (when calendar is visible)
      if (isComponentVisible) {
         baseStyle.push(styles.textInputActive);
      }
      
      // Error state styling
      if (error?.errorMessage) {
         baseStyle.push(styles.errorBorder);
      } 
      // Success state styling (when value exists and no error)
      else if (!error?.errorMessage && value) {
         baseStyle.push(styles.successBorder);
      }
      
      return baseStyle;
   };

   // Capture layout on mount and when layout changes
   const handleWrapperLayout = () => {
      if (wrapperRef.current) {
         wrapperRef.current.measureInWindow((x, y, width, height) => {
            if (x !== undefined && y !== undefined) {
               console.log('Layout captured:', { x, y, width, height });
               setInputLayout({ x, y, width, height });
            }
         });
      }
   };

   // Handle input focus - show calendar (active state)
   const handleInputFocus = () => {
      // Re-measure before showing to ensure latest position
      if (wrapperRef.current) {
         wrapperRef.current.measureInWindow((x, y, width, height) => {
            console.log('Measured position on focus:', { x, y, width, height });
            if (x !== undefined && y !== undefined) {
               setInputLayout({ x, y, width, height });
            }
            setIsComponentVisible(true);
         });
      } else {
         setIsComponentVisible(true);
      }
      // Blur the input to prevent keyboard from showing
      if (inputRef.current) {
         inputRef.current.blur();
      }
   };

   // Handle input blur - optionally hide calendar if needed
   const handleInputBlur = () => {
      // Don't hide calendar on blur, let date selection handle it
      // This prevents calendar from closing when clicking on it
   };


   return (
      <>
         <View style={[styles.fieldControl]}>
            {fieldHeading && (
               <View style={styles.selectTitle}>
                  <Text style={styles.fieldHeading}>{fieldHeading}</Text>
               </View>
            )}
            {showDate?.length > 0 && <ShowDate showDate={showDate} />}
            {icon ? (
               <Image
                  source={{ uri: icon }}
                  style={styles.inputIcon}
                  resizeMode="contain"
               />
            ) : null}
            <View 
               style={styles.inputWrapper} 
               ref={wrapperRef}
               onLayout={handleWrapperLayout}
            >
               <TouchableOpacity
                  onPress={() => {
                     if (!isComponentVisible) {
                        // Measure the input position before showing calendar
                        if (wrapperRef.current) {
                           wrapperRef.current.measureInWindow((x, y, width, height) => {
                              console.log('Measured position (touchable):', { x, y, width, height });
                              if (x !== undefined && y !== undefined) {
                                 setInputLayout({ x, y, width, height });
                              }
                              setIsComponentVisible(true);
                           });
                        } else {
                           setIsComponentVisible(true);
                        }
                     }
                  }}
                  activeOpacity={1}
                  style={styles.inputTouchable}
               >
                  <Animated.Text
                     style={[
                        styles.floatingLabel,
                        {
                           top: labelPosition.interpolate({
                              inputRange: [0, 1],
                              outputRange: [22, -11],
                           }),
                           left: 15,
                           fontSize: labelScale.interpolate({
                              inputRange: [0, 1],
                              outputRange: [14, 14],
                           }),
                           color: error?.errorMessage 
                              ? Colors.RED 
                              : (isComponentVisible || value)
                                 ? Colors.BLUE_D1
                                 : Colors.GRAY1,
                        },
                     ]}
                  >
                     {label}
                  </Animated.Text>
                  <TextInput
                     ref={inputRef}
                     style={[
                        getInputStyle(),
                        showTotalAge && value && ((error && error.isValid) || !error) && styles.textInputWithAge
                     ]}
                     value={value}
                     onChangeText={inputChangeHandler}
                     onFocus={handleInputFocus}
                     onBlur={handleInputBlur}
                     // placeholder={!isComponentVisible && !value ? placeholder : ""}
                     maxLength={10}
                     editable={!disabled}
                     keyboardType="numeric"
                     showSoftInputOnFocus={false} // Prevent keyboard from showing
                  />
               </TouchableOpacity>
               {showTotalAge && value && ((error && error.isValid) || !error) ? (
                  <View style={styles.ageButton}>
                     <Text style={styles.ageButtonText}>{currentAge}</Text>
                  </View>
               ) : !showTotalAge ? (
                  <TouchableOpacity
                     style={styles.iconCalendar}
                     onPress={() => {
                        if (!isComponentVisible) {
                           // Measure the input position before showing calendar
                           if (wrapperRef.current) {
                              wrapperRef.current.measureInWindow((x, y, width, height) => {
                                 console.log('Measured position (icon):', { x, y, width, height });
                                 if (x !== undefined && y !== undefined) {
                                    setInputLayout({ x, y, width, height });
                                 }
                                 setIsComponentVisible(true);
                              });
                           } else {
                              setIsComponentVisible(true);
                           }
                        }
                     }}
                  >
                     <SvgUri
                        uri="https://cdn.policybazaar.ae/pbuae/images/calendar--icon.svg"
                        width={25}
                        height={25}
                     />
                  </TouchableOpacity>
               ) : null}
               {error && !error.isValid && (
                  <View style={styles.errorContainer}>
                     <Text style={styles.errorText}>{error?.errorMessage}</Text>
                  </View>
               )}
            </View>
         </View>
         
         {/* Modal for Calendar Overlay */}
         {isComponentVisible && (
            <Modal
               transparent={true}
               visible={isComponentVisible}
               animationType="none"
               onRequestClose={() => setIsComponentVisible(false)}
            >
               <View style={styles.modalBackdrop}>
                  <Pressable 
                     style={StyleSheet.absoluteFill}
                     onPress={() => setIsComponentVisible(false)}
                  />
                  <View 
                     style={[
                        styles.modalCalendarContainer,
                        { 
                           top: (inputLayout.y || 0) + (inputLayout.height || 0) + 4,
                           left: inputLayout.x || 16,
                           width: inputLayout.width || screenWidth - 32
                        }
                     ]} 
                     pointerEvents="box-none"
                  >
                     <View pointerEvents="auto">
                        <CustomCalendarView
                           date={value ? value : _defaultAge}
                           onChange={dateChangehandler}
                           fieldId={fieldId}
                           maxDate={maxDate}
                           minDate={minDate}
                           maxDetail={fieldId == "durationInUae" ? "year" : "month"}
                        />
                     </View>
                  </View>
               </View>
            </Modal>
         )}
      </>
   );
};

const styles = StyleSheet.create({
   fieldControl: {
      marginBottom: 25,
      width: "100%",
      marginTop: 5,
   },
   selectTitle: {
      marginBottom: 16,
   },
   fieldHeading: {
      fontSize: 18,
      fontWeight: "600",
      color: "#444",
      marginBottom: 16,
   },
   sectionWeeks: {
      flexDirection: "row",
      flexWrap: "wrap",
      marginBottom: 25,
   },
   btnToday: {
      paddingVertical: 8,
      paddingHorizontal: 12,
      borderRadius: 6,
      borderWidth: 1,
      borderColor: "#ddd",
      backgroundColor: "#fff",
      marginRight: 8,
      marginBottom: 8,
      alignItems: "center",
   },
   btnTodaySelected: {
      borderColor: "#28a745",
      backgroundColor: "#f0f8f0",
   },
   btnTodayText: {
      fontWeight: "600",
      fontSize: 14,
      color: "#333",
   },
   btnTodayDate: {
      fontSize: 12,
      color: "#666",
      marginTop: 2,
   },
   inputIcon: {
      width: 24,
      height: 24,
      marginBottom: 8,
   },
   inputWrapper: {
      position: "relative",
      width: "100%",
   },
   inputTouchable: {
      width: "100%",
   },
   textInput: {
      height: 55,
      fontSize: 14,
      paddingLeft: 16,
      justifyContent: "center",
      fontWeight: "normal",
      color: Colors.V2_Text,
      borderWidth: 0.8,
      borderColor: Colors.Border_Gray,
      borderRadius: 10,
      backgroundColor: Colors.WHITE,
      paddingTop: 0,
      paddingRight: 12,
      width: "100%",
   },
   textInputActive: {
      borderColor: Colors.BLUE_D1,
      borderWidth: 0.8,
   },
   textInputWithAge: {
      paddingRight: 100, // Space for age button on the right
   },
   errorBorder: {
      borderColor: Colors.RED,
      borderWidth: 0.8,
   },
   successBorder: {
      borderColor: Colors.BLUE_D1 || "#28a745",
      borderWidth: 0.8,
   },
   floatingLabel: {
      position: "absolute",
      top: 16,
      left: 15,
      backgroundColor: Colors.WHITE,
      zIndex: 1,
      fontSize: 14,
      paddingVertical: 0,
      lineHeight: 14,
   },
   modalBackdrop: {
      flex: 1,
      backgroundColor: "transparent",
   },
   modalCalendarContainer: {
      position: "absolute",
      backgroundColor: "#fff",
      borderRadius: 4,
      shadowColor: "#000",
      shadowOffset: {
         width: 0,
         height: 2,
      },
      shadowOpacity: 0.25,
      shadowRadius: 3.84,
      elevation: 2,
   },
   ageButton: {
      position: "absolute",
      right: 12,
      top: 12,
      backgroundColor: "#f5f5f5",
      borderRadius: 6,
      paddingVertical: 6,
      paddingHorizontal: 10,
      borderWidth: 0.5,
      borderColor: "#e0e0e0",
   },
   ageButtonText: {
      fontSize: 14,
      color: Colors.BLUE_D1,
      fontWeight: "500",
   },
   iconCalendar: {
      position: "absolute",
      right: 12,
      top: 12,
      padding: 4,
   },
   calendarIcon: {
      width: 25,
      height: 25,
   },
   errorContainer: {
      marginTop: 4,
   },
   errorText: {
      color: Colors.RED,
      fontSize: 12,
      textAlign: "right",
      marginTop: 4,
   },
});

export default CustomDate_v2;
