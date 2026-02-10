import { StyleSheet, Platform } from "react-native";
import getColors from "../../../../utilities/Color";

const Colors = getColors();

const styles = StyleSheet.create({
  container: {
    marginTop: 20,
  },
  digitalSign: {
    position: "relative",
  },
  digitalSignButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 14,
    paddingHorizontal: 20,
    backgroundColor: Colors.BLUE10 || "#007AFF",
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.BLUE10 || "#007AFF",
  },
  digitalSignButtonDisabled: {
    backgroundColor: Colors.LIGHT_GRAY || "#E0E0E0",
    borderColor: Colors.LIGHT_GRAY || "#E0E0E0",
    opacity: 0.6,
  },
  uploadIcon: {
    width: 17,
    height: 22,
    marginRight: 8,
    tintColor: Colors.WHITE || "#FFFFFF",
  },
  buttonText: {
    fontSize: 16,
    fontWeight: "600",
    color: Colors.WHITE || "#FFFFFF",
  },
  buttonTextDisabled: {
    color: Colors.GRAY1 || "#666666",
  },
  tooltipButton: {
    position: "absolute",
    right: 16,
    top: "50%",
    transform: [{ translateY: -11 }],
    width: 22,
    height: 22,
    justifyContent: "center",
    alignItems: "center",
  },
  infoIcon: {
    width: 22,
    height: 22,
    tintColor: Colors.GRAY1 || "#666666",
  },
  tooltipContainer: {
    position: "absolute",
    top: "100%",
    left: 0,
    right: 0,
    marginTop: 8,
    padding: 12,
    backgroundColor: Colors.WHITE || "#FFFFFF",
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.LIGHT_GRAY || "#E0E0E0",
    ...Platform.select({
      ios: {
        shadowColor: Colors.BLACK || "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
      },
      android: {
        elevation: 3,
      },
    }),
    zIndex: 10,
  },
  tooltipListItem: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 8,
  },
  bullet: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: Colors.BLACK || "#000000",
    marginTop: 6,
    marginRight: 8,
  },
  tooltipText: {
    flex: 1,
    fontSize: 14,
    color: Colors.V2_Text || Colors.BLACK || "#333333",
    lineHeight: 20,
  },
});

export default styles;

