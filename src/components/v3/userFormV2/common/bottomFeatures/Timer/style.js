import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
   tmrCount: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      gap: 10,
   },
   tmrCountSpan: {
      backgroundColor: "rgba(230, 87, 51, 0.15)",
      width: 35,
      height: 25,
      alignItems: "center",
      justifyContent: "center",
      fontSize: 18,
      fontWeight: "600",
      borderRadius: 3,
      textAlign: "center",
      lineHeight: 25,
   },
   tmrCountColon: {
      fontSize: 18,
      fontWeight: "600",
      marginHorizontal: 5,
   },
});
