import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
   customCheckBox: {
      marginBottom: 25,
   },
   customCheckBoxTitle: {
      fontSize: 16,
      fontWeight: "600",
      color: "#333",
      marginBottom: 8,
   },
   customCheckBoxDesc: {
      fontSize: 14,
      color: "#666",
      marginBottom: 12,
   },
   customCheckBoxBlock: {
      // Container for checkboxes
   },
   checkBoxWrapper: {
      marginBottom: 12,
   },
   checkBoxContainer: {
      flexDirection: "row",
      alignItems: "center",
   },
   checkBoxBlock: {
      width: 20,
      height: 20,
      borderWidth: 2,
      borderColor: "#ddd",
      borderRadius: 4,
      marginRight: 12,
      backgroundColor: "#fff",
   },
   checkBoxChecked: {
      backgroundColor: "#0065ff",
      borderColor: "#0065ff",
   },
   checkBoxText: {
      fontSize: 16,
      color: "#333",
      flex: 1,
   },
   labelDisabled: {
      color: "#999",
      opacity: 0.6,
   },
   inputError: {
      color: "#ff0000",
      fontSize: 12,
      marginTop: 4,
   },
});
