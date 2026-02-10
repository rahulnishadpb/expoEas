import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
   countryPages: {
      position: "relative",
   },
   selectTitle: {
      fontSize: 16,
      fontWeight: "600",
      color: "#333",
      marginBottom: 12,
      position: "relative",
   },
   destPickDropContainer: {
      flexDirection: "row",
      flexWrap: "wrap",
      gap: 10,
   },
   nameInputFld: {
      flexDirection: "row",
      alignItems: "center",
      padding: 12,
      backgroundColor: "#fff",
      borderWidth: 1,
      borderColor: "#ddd",
      borderRadius: 8,
      minWidth: 120,
   },
   disableLbl: {
      backgroundColor: "#f5f5f5",
      opacity: 0.6,
   },
   optionText: {
      fontSize: 14,
      color: "#333",
      flex: 1,
   },
   disabledText: {
      color: "#999",
   },
   clsBtnInp: {
      width: 24,
      height: 24,
      backgroundColor: "#0065ff",
      borderRadius: 12,
      alignItems: "center",
      justifyContent: "center",
      marginLeft: 8,
   },
   clsBtnInpText: {
      color: "#fff",
      fontSize: 16,
      fontWeight: "bold",
   },
   inputError: {
      color: "#ff0000",
      fontSize: 12,
      marginTop: 8,
   },
});
