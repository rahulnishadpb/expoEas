import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
   navgationSection: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      width: "100%",
      backgroundColor: "#ffffff",
      paddingHorizontal: 20,
   },
   btnNext: {
      fontSize: 14,
      lineHeight: 14,
      color: "#0065ff",
      fontWeight: "600",
      backgroundColor: "transparent",
      borderWidth: 0,
      flexDirection: "row",
      alignItems: "center",
      columnGap: 16,
      textTransform: "capitalize",
      height: 33,
   },
   btnBack: {
      fontSize: 14,
      lineHeight: 14,
      color: "#0065ff",
      fontWeight: "600",
      backgroundColor: "transparent",
      borderWidth: 0,
      flexDirection: "row",
      alignItems: "center",
      columnGap: 16,
      textTransform: "capitalize",
      height: 33,
   },
   btnText: {
      fontSize: 18,
      lineHeight: 18,
      color: "#0065ff",
      fontWeight: "600",
   },
   arrowNav: {
      alignItems: "center",
      backgroundColor: "#0065ff",
      height: 2,
      width: 22,
      position: "relative",
   },
   formNavComponent: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      padding: 10,
   },
   btnBtnNave: {
      // Web navigation button styles
   },
});
