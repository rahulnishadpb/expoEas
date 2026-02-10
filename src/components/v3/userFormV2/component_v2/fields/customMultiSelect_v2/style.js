import { StyleSheet, Dimensions } from "react-native";

const { width: screenWidth } = Dimensions.get("window");

export const styles = StyleSheet.create({
   customMultiSelect: {
      marginBottom: 20,
      width: "100%",
   },
   customMultiSelectTitle: {
      fontSize: 22,
      lineHeight: 28,
      fontWeight: "600",
      color: "#062f5f",
      textAlign: "center",
      marginBottom: 5,
   },
   customMultiSelectDescription: {
      fontSize: 13,
      lineHeight: 16,
      color: "rgba(37, 56, 88, 1)",
      textAlign: "center",
      marginBottom: 24,
   },
   customMultiSelectContainer: {
      position: "relative",
      marginBottom: 20,
   },
   selectButton: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      borderWidth: 1,
      borderColor: "#999FAD",
      borderRadius: 6,
      paddingHorizontal: 15,
      paddingVertical: 12,
      backgroundColor: "#ffffff",
      minHeight: 58,
   },
   selectButtonOpen: {
      borderColor: "#0065ff",
      borderWidth: 2,
   },
   selectedValuesContainer: {
      flex: 1,
      marginRight: 10,
   },
   selectedChipsContainer: {
      flexDirection: "row",
      flexWrap: "wrap",
      gap: 8,
   },
   selectedChip: {
      flexDirection: "row",
      alignItems: "center",
      backgroundColor: "#E8E8E8",
      borderRadius: 4,
      paddingHorizontal: 10,
      paddingVertical: 6,
      marginRight: 4,
      marginBottom: 4,
      maxWidth: screenWidth - 150,
   },
   chipFlag: {
      width: 20,
      height: 20,
      marginRight: 6,
      borderRadius: 2,
   },
   chipText: {
      fontSize: 14,
      lineHeight: 16,
      color: "#000000",
      fontWeight: "400",
      maxWidth: screenWidth - 200,
   },
   chipRemoveButton: {
      marginLeft: 6,
      padding: 2,
   },
   placeholderText: {
      fontSize: 16,
      lineHeight: 16,
      fontWeight: "normal",
      color: "#6C7F9B",
   },
   searchInputField: {
      fontSize: 16,
      lineHeight: 16,
      fontWeight: "normal",
      color: "#000000",
      flex: 1,
      paddingVertical: 0,
      minHeight: 20,
   },
   inputFocused: {
      // Additional styles when input is focused can be added here
   },
   errorBorder: {
      borderColor: "#BE3144",
      borderWidth: 1,
   },
   dropIconContainer: {
      padding: 5,
   },
   inputError: {
      fontSize: 12,
      lineHeight: 12,
      fontWeight: "600",
      color: "#BE3144",
      marginTop: 8,
      textAlign: "right",
   },
   
   // Modal Styles
   modalOverlay: {
      flex: 1,
      backgroundColor: "rgba(0, 0, 0, 0.01)",
   },
   modalContent: {
      position: "absolute",
      backgroundColor: "#ffffff",
      borderRadius: 4,
      borderWidth: 1,
      borderColor: "#e0e0e0",
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.25,
      shadowRadius: 8,
      elevation: 999,
      zIndex: 999,
      maxHeight: 400,
      overflow: "hidden",
   },
   modalHeader: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      paddingHorizontal: 20,
      paddingVertical: 16,
      borderBottomWidth: 1,
      borderBottomColor: "#E4E4E4",
   },
   modalTitle: {
      fontSize: 18,
      lineHeight: 22,
      fontWeight: "600",
      color: "#000000",
   },
   
   // Search Styles
   searchContainer: {
      flexDirection: "row",
      alignItems: "center",
      borderBottomWidth: 1,
      borderBottomColor: "#E4E4E4",
      paddingHorizontal: 15,
      paddingVertical: 10,
      backgroundColor: "#ffffff",
   },
   searchIcon: {
      marginRight: 10,
   },
   searchInput: {
      flex: 1,
      fontSize: 16,
      lineHeight: 20,
      color: "#000000",
      paddingVertical: 8,
   },
   
   // Options List Styles
   optionsContainer: {
      maxHeight: 300,
   },
   optionItem: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      paddingHorizontal: 20,
      paddingVertical: 14,
      borderBottomWidth: 1,
      borderBottomColor: "#E4E4E4",
   },
   optionItemSelected: {
      backgroundColor: "#E6F4FF",
   },
   flagContent: {
      flexDirection: "row",
      alignItems: "center",
      flex: 1,
      marginRight: 10,
   },
   optionFlag: {
      width: 25,
      height: 25,
      marginRight: 10,
      borderRadius: 2,
   },
   optionName: {
      fontSize: 16,
      lineHeight: 20,
      color: "#000000",
      fontWeight: "400",
      flex: 1,
   },
   
   // Checkbox Styles
   checkbox: {
      width: 20,
      height: 20,
      borderWidth: 2,
      borderColor: "#D2D9E1",
      borderRadius: 3,
      alignItems: "center",
      justifyContent: "center",
   },
   checkboxChecked: {
      backgroundColor: "#00BA44",
      borderColor: "#00BA44",
   },
   
   // No Options
   noOptionsText: {
      fontSize: 14,
      lineHeight: 18,
      color: "#666666",
      textAlign: "center",
      paddingVertical: 30,
   },
});
