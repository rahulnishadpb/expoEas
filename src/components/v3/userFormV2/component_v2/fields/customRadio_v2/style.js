import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
   radioSectionMain: {
      marginBottom: 20,
   },
   radioUiTitle: {
      fontSize: 16,
      fontWeight: "600",
      color: "#333",
      marginBottom: 8,
   },
   radioUiTitleSub: {
      fontSize: 14,
      color: "#666",
      marginBottom: 12,
   },
   customeRadioWrapper: {
      // Container for radio options
   },
   labelRadioItems: {
      marginBottom: 12,
   },
   customeRadioBlock: {
      flexDirection: "row",
      alignItems: "center",
      padding: 12,
      borderWidth: 1,
      borderColor: "#ddd",
      borderRadius: 8,
      backgroundColor: "#fff",
   },
   radioCircleUi: {
      width: 20,
      height: 20,
      borderRadius: 10,
      borderWidth: 2,
      borderColor: "#ddd",
      marginRight: 12,
   },
   radioCircleSelected: {
      borderColor: "#0065ff",
      backgroundColor: "#0065ff",
   },
   radioImage: {
      width: 24,
      height: 24,
      marginRight: 8,
   },
   labelSpanBlock: {
      fontSize: 16,
      color: "#333",
      flex: 1,
   },
   descriptionText: {
      fontSize: 14,
      color: "#666",
      marginTop: 4,
   },
   radioError: {
      color: "#ff0000",
      fontSize: 12,
      marginTop: 4,
   },
});
