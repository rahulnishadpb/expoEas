import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
   customFamilyDetails: {
      width: "100%",
      backgroundColor: "#ffffff",
      flex: 1,
   },
   scrollContent: {
      flexGrow: 1,
      paddingBottom: 20,
   },
   customFamilyDetailsTitle: {
      fontSize: 22,
      lineHeight: 22,
      fontWeight: "600",
      textAlign: "center",
      marginBottom: 30,
      color: "#1A2B49", // var(--typo-color-catalina-blue)
   },
   customFamilyDetailsDescription: {
      fontSize: 15,
      lineHeight: 15,
      textAlign: "center",
      fontWeight: "400",
      color: "#000000",
      marginBottom: 30,
   },
   customFamilyDetailsCheckboxlist: {
      width: "100%",
      // marginBottom: 30,
   },
   customFamilyDetailsCheckbox: {
      width: "100%",
      marginBottom: 20,
   },
   checkboxMd: {
      width: "100%",
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
   },
   checkboxMdDisabled: {
      opacity: 0.5,
   },
   checkboxLabel: {
      flexDirection: "row",
      alignItems: "center",
      flex: 1,
   },
   checkboxMdBox: {
      width: 23,
      height: 23,
      borderRadius: 3,
      borderWidth: 1,
      borderColor: "#D2D9E1",
      alignItems: "center",
      justifyContent: "center",
      marginRight: 10,
   },
   checkboxMdBoxChecked: {
      borderColor: "#00BA44",
      backgroundColor: "#00BA44",
   },
   checkmarkIcon: {
      position: "relative",
      top: -1,
   },
   labelText: {
      fontSize: 16,
      lineHeight: 16,
      fontWeight: "400",
      color: "#4E5C76",
   },
   increDecre: {
      flexDirection: "row",
      alignItems: "center",
      gap: 10,
   },
   increDecreButton: {
      width: 32,
      height: 32,
      borderRadius: 16,
      backgroundColor: "#0065FF",
      alignItems: "center",
      justifyContent: "center",
   },
   increDecreButtonDisabled: {
      backgroundColor: "#D2D9E1",
      opacity: 0.6,
   },
   increDecreButtonText: {
      fontSize: 18,
      lineHeight: 18,
      color: "#ffffff",
      fontWeight: "600",
   },
   increDecreCount: {
      fontSize: 16,
      lineHeight: 16,
      fontWeight: "600",
      color: "#1A2B49",
      minWidth: 20,
      textAlign: "center",
   },
   checkboxlistOption: {
      width: "100%",
      flexDirection: "row",
      flexWrap: "wrap",
      gap: 15,
      alignItems: "flex-end",
      marginTop: 15,
   },
   inputError: {
      fontSize: 12,
      lineHeight: 12,
      fontWeight: "600",
      color: "#BE3144",
      marginTop: 20,
      textAlign: "right",
   },
   // Responsive widths for child fields
   width50: {
      width: 249,
   },
   widthRemaining: {
      flex: 1,
      minWidth: 200,
   },
   // For son/daughter full width fields
   fullWidthChild: {
      width: "100%",
   },
   // For son/daughter half width fields
   halfWidthChild: {
      width: "48%",
   },
});
