import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
   customDateRange: {
      marginBottom: 15,
   },
   customDateRangeDescription: {
      fontSize: 14,
      color: "#666",
      marginBottom: 8,
   },
   dateTimePickerContainer: {
      position: "relative",
   },
   dateTimeInput: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      borderWidth: 1,
      borderColor: "#ddd",
      borderRadius: 8,
      padding: 12,
      backgroundColor: "#fff",
      minHeight: 50,
   },
   focusedInput: {
      borderColor: "#0065ff",
      borderWidth: 2,
   },
   dateTimeValue: {
      fontSize: 16,
      color: "#333",
      flex: 1,
   },
   placeholderText: {
      color: "#999",
   },
   calendarIcon: {
      fontSize: 20,
      marginLeft: 10,
   },
   timeButton: {
      position: "absolute",
      right: 50,
      top: 12,
      width: 30,
      height: 30,
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: "#f8f9fa",
      borderRadius: 15,
      borderWidth: 1,
      borderColor: "#ddd",
   },
   timeButtonText: {
      fontSize: 16,
   },
   customDateRangeTitle: {
      position: "absolute",
      top: -8,
      left: 12,
      backgroundColor: "#fff",
      paddingHorizontal: 8,
      fontSize: 12,
      color: "#666",
      zIndex: 1,
   },
   floatUp: {
      color: "#0065ff",
      fontSize: 14,
      fontWeight: "600",
   },
   inputError: {
      color: "#ff0000",
      fontSize: 12,
      marginTop: 4,
   },
});
