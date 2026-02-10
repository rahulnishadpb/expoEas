import { StyleSheet } from "react-native";
import getColors from "../../../../../utilities/Color";

const Colors = getColors();

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: Colors.WHITE || "#FFFFFF",
    minHeight: 200,
  },
  fullImage: {
    width: "100%",
    height: "100%",
    minHeight: 200,
  },
  croppedImage: {
    width: "100%",
    height: "100%",
    minHeight: 200,
    maxHeight: 400,
  },
  loadingOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(255, 255, 255, 0.7)",
    justifyContent: "center",
    alignItems: "center",
  },
});

export default styles;

