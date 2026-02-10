import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
   container: {
      flex: 1,
      backgroundColor: "#ffffff",
   },
   cardRight: {
      flex: 1,
   },
   fieldContainer: {
      flex: 1,
      paddingHorizontal: 16,
   },
   fieldsWrapper: {
      marginTop: 16,
   },
   cardBox: {
      backgroundColor: "#fff",
      borderRadius: 6,
      shadowColor: "#000",
      shadowOffset: {
         width: 0,
         height: 2,
      },
      shadowOpacity: 0.2,
      shadowRadius: 4,
      elevation: 3,
      marginHorizontal: 16,
      paddingVertical: 20,
      marginTop: 10,
   },
   screenError: {
      color: "#ff0000",
      fontSize: 14,
      textAlign: "center",
      marginTop: 16,
   },
});
