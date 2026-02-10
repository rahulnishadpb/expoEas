import { StyleSheet } from "react-native";
import getColors from '../../../../../../utilities/Color';

const Colors = getColors();

export const styles = StyleSheet.create({
   incomeSection: {
      marginBottom: 25,
   },
   inputWrapper: {
      width: "100%",
      marginBottom: 15,
   },
   horizontalContainer: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
   },
   label: {
      fontSize: 14,
      color: "#333",
      fontWeight: "400",
      flex: 1,
      marginRight: 12,
   },
   labelError: {
      color: "#ff0000",
   },
   textInput: {
      borderWidth: 0.8,
      borderColor: Colors.Border_Gray,
      borderRadius: 10,
      padding: 8,
      fontSize: 14,
      backgroundColor: Colors.WHITE,
      minWidth: 120,
      textAlign: "center",
   },
   textInputFocused: {
      borderColor: Colors.BLUE_D1,
      borderWidth: 0.8,
   },
   errorBorder: {
      borderColor: Colors.RED,
      borderWidth: 0.8,
   },
   rangesContainer: {
      marginBottom: 10,
   },
   incomeBlock: {
      paddingVertical: 8,
      paddingHorizontal: 4,
      marginRight: 8,
      borderWidth: 0.5,
      borderColor: "#666",
      borderRadius: 4,
      backgroundColor: "#fff",
      minWidth: 65,
      alignItems: "center",
      justifyContent: "center",
   },
   selectedIncomeBlock: {
      borderColor: Colors.BLUE_D1,
      backgroundColor: Colors.BLUE_D1,
      borderWidth: 0.8,
   },
   incomeRangeText: {
      fontSize: 14,
      color: "#333",
      textAlign: "center",
      fontWeight: "400",
   },
   selectedIncomeRangeText: {
      color: "#fff",
      fontWeight: "500",
   },
   errorText: {
      color: Colors.RED,
      fontSize: 12,
      marginTop: 4,
      textAlign: "right",
   },
});
