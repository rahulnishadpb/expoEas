import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
   fieldSummary: {
      marginBottom: 20,
   },
   fieldSummaryCard: {
      flexDirection: "row",
      flexWrap: "wrap",
      rowGap: 15,
   },
   fieldSummaryWrapper: {
      width: "100%",
   },
   preSeparator: {
      position: "relative",
      marginBottom: 15,
   },
   preSeparatorText: {
      fontSize: 14,
      lineHeight: 14,
      fontWeight: "500",
      color: "#000",
      backgroundColor: "#fff",
      zIndex: 1,
   },
   fieldSummaryBox: {
      flexDirection: "row",
      flexWrap: "wrap",
      gap: 15,
   },
   fieldSummaryItems: {
      fontSize: 12,
      lineHeight: 12,
      fontWeight: "500",
      backgroundColor: "#eceef0",
      color: "#8d8d8d",
      padding: 6,
      paddingHorizontal: 15,
      borderRadius: 30,
      maxWidth: 125,
   },
   activeField: {
      backgroundColor: "#f1f6fe",
      color: "#0065ff",
   },
   fieldValue: {
      fontSize: 12,
      lineHeight: 12,
      fontWeight: "500",
      color: "#8d8d8d",
   },
   fieldSummaryBottom: {
      alignItems: "center",
      marginTop: -10,
   },
   btnBgBorder: {
      fontSize: 12,
      lineHeight: 12,
      fontWeight: "500",
      backgroundColor: "#ffffff",
      borderWidth: 1,
      borderColor: "#0065ff",
      color: "#0065ff",
      padding: 5,
      paddingHorizontal: 10,
      borderRadius: 30,
      width: 110,
      alignItems: "center",
      justifyContent: "center",
   },
   btnText: {
      fontSize: 12,
      lineHeight: 12,
      fontWeight: "500",
      color: "#0065ff",
   },
});
