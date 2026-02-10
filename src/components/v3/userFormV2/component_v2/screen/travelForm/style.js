import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
   errorText: {
      fontSize: 16,
      color: "red",
      textAlign: "center",
      padding: 20,
   },
   travelCardFull: {
      flex: 1,
      backgroundColor: "#ffffff",
   },
   travelFormikContainer: {
      flex: 1,
      backgroundColor: "#ffffff",
   },
   travelCardField: {
      paddingHorizontal: 20,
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
      paddingVertical: 30,
      marginTop: 10,
   },
   fieldsWrapper: {
   },
   screenError: {
      color: "red",
      fontSize: 14,
      textAlign: "center",
      marginTop: 10,
   },
   titlePHeading: {
      fontSize: 18,
      fontWeight: "600",
      color: "#333",
      marginBottom: 20,
   },
});
