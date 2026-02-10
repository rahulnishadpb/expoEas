import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
   container: {
      marginBottom: 20,
      width: '70%',
   },
   label: {
      fontSize: 16,
      fontWeight: "600",
      color: "#333",
      marginBottom: 8,
   },
   inputContainer: {
      flexDirection: "row",
      alignItems: "center",
      borderWidth: 1,
      borderColor: "#ddd",
      borderRadius: 8,
      backgroundColor: "#fff",
   },
   callCodeButton: {
      flexDirection: "row",
      alignItems: "center",
      padding: 12,
      borderRightWidth: 1,
      borderRightColor: "#ddd",
   },
   flagImage: {
      width: 20,
      height: 15,
      marginRight: 8,
   },
   callCodeText: {
      fontSize: 14,
      color: "#333",
      fontWeight: "500",
   },
   mobileInput: {
      flex: 1,
      padding: 12,
      fontSize: 16,
      color: "#333",
   },
   errorText: {
      color: "#ff0000",
      fontSize: 12,
      marginTop: 4,
   },
});
