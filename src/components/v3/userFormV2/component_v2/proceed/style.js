import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
   buttonSection: {
      // padding: 20,
      paddingTop: 10,
   },
   btnPrimary: {
      backgroundColor: "#E65733", // Orange theme color
      paddingVertical: 15,
      paddingHorizontal: 30,
      borderRadius: 6,
      alignItems: "center",
      justifyContent: "center",
   },
   btnText: {
      color: "#ffffff",
      fontSize: 16,
      fontWeight: "600",
   },

   carBtnPrimary: {
      backgroundColor: '#fff3f0',
      paddingVertical: 15,
      paddingHorizontal: 30,
      borderRadius: 6,
      alignItems: "center",
      justifyContent: "center",
      borderWidth: 1,
      borderColor: '#e65733'
   },
   carBtnText: {
      color: "#e65733",
      fontSize: 16,
      fontWeight: "600",
   },

   healthBtnPrimary: {
      backgroundColor: '#0065ff',
      paddingVertical: 15,
      paddingHorizontal: 30,
      borderRadius: 6,
      alignItems: "center",
      justifyContent: "center",
      borderWidth: 1,
      borderColor: '#0065ff'
   },
   // Disabled state
   btnPrimaryDisabled: {
      backgroundColor: "#cccccc",
      opacity: 0.6,
   },
   btnTextDisabled: {
      color: "#666666",
   },
});
