import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
   container: {
      flex: 1,
   },
   screenContainer: {
      flex: 1,
      backgroundColor: "#ffffff",
   },
   marketingPage: {
      // Marketing page specific styles
   },
   // Offer component styles
   timerContainer: {
      backgroundColor: "#f8f9fa",
      padding: 16,
      borderTopWidth: 1,
      borderTopColor: "#e9ecef",
   },
   timerContent: {
      alignItems: "center",
   },
   offerTextContainer: {
      flexDirection: "row",
      alignItems: "center",
      marginBottom: 12,
   },
   percentageIcon: {
      width: 20,
      height: 20,
      marginRight: 8,
   },
   offerText: {
      fontSize: 14,
      color: "#333333",
      flex: 1,
   },
   offerTextBold: {
      fontWeight: "bold",
   },
   timerEnd: {
      flexDirection: "row",
      alignItems: "center",
   },
   timerEndText: {
      fontSize: 14,
      color: "#666666",
      marginRight: 8,
   },
});
