import { StyleSheet } from "react-native";
import getColors from '../../../../../../utilities/Color';

const Colors = getColors();

export const styles = StyleSheet.create({
   customDobPickerAgeFc: {
      marginBottom: 25,
      width: "100%"
   },
   customDobPickerTitle: {
      fontSize: 18,
      fontWeight: "600",
      color: "#444",
      marginBottom: 16,
   },
   inputContainer: {
      position: "relative",
      height: 55,
      justifyContent: "center",
   },
   textInput: {
      height: 55,
      borderWidth: 0.8,
      borderColor: Colors.Border_Gray,
      borderRadius: 8,
      paddingHorizontal: 20,
      paddingVertical: 0,
      fontSize: 14,
      backgroundColor: Colors.WHITE,
      color: Colors.BLACK,
      paddingRight: 80, // Space for age badge
      textAlignVertical: "center",
      includeFontPadding: false,
   },
   errorBorder: {
      borderColor: Colors.RED,
      borderWidth: 0.8,
   },
   successBorder: {
      borderColor: Colors.GREEN || "#28a745",
      borderWidth: 0.8,
   },
   ageYearBadge: {
      position: "absolute",
      right: 12,
      top: 12,
      backgroundColor: "#f8f9fa",
      paddingHorizontal: 8,
      paddingVertical: 4,
      borderRadius: 4,
      borderWidth: 1,
      borderColor: "#ddd",
   },
   ageYearText: {
      fontSize: 12,
      color: "#666",
      fontWeight: "500",
   },
   calendarError: {
      color: "#ff0000",
      fontSize: 12,
      marginTop: 4,
   },
   dropdownContainer: {
      marginTop: 8,
      width: "100%",
      zIndex: 1000,
   },
   ageBox: {
      backgroundColor: "#fff",
      borderRadius: 12,
      width: "100%",
      maxHeight: 400,
      shadowColor: "#000",
      shadowOffset: {
         width: 0,
         height: 2,
      },
      shadowOpacity: 0.15,
      shadowRadius: 8,
      elevation: 5,
      borderWidth: 1,
      borderColor: "#e0e0e0",
   },
   ageBoxHead: {
      padding: 16,
      borderBottomWidth: 1,
      borderBottomColor: "#eee",
      backgroundColor: "#f8f9fa",
      borderTopLeftRadius: 12,
      borderTopRightRadius: 12,
   },
   ageBoxHeadText: {
      fontSize: 16,
      fontWeight: "600",
      color: "#333",
   },
   ageBoxBody: {
      padding: 16,
      maxHeight: 320,
   },
   optionsGrid: {
      flexDirection: "row",
      flexWrap: "wrap",
      justifyContent: "space-between",
   },
   optionButton: {
      width: "30%",
      padding: 12,
      marginBottom: 8,
      backgroundColor: "#fff",
      borderWidth: 1,
      borderColor: "#ddd",
      borderRadius: 8,
      alignItems: "center",
      justifyContent: "center",
   },
   disabledOption: {
      backgroundColor: "#f5f5f5",
      borderColor: "#ccc",
   },
   optionText: {
      fontSize: 16,
      color: "#333",
      fontWeight: "500",
   },
   disabledOptionText: {
      color: "#999",
   },
});
