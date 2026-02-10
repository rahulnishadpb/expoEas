import { StyleSheet } from "react-native";
import getColors from '../../../../../../utilities/Color';

const Colors = getColors();

export const styles = StyleSheet.create({
   container: {
      marginBottom: 20,
   },
   fieldHeading: {
      fontSize: 16,
      fontWeight: "600",
      color: "#333",
      marginBottom: 8,
   },
   inputWrapper: {
      position: "relative",
      width: "100%",
   },
   inputContainer: {
      position: "relative",
      flexDirection: "row",
      alignItems: "center",
      height: 55,
      borderWidth: 0.8,
      borderColor: Colors.Border_Gray,
      borderRadius: 8,
      backgroundColor: Colors.WHITE,
   },
   floatingLabel: {
      position: "absolute",
      backgroundColor: Colors.WHITE,
      left: 22,
      top: -10,
      zIndex: 999,
      paddingHorizontal: 8,
      fontSize: 14,
   },
   countryCodeContainer: {
      flexDirection: "row",
      alignItems: "center",
      paddingLeft: 20,
      paddingRight: 12,
      height: 55,
      backgroundColor: Colors.WHITE,
      borderTopLeftRadius: 8,
      borderBottomLeftRadius: 8,
   },
   countryCodeIcon: {
      marginRight: 4,
      width: 18,
      height: 18,
   },
   countryCodeText: {
      fontSize: 14,
      color: Colors.BLACK,
      fontWeight: "400",
      marginRight: 8,
   },
   separator: {
      width: 1,
      height: 24,
      backgroundColor: Colors.Border_Gray,
      marginRight: 0,
   },
   textInput: {
      flex: 1,
      paddingHorizontal: 20,
      paddingVertical: 0,
      fontSize: 14,
      color: Colors.BLACK,
      textAlignVertical: "center",
      includeFontPadding: false,
   },
   focusedBorder: {
      borderColor: Colors.BLUE_D1,
      borderWidth: 0.8,
   },
   errorBorder: {
      borderColor: Colors.RED,
      borderWidth: 0.8,
   },
   successBorder: {
      borderColor: Colors.GREEN || "#28a745",
      borderWidth: 0.8,
   },
   errorText: {
      color: Colors.RED,
      fontSize: 12,
      marginTop: 4,
      textAlign: "right",
   },
   spamText: {
      color: "#666",
      fontSize: 12,
      marginTop: 4,
      fontStyle: "italic",
   },
   disabledContainer: {
      backgroundColor: "#eee",
      borderColor: "#ccc",
      opacity: 0.6,
   },
   disabledTextInput: {
      color: "#999",
   },
   disabledLabel: {
      color: "#999",
   },
   disabledCountryCode: {
      color: "#999",
   },
   disabledCountryCodeContainer: {
      backgroundColor: "#eee",
   },
});
