import { StyleSheet, Dimensions } from "react-native";
import getColors from '../../../../../../utilities/Color';

const { width: screenWidth } = Dimensions.get("window");
const Colors = getColors();

export const styles = StyleSheet.create({
   customDateRange: {
      width: "100%",
      marginBottom: 20,
      backgroundColor: "#ffffff",
   },
   customDateRangeTitle: {
      fontSize: 18,
      fontWeight: "600",
      color: "#1A2B49",
      marginBottom: 20,
      textAlign: "center",
   },
   customDateRangeDescription: {
      fontSize: 14,
      color: "#666666",
      marginBottom: 15,
      textAlign: "center",
   },
   dateRangeWrapper: {
      flexDirection: "row",
      justifyContent: "space-between",
      gap: 15,
      marginBottom: 10,
      // paddingHorizontal: 20,
   },
   dateInputContainer: {
      flex: 1,
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      borderWidth: 0.8,
      borderColor: Colors.Border_Gray,
      borderRadius: 10,
      paddingHorizontal: 15,
      paddingVertical: 12,
      backgroundColor: Colors.WHITE,
      height: 55,
   },
   dateInputContainerFocused: {
      borderColor: Colors.BLUE_D1,
      borderWidth: 0.8,
   },
   dateInputContainerError: {
      borderColor: Colors.RED,
      borderWidth: 0.8,
   },
   dateValue: {
      fontSize: 14,
      lineHeight: 14,
      color: Colors.V2_Text,
      fontWeight: "normal",
      flex: 1,
   },
   dateValuePlaceholder: {
      color: Colors.GRAY1,
   },
   calendarIcon: {
      marginLeft: 10,
   },
   inputError: {
      color: Colors.RED,
      fontSize: 12,
      marginTop: 4,
      marginHorizontal: 20,
   },
   durationTrip: {
      marginTop: 10,
      marginBottom: 20,
      paddingVertical: 10,
      alignItems: "center",
   },
   durationText: {
      fontSize: 14,
      lineHeight: 14,
      color: "#000000",
      textAlign: "center",
   },
   durationBold: {
      fontWeight: "bold",
      color: "#000000",
   },
   // Modal styles
   modalOverlay: {
      flex: 1,
      backgroundColor: "rgba(0, 0, 0, 0.5)",
      justifyContent: "center",
      alignItems: "center",
   },
   modalContent: {
      backgroundColor: "#ffffff",
      borderRadius: 8,
      padding: 20,
      width: screenWidth > 768 ? 714 : screenWidth - 40,
      maxWidth: 714,
      shadowColor: "#000",
      shadowOffset: {
         width: 0,
         height: 2,
      },
      shadowOpacity: 0.25,
      shadowRadius: 3.84,
      elevation: 5,
   },
   modalHeader: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: 20,
      paddingBottom: 15,
      borderBottomWidth: 1,
      borderBottomColor: "#E4E4E4",
   },
   modalTitle: {
      fontSize: 18,
      fontWeight: "600",
      color: "#1A2B49",
   },
});
