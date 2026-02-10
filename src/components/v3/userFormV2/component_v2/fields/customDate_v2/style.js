import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
   container: {
      marginBottom: 20,
   },
   fieldHeading: {
      fontSize: 16,
      fontWeight: "600",
      color: "#333",
      marginBottom: 8,
   },
   dateInputContainer: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      borderWidth: 1,
      borderColor: "#ddd",
      borderRadius: 8,
      padding: 12,
      backgroundColor: "#fff",
   },
   disabledInput: {
      backgroundColor: "#f5f5f5",
      opacity: 0.6,
   },
   dateInputText: {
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
   ageText: {
      fontSize: 14,
      color: "#666",
      marginTop: 4,
   },
   errorText: {
      color: "#ff0000",
      fontSize: 12,
      marginTop: 4,
   },
});
