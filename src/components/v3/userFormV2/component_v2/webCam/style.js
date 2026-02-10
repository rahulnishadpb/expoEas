import { StyleSheet, Dimensions } from "react-native";

const { width, height } = Dimensions.get("window");

export const styles = StyleSheet.create({
   container: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
   },
   videoMain: {
      flex: 1,
      backgroundColor: "#000",
   },
   videoMainBody: {
      flex: 1,
      position: "relative",
   },
   videoContainer: {
      flex: 1,
      position: "relative",
   },
   camera: {
      flex: 1,
   },
   videoOverlay: {
      position: "absolute",
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      borderWidth: 2,
      borderColor: "#fff",
      borderRadius: 10,
   },
   btnCapture: {
      position: "absolute",
      bottom: 50,
      alignSelf: "center",
      width: 80,
      height: 80,
      borderRadius: 40,
      backgroundColor: "rgba(255, 255, 255, 0.3)",
      justifyContent: "center",
      alignItems: "center",
   },
   captureField: {
      width: 60,
      height: 60,
      borderRadius: 30,
      backgroundColor: "#fff",
   },
   btnCaptureClose: {
      position: "absolute",
      top: 50,
      right: 20,
      width: 40,
      height: 40,
      borderRadius: 20,
      backgroundColor: "rgba(0, 0, 0, 0.5)",
      justifyContent: "center",
      alignItems: "center",
   },
   btnCaptureLine: {
      width: 20,
      height: 2,
      backgroundColor: "#fff",
      transform: [{ rotate: "45deg" }],
   },
   btnFlipCamera: {
      position: "absolute",
      top: 50,
      left: 20,
      padding: 10,
      backgroundColor: "rgba(0, 0, 0, 0.5)",
      borderRadius: 5,
   },
   btnFlipText: {
      color: "#fff",
      fontSize: 14,
   },
});
