import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
   container: {
      flex: 1,
      backgroundColor: "#ffffff",
   },
   cardField: {
      flex: 1,
      padding: 16,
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
      marginTop: 16,
   },
   screenError: {
      color: "#ff0000",
      fontSize: 14,
      textAlign: "center",
      marginTop: 16,
   },
   cardBottom: {
      padding: 16,
      backgroundColor: "#f8f9fa",
   },
   cardBanner: {
      alignItems: "center",
      marginBottom: 16,
   },
   bannerImage: {
      width: "100%",
      height: 100,
   },
});
