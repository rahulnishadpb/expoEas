import { StyleSheet } from "react-native";
import getColors from '../../../../../../utilities/Color';

const Colors = getColors();

export const styles = StyleSheet.create({
   customViewMoreCheckbox: {
      marginBottom: 15,
   },
   checkingSection: {
      flexDirection: "row",
      alignItems: "flex-start",
      flexWrap: "wrap",
   },
   checkboxError: {
      borderColor: Colors.RED,
   },
   cutomeNoteField: {
      marginRight: 12,
      marginTop: 0,
   },
   checkbox: {
      width: 20,
      height: 20,
      borderWidth: 0.8,
      borderColor: Colors.Border_Gray,
      borderRadius: 4,
      backgroundColor: Colors.WHITE,
      alignItems: "center",
      justifyContent: "center",
   },
   checkboxChecked: {
      backgroundColor: Colors.BLUE_D1,
      borderColor: Colors.BLUE_D1,
   },
   noteFieldSize: {
      // Additional styling if needed
   },
   customeNote: {
      flex: 1,
      flexShrink: 1,
      marginTop: 100,
   },
   noteText: {
      fontSize: 12,
      color: Colors.BLACK,
      lineHeight: 18,
   },
});
