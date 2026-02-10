import React, { useState, useMemo, useEffect } from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import Feather from "react-native-vector-icons/Feather";
import dayJs from "../../../../../utils/dayJs";

const DATE_DEFAULT_FORMAT = "DD/MM/YYYY";

/**
 * CustomCalendarView - A custom calendar component matching the design
 * @param {Object} props
 * @param {string} props.date - Date in DD/MM/YYYY format
 * @param {Function} props.onChange - Callback when date is selected (receives DD/MM/YYYY format)
 * @param {string} props.fieldId - Field identifier
 * @param {Date} props.maxDate - Maximum selectable date
 * @param {Date} props.minDate - Minimum selectable date
 * @param {string} props.maxDetail - "year" or "month"
 */
const CustomCalendarView = (props) => {
   const { date, onChange, fieldId, maxDate, minDate, maxDetail = "month" } = props;

   // Parse the current date or default to today
   const getInitialDate = () => {
      if (date) {
         // Handle Date object
         if (date instanceof Date) {
            const parsed = dayJs(date);
            if (parsed.isValid()) {
               return parsed;
            }
         } else {
            // Handle string in DD/MM/YYYY format
            const parsed = dayJs(date, DATE_DEFAULT_FORMAT, true);
            if (parsed.isValid()) {
               return parsed;
            }
         }
      }
      // Default to 30 years ago for dateOfBirth
      if (fieldId === "dateOfBirth") {
         return dayJs().subtract(30, "year");
      }
      return dayJs();
   };

   const [currentMonth, setCurrentMonth] = useState(getInitialDate());
   const [showMonthPicker, setShowMonthPicker] = useState(false);

   // Update current month when date prop changes
   useEffect(() => {
      if (date) {
         let parsed;
         // Handle Date object
         if (date instanceof Date) {
            parsed = dayJs(date);
         } else {
            // Handle string in DD/MM/YYYY format
            parsed = dayJs(date, DATE_DEFAULT_FORMAT, true);
         }
         if (parsed.isValid()) {
            setCurrentMonth(parsed);
         }
      }
   }, [date]);

   // Get selected date in YYYY-MM-DD format for comparison
   const selectedDateStr = useMemo(() => {
      if (date) {
         let parsed;
         // Handle Date object
         if (date instanceof Date) {
            parsed = dayJs(date);
         } else {
            // Handle string in DD/MM/YYYY format
            parsed = dayJs(date, DATE_DEFAULT_FORMAT, true);
         }
         if (parsed.isValid()) {
            return parsed.format("YYYY-MM-DD");
         }
      }
      return null;
   }, [date]);

   // Check if a date is disabled
   const isDateDisabled = (dateObj) => {
      if (minDate) {
         const min = dayJs(minDate);
         if (dateObj.isBefore(min, "day")) {
            return true;
         }
      }
      if (maxDate) {
         const max = dayJs(maxDate);
         if (dateObj.isAfter(max, "day")) {
            return true;
         }
      }
      return false;
   };

   // Navigate to previous month
   const goToPreviousMonth = () => {
      setCurrentMonth((prev) => prev.subtract(1, "month"));
   };

   // Navigate to next month
   const goToNextMonth = () => {
      setCurrentMonth((prev) => prev.add(1, "month"));
   };

   // Navigate to previous year by 1
   const goToPreviousYear = () => {
      setCurrentMonth((prev) => prev.subtract(1, "year"));
   };

   // Navigate to previous year by 10
   const goToPreviousYearBy10 = () => {
      setCurrentMonth((prev) => prev.subtract(10, "year"));
   };

   // Navigate to next year by 1
   const goToNextYear = () => {
      setCurrentMonth((prev) => prev.add(1, "year"));
   };
   // Navigate to next year by 10
   const goToNextYearBy10 = () => {
      setCurrentMonth((prev) => prev.add(10, "year"));
   };

   // Handle month selection
   const handleMonthSelect = (monthIndex) => {
      const newDate = currentMonth.month(monthIndex);
      setCurrentMonth(newDate);
      setShowMonthPicker(false);
   };

   // Get calendar days for current month
   const getCalendarDays = () => {
      const startOfMonth = currentMonth.startOf("month");
      const endOfMonth = currentMonth.endOf("month");
      const startOfCalendar = startOfMonth.startOf("week"); // Start from Sunday
      const endOfCalendar = endOfMonth.endOf("week"); // End on Saturday

      const days = [];
      let currentDay = startOfCalendar;

      while (currentDay.isSameOrBefore(endOfCalendar, "day")) {
         days.push(currentDay.clone());
         currentDay = currentDay.add(1, "day");
      }

      return days;
   };

   const calendarDays = useMemo(() => getCalendarDays(), [currentMonth]);

   // Handle date selection
   const handleDatePress = (dateObj) => {
      if (isDateDisabled(dateObj)) {
         return;
      }

      const formattedDate = dateObj.format(DATE_DEFAULT_FORMAT);
      if (onChange) {
         onChange(formattedDate);
      }
   };

   // Check if date is weekend (Saturday or Sunday)
   const isWeekend = (dateObj) => {
      const day = dateObj.day();
      return day === 0 || day === 6; // 0 = Sunday, 6 = Saturday
   };

   // Check if date is from previous/next month
   const isOtherMonth = (dateObj) => {
      return dateObj.month() !== currentMonth.month();
   };

   // Check if date is selected
   const isSelected = (dateObj) => {
      return dateObj.format("YYYY-MM-DD") === selectedDateStr;
   };

   const dayHeaders = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];
   const months = [
      "January", "February", "March", "April", "May", "June",
      "July", "August", "September", "October", "November", "December"
   ];

   // Get selected month index for month picker
   const selectedMonthIndex = currentMonth.month();

   // Month Picker View
   if (showMonthPicker) {
      return (
         <View style={styles.container}>
            {/* Header Section with Light Grey Background */}
            <View style={styles.monthPickerHeader}>
               {/* Left Navigation Arrows */}
               <View style={styles.navLeft}>
                  <TouchableOpacity
                     onPress={goToPreviousYearBy10}
                     style={styles.navButton}
                     hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                  >
                     <Feather name="chevrons-left" size={18} color="#000000" />
                  </TouchableOpacity>
                  <TouchableOpacity
                     onPress={goToPreviousYear}
                     style={styles.navButton}
                     hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                  >
                     <Feather name="chevron-left" size={18} color="#000000" />
                  </TouchableOpacity>
               </View>

               {/* Year Display */}
               <View style={styles.yearDisplay}>
                  <Text style={styles.yearText}>
                     {currentMonth.format("YYYY")}
                  </Text>
               </View>

               {/* Right Navigation Arrows */}
               <View style={styles.navRight}>
                  <TouchableOpacity
                     onPress={goToNextYear}
                     style={styles.navButton}
                     hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                  >
                     <Feather name="chevron-right" size={18} color="#000000" />
                  </TouchableOpacity>
                  <TouchableOpacity
                     onPress={goToNextYearBy10}
                     style={styles.navButton}
                     hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                  >
                     <Feather name="chevrons-right" size={18} color="#000000" />
                  </TouchableOpacity>
               </View>
            </View>

            {/* Month Grid */}
            <View style={styles.monthGrid}>
               {months.map((month, index) => {
                  const isSelected = index === selectedMonthIndex;
                  return (
                     <TouchableOpacity
                        key={index}
                        style={[
                           styles.monthCell,
                           isSelected && styles.monthCellSelected,
                        ]}
                        onPress={() => handleMonthSelect(index)}
                        activeOpacity={0.7}
                     >
                        <Text
                           style={[
                              styles.monthText,
                              isSelected && styles.monthTextSelected,
                           ]}
                        >
                           {month}
                        </Text>
                     </TouchableOpacity>
                  );
               })}
            </View>
         </View>
      );
   }

   // Day Calendar View
   return (
      <View style={styles.container}>
         {/* Header Section with Purple Background */}
         <View style={styles.header}>
            {/* Left Navigation Arrows */}
            <View style={styles.navLeft}>
               <TouchableOpacity
                  onPress={goToPreviousYear}
                  style={styles.navButton}
                  hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
               >
                  <Feather name="chevrons-left" size={18} color="#000000" />
               </TouchableOpacity>
               <TouchableOpacity
                  onPress={goToPreviousMonth}
                  style={styles.navButton}
                  hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
               >
                  <Feather name="chevron-left" size={18} color="#000000" />
               </TouchableOpacity>
            </View>

            {/* Month and Year - Clickable */}
            <TouchableOpacity
               onPress={() => setShowMonthPicker(true)}
               style={styles.monthYearButton}
               activeOpacity={0.7}
            >
               <Text style={styles.monthYear}>
                  {currentMonth.format("MMMM YYYY")}
               </Text>
            </TouchableOpacity>

            {/* Right Navigation Arrows */}
            <View style={styles.navRight}>
               <TouchableOpacity
                  onPress={goToNextMonth}
                  style={styles.navButton}
                  hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
               >
                  <Feather name="chevron-right" size={18} color="#000000" />
               </TouchableOpacity>
               <TouchableOpacity
                  onPress={goToNextYear}
                  style={styles.navButton}
                  hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
               >
                  <Feather name="chevrons-right" size={18} color="#000000" />
               </TouchableOpacity>
            </View>
         </View>

         {/* Day Headers */}
         <View style={styles.dayHeaders}>
            {dayHeaders.map((day, index) => (
               <View key={index} style={styles.dayHeader}>
                  <Text style={styles.dayHeaderText}>{day}</Text>
                  <View style={styles.dottedUnderline} />
               </View>
            ))}
         </View>

         {/* Calendar Grid */}
         <View style={styles.calendarGrid}>
            {calendarDays.map((day, index) => {
               const dayStr = day.format("YYYY-MM-DD");
               const dayNumber = day.date();
               const isOtherMonthDay = isOtherMonth(day);
               const isWeekendDay = isWeekend(day);
               const isSelectedDay = isSelected(day);
               const isDisabled = isDateDisabled(day);

               return (
                  <TouchableOpacity
                     key={index}
                     style={[
                        styles.dayCell,
                        isSelectedDay && styles.dayCellSelected,
                        isDisabled && styles.dayCellDisabled,
                     ]}
                     onPress={() => handleDatePress(day)}
                     disabled={isDisabled}
                     activeOpacity={0.7}
                  >
                     <Text
                        style={[
                           styles.dayText,
                           isOtherMonthDay && styles.dayTextOtherMonth,
                        //    isWeekendDay && !isOtherMonthDay && !isSelectedDay && styles.dayTextWeekend,
                           isSelectedDay && styles.dayTextSelected,
                           isDisabled && styles.dayTextDisabled,
                        ]}
                     >
                        {dayNumber}
                     </Text>
                  </TouchableOpacity>
               );
            })}
         </View>
      </View>
   );
};

const styles = StyleSheet.create({
   container: {
      backgroundColor: "#f5f5f5", // Light grey background
      borderRadius: 8,
      overflow: "hidden",
      width: "100%",
   },
   header: {
      backgroundColor: "#fff", // Purple background
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      paddingVertical: 12,
      paddingHorizontal: 16,
      borderBottomWidth: 1,
      borderBottomColor: "#e0e0e0",
   },
   navLeft: {
      flexDirection: "row",
      alignItems: "center",
   },
   navRight: {
      flexDirection: "row",
      alignItems: "center",
   },
   navButton: {
      padding: 4,
      marginHorizontal: 4,
   },
   navText: {
      fontSize: 12,
      color: "#000000",
      fontWeight: "500",
   },
   monthYear: {
      fontSize: 16,
      fontWeight: "600",
      color: "#000000",
      textAlign: "center",
   },
   monthYearButton: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
      paddingVertical: 4,
   },
   monthPickerHeader: {
      backgroundColor: "#e0e0e0", // Light grey background
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      paddingVertical: 12,
      paddingHorizontal: 16,
   },
   yearDisplay: {
      backgroundColor: "#e0e0e0", // Light grey background
      paddingHorizontal: 16,
      paddingVertical: 8,
      borderRadius: 4,
      flex: 1,
      alignItems: "center",
      marginHorizontal: 8,
   },
   yearText: {
      fontSize: 16,
      fontWeight: "600",
      color: "#000000",
   },
   monthGrid: {
      flexDirection: "row",
      flexWrap: "wrap",
      backgroundColor: "#ffffff",
      padding: 8,
   },
   monthCell: {
      width: "33.33%", // 3 columns
      aspectRatio: 2.5,
      justifyContent: "center",
      alignItems: "center",
      padding: 8,
      backgroundColor: "#ffffff",
   },
   monthCellSelected: {
      // backgroundColor: "#006edc", // Blue background for selected month
      borderRadius: 4,
      borderWidth: 1,
      borderColor: '#006edc'
   },
   monthText: {
      fontSize: 14,
      color: "#000000",
      fontWeight: "400",
   },
   monthTextSelected: {
      color: "#ffffff", // White text for selected month
      fontWeight: "600",
   },
   dayHeaders: {
      flexDirection: "row",
      backgroundColor: "#ffffff",
      paddingVertical: 8,
      paddingHorizontal: 4,
   },
   dayHeader: {
      flex: 1,
      alignItems: "center",
   },
   dayHeaderText: {
      fontSize: 12,
      fontWeight: "500",
      color: "#000000",
      marginBottom: 4,
   },
   dottedUnderline: {
      width: "100%",
      height: 1,
      borderBottomWidth: 1,
      borderBottomColor: "#000000",
      borderStyle: "dashed",
   },
   calendarGrid: {
      flexDirection: "row",
      flexWrap: "wrap",
      backgroundColor: "#ffffff",
      paddingHorizontal: 4,
      paddingBottom: 8,
   },
   dayCell: {
      width: "14.28%", // 7 days per week
      aspectRatio: 1,
      justifyContent: "center",
      alignItems: "center",
      padding: 4,
   },
   dayCellSelected: {
      // backgroundColor: "#006edc", // Blue background for selected month
      borderRadius: 4,
      borderWidth: 1,
      borderColor: '#006edc'
   },
   dayCellDisabled: {
      opacity: 0.3,
   },
   dayText: {
      fontSize: 16,
      color: "#000000",
      fontWeight: "400",
   },
   dayTextOtherMonth: {
      color: "#9e9e9e", // Grey for previous/next month dates
   },
   dayTextWeekend: {
      color: "#ff0000", // Red for weekends
   },
   dayTextSelected: {
      color: "#006edc", // White text for selected date
      fontWeight: "600",
   },
   dayTextDisabled: {
      color: "#d9d9d9",
   },
});

export default CustomCalendarView;

