import { StyleSheet, Dimensions } from "react-native";

const { width: screenWidth } = Dimensions.get("window");
const isMobile = screenWidth < 768;

export const styles = StyleSheet.create({
   container: {
      width: "100%",
   },
   topSection: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      marginBottom: 31,
      gap: 5,
   },
   title: {
      fontSize: isMobile ? 14 : 22,
      lineHeight: isMobile ? 20 : 28,
      fontWeight: "500",
      color: "#253858",
      flex: 1,
   },
   incrementDecrement: {
      flexDirection: "row",
      alignItems: "center",
      gap: 5,
   },
   incrementDecrementButton: {
      width: 32,
      height: 32,
      borderRadius: 4,
      backgroundColor: "#0065FF",
      alignItems: "center",
      justifyContent: "center",
   },
   incrementDecrementButtonDisabled: {
      backgroundColor: "#D2D9E1",
      opacity: 0.6,
   },
   incrementDecrementButtonText: {
      fontSize: 18,
      lineHeight: 18,
      color: "#ffffff",
      fontWeight: "600",
   },
   incrementDecrementCount: {
      fontSize: 16,
      lineHeight: 16,
      fontWeight: "600",
      color: "#253858",
      minWidth: 30,
      textAlign: "center",
   },
   section: {
      flexDirection: "row",
      flexWrap: "wrap",
      columnGap: 15,
      rowGap: 30,
      marginBottom: 20,
   },
   field: {
      flexDirection: isMobile ? "column" : "row",
      alignItems: isMobile ? "flex-start" : "center",
      justifyContent: "space-between",
      gap: 15,
      width: isMobile ? "100%" : "48%",
   },
   fieldLabel: {
      fontSize: 14,
      lineHeight: 14,
      fontWeight: "500",
      color: "#253858",
      width: isMobile ? "100%" : undefined,
      flex: isMobile ? 0 : 1,
      marginBottom: isMobile ? 8 : 0,
   },
   fieldRight: {
      width: isMobile ? "100%" : 272,
      flexShrink: 0,
   },
   fieldRightFullWidth: {
      width: "100%",
   },
   inputError: {
      fontSize: 12,
      lineHeight: 12,
      fontWeight: "600",
      color: "#BE3144",
      marginTop: 10,
      textAlign: "right",
   },
});
