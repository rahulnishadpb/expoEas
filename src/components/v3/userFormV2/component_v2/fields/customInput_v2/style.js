import { StyleSheet } from "react-native";
import getColors from '../../../../../../utilities/Color';

const Colors = getColors();

export const styles = StyleSheet.create({
   fieldControl: {
      marginBottom: 25,
   },
   selectTitle: {
      marginBottom: 16,
   },
   fieldHeading: {
      fontSize: 18,
      fontWeight: "600",
      color: "#444",
      marginBottom: 16,
   },
   inputWrapper: {
      position: "relative",
      width: "100%",
   },
   inputContainer: {
      position: "relative",
      width: "100%",
      height: 55,
      justifyContent: "center",
   },
   textInput: {
      height: 55,
      fontSize: 14,
      paddingLeft: 16,
      justifyContent: "center",
      fontWeight: "normal",
      color: Colors.V2_Text,
      borderWidth: 0.8,
      borderColor: Colors.Border_Gray,
      borderRadius: 10,
      backgroundColor: Colors.WHITE,
      width: "100%",
   },
   textInputFocused: {
      borderColor: Colors.BLUE_D1,
      borderWidth: 0.8,
   },
   floatingLabel: {
      position: "absolute",
      top: 16,
      left: 15,
      backgroundColor: Colors.WHITE,
      zIndex: 1,
      fontSize: 14,
      paddingVertical: 0,
      lineHeight: 14,
      paddingHorizontal: 6,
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
   infoText: {
      color: Colors.GRAY1,
      fontSize: 12,
      marginTop: 4,
   },
});
