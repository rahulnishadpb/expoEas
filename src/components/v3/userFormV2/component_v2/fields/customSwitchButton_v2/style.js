import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
   container: {
      marginTop: -28,
      zIndex: -10
   },
   fieldHeading: {
      fontSize: 16,
      fontWeight: "600",
      color: "#333",
      marginBottom: 8,
   },
   switchContainer: {
      flexDirection: "row",
      alignItems: "center",
      padding: 6,
   },
   label: {
      fontSize: 16,
      color: "#333",
      flex: 1,
   },
   errorText: {
      color: "#ff0000",
      fontSize: 12,
      marginTop: 4,
   },
});
