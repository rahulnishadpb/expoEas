//@libraries
import React, { useState, useMemo } from "react";
import { View, Text, TouchableOpacity, Modal, Platform } from "react-native";
import { Calendar } from "react-native-calendars";
import MaterialIcons from "react-native-vector-icons/MaterialIcons";
import dayJs from "../../../../utils/dayJs";
//@utils
import { getDateByDateType } from "../../../utils/formHelpers";
import { DATE_DEFAULT_FORMAT } from "../../../utils/constants";
//@styles
import { styles } from "./style";
import getColors from '../../../../../../utilities/Color';

const Colors = getColors();

const CustomDateRange_v2 = (props) => {
   const {
      fieldHeading = "",
      fieldDescription = "",
      fieldId,
      fieldIdx,
      attributes = {},
      value,
      error,
      validations,
      onChange = () => null,
      isMobile,
   } = props;

   const {
      width = "100%",
      isRangeEndDateDisable = false,
      isStartDateInclusive = true,
   } = attributes;

   const [showCalendar, setShowCalendar] = useState(false);
   const [activeInput, setActiveInput] = useState(null); // 'start' or 'end'
   const [tempSelection, setTempSelection] = useState({ start: null, end: null });

   /**
    * Convert DD/MM/YYYY to YYYY-MM-DD format for react-native-calendars
    */
   const formatToYYYYMMDD = (dateString) => {
      if (!dateString) return null;
      const momentObj = dayJs(dateString, DATE_DEFAULT_FORMAT, true);
      if (momentObj.isValid()) {
         return momentObj.format("YYYY-MM-DD");
      }
      return null;
   };

   /**
    * Convert YYYY-MM-DD to DD/MM/YYYY format
    */
   const formatToDDMMYYYY = (dateString) => {
      if (!dateString) return null;
      const momentObj = dayJs(dateString, "YYYY-MM-DD", true);
      if (momentObj.isValid()) {
         return momentObj.format(DATE_DEFAULT_FORMAT);
      }
      return null;
   };

   /**
    * Open calendar modal
    */
   const openCalendar = (inputType) => {
      setActiveInput(inputType);
      setTempSelection({
         start: value?.[0] ? formatToYYYYMMDD(value[0]) : null,
         end: value?.[1] ? formatToYYYYMMDD(value[1]) : null,
      });
      setShowCalendar(true);
   };

   /**
    * Handle day press in calendar
    */
   const onDayPress = (day) => {
      const selectedDate = day.dateString;

      if (isRangeEndDateDisable) {
         // Single date picker mode
         const startDate = dayJs(selectedDate, "YYYY-MM-DD");
         const endDate = startDate.add(1, "year");
         onChange(
            [startDate.format(DATE_DEFAULT_FORMAT), endDate.format(DATE_DEFAULT_FORMAT)],
            fieldId,
            fieldIdx
         );
         setShowCalendar(false);
      } else {
         // Range picker mode
         if (!tempSelection.start || (tempSelection.start && tempSelection.end)) {
            // Start new selection
            setTempSelection({ start: selectedDate, end: null });
         } else {
            // Complete the range
            const start = dayJs(tempSelection.start, "YYYY-MM-DD");
            const end = dayJs(selectedDate, "YYYY-MM-DD");
            
            let finalStart, finalEnd;
            if (start.isBefore(end) || start.isSame(end)) {
               finalStart = tempSelection.start;
               finalEnd = selectedDate;
            } else {
               finalStart = selectedDate;
               finalEnd = tempSelection.start;
            }

            onChange(
               [formatToDDMMYYYY(finalStart), formatToDDMMYYYY(finalEnd)],
               fieldId,
               fieldIdx
            );
            setShowCalendar(false);
            setTempSelection({ start: null, end: null });
         }
      }
   };

   /**
    * Retrieves the minimum and maximum date based on the provided validations.
    */
   const getMinMaxDate = (validations = []) => {
      if (!validations || !Array.isArray(validations)) {
         return {};
      }

      const validation = validations.find((validation) => validation.type === "range");
      if (!validation) {
         return {};
      }

      const { subType, minDateType, maxDateType, minDate, maxDate } = validation;

      if (!minDate && !maxDate) {
         return {};
      }

      if (subType === "date") {
         const formattedMinDate = getDateByDateType(minDateType, minDate);
         const formattedMaxDate = getDateByDateType(maxDateType, maxDate, value?.[0] || value);

         return { 
            minDate: formattedMinDate ? formatToYYYYMMDD(formattedMinDate) : null, 
            maxDate: formattedMaxDate ? formatToYYYYMMDD(formattedMaxDate) : null 
         };
      }

      return {};
   };

   const { maxDate, minDate } = getMinMaxDate(validations);

   /**
    * Calculate trip duration
    */
   const calcTripDays = () => {
      if (!value || !Array.isArray(value) || value.length !== 2) return `0 days`;
      const startDate = dayJs(value[0], DATE_DEFAULT_FORMAT, true);
      const endDate = dayJs(value[1], DATE_DEFAULT_FORMAT, true);
      if (startDate.isValid() && endDate.isValid()) {
         const totalDays = endDate.diff(startDate, "days") + (isStartDateInclusive ? 1 : 0);
         return totalDays >= 365 ? "Up to 12 months" : `${totalDays} days`;
      }
      return "0 days";
   };

   /**
    * Prepare marked dates for calendar
    */
   const markedDates = useMemo(() => {
      const marked = {};
      const startDate = tempSelection.start || (value?.[0] ? formatToYYYYMMDD(value[0]) : null);
      const endDate = tempSelection.end || (value?.[1] ? formatToYYYYMMDD(value[1]) : null);

      if (startDate) {
         marked[startDate] = {
            startingDay: true,
            color: "#0065FF",
            textColor: "#ffffff",
         };

         if (endDate && startDate !== endDate) {
            marked[endDate] = {
               endingDay: true,
               color: "#0065FF",
               textColor: "#ffffff",
            };

            // Mark all dates in between
            const start = dayJs(startDate, "YYYY-MM-DD");
            const end = dayJs(endDate, "YYYY-MM-DD");
            let current = start.clone();

            while (current.isBefore(end, "day")) {
               current = current.add(1, "day");
               const dateStr = current.format("YYYY-MM-DD");
               if (dateStr !== endDate) {
                  marked[dateStr] = {
                     color: "#E6F4FF",
                     textColor: "#062f5f",
                  };
               }
            }
         } else if (startDate === endDate) {
            marked[startDate] = {
               startingDay: true,
               endingDay: true,
               color: "#0065FF",
               textColor: "#ffffff",
            };
         }
      }

      // Mark today with border
      const today = dayJs().format("YYYY-MM-DD");
      if (marked[today]) {
         marked[today].marked = true;
         marked[today].dotColor = "#0065FF";
      } else {
         marked[today] = {
            customStyles: {
               container: {
                  borderWidth: 1,
                  borderColor: "#0065FF",
                  borderRadius: 4,
               },
               text: {
                  color: "#0065FF",
               },
            },
         };
      }

      return marked;
   }, [value, tempSelection]);

   /**
    * Calendar theme
    */
   const calendarTheme = {
      backgroundColor: "#ffffff",
      calendarBackground: "#ffffff",
      textSectionTitleColor: "#000000",
      selectedDayBackgroundColor: "#0065FF",
      selectedDayTextColor: "#ffffff",
      todayTextColor: "#0065FF",
      dayTextColor: "#062f5f",
      textDisabledColor: "#c0c0c0",
      arrowColor: "#0065FF",
      monthTextColor: "#000000",
      indicatorColor: "#0065FF",
      textDayFontWeight: "500",
      textMonthFontWeight: "600",
      textDayHeaderFontWeight: "500",
      textDayFontSize: 14,
      textMonthFontSize: 16,
      textDayHeaderFontSize: 14,
   };

   return (
      <View style={[styles.customDateRange, { width }]}>
         {fieldHeading && <Text style={styles.customDateRangeTitle}>{fieldHeading}</Text>}
         {fieldDescription && <Text style={styles.customDateRangeDescription}>{fieldDescription}</Text>}
         
         <View style={styles.dateRangeWrapper}>
            {/* Start Date Input */}
            <TouchableOpacity
               style={[
                  styles.dateInputContainer, 
                  isRangeEndDateDisable && { width: "48%" },
                  activeInput === "start" && styles.dateInputContainerFocused,
                  error?.errorMessage && styles.dateInputContainerError
               ]}
               onPress={() => openCalendar("start")}
               activeOpacity={0.7}
            >
               <Text style={[styles.dateValue, !value?.[0] && styles.dateValuePlaceholder]}>
                  {value?.[0] || "DD/MM/YYYY"}
               </Text>
               <MaterialIcons name="event" size={24} color={Colors.BLUE_D1} style={styles.calendarIcon} />
            </TouchableOpacity>

            {/* End Date Input */}
            {!isRangeEndDateDisable && (
               <TouchableOpacity
                  style={[
                     styles.dateInputContainer,
                     activeInput === "end" && styles.dateInputContainerFocused,
                     error?.errorMessage && styles.dateInputContainerError
                  ]}
                  onPress={() => openCalendar("end")}
                  activeOpacity={0.7}
               >
                  <Text style={[styles.dateValue, !value?.[1] && styles.dateValuePlaceholder]}>
                     {value?.[1] || "DD/MM/YYYY"}
                  </Text>
                  <MaterialIcons name="event" size={24} color={Colors.BLUE_D1} style={styles.calendarIcon} />
               </TouchableOpacity>
            )}
         </View>

         {error && !error.isValid && (
            <Text style={styles.inputError}>{error?.errorMessage}</Text>
         )}

         {/* Trip Duration */}
         <View style={styles.durationTrip}>
            <Text style={styles.durationText}>
               Trip Duration : <Text style={styles.durationBold}>{calcTripDays()}</Text>
            </Text>
         </View>

         {/* Calendar Modal */}
         <Modal
            visible={showCalendar}
            transparent={true}
            animationType="fade"
            onRequestClose={() => setShowCalendar(false)}
         >
            <TouchableOpacity
               style={styles.modalOverlay}
               activeOpacity={1}
               onPress={() => setShowCalendar(false)}
            >
               <View style={styles.modalContent} onStartShouldSetResponder={() => true}>
                  <View style={styles.modalHeader}>
                     <Text style={styles.modalTitle}>{fieldHeading || "Select Dates"}</Text>
                     <TouchableOpacity onPress={() => setShowCalendar(false)}>
                        <MaterialIcons name="close" size={24} color="#000000" />
                     </TouchableOpacity>
                  </View>

                  <Calendar
                     current={value?.[0] ? formatToYYYYMMDD(value[0]) : undefined}
                     minDate={minDate}
                     maxDate={maxDate}
                     onDayPress={onDayPress}
                     markedDates={markedDates}
                     markingType="period"
                     theme={calendarTheme}
                     enableSwipeMonths={true}
                     hideExtraDays={false}
                  />
               </View>
            </TouchableOpacity>
         </Modal>
      </View>
   );
};

export default CustomDateRange_v2;
