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
   inputContainer: {
      marginBottom: 15,
   },
   textInput: {
      borderWidth: 1,
      borderColor: "#ddd",
      borderRadius: 8,
      padding: 12,
      fontSize: 16,
      backgroundColor: "#fff",
   },
   errorBorder: {
      borderColor: "#ff0000",
   },
   successBorder: {
      borderColor: "#28a745",
   },
   sliderContainer: {
      marginBottom: 10,
   },
   slider: {
      width: "100%",
      height: 40,
   },
   sliderThumb: {
      backgroundColor: "#0065ff",
      width: 20,
      height: 20,
      borderRadius: 10,
   },
   rangeLabels: {
      flexDirection: "row",
      justifyContent: "space-between",
      marginTop: 10,
   },
   rangeLabel: {
      fontSize: 12,
      color: "#666",
   },
   errorText: {
      color: "#ff0000",
      fontSize: 12,
      marginTop: 4,
   },
});
