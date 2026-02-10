import { StyleSheet, Platform, Dimensions } from "react-native";
import getColors from "../../../../utilities/Color";

const Colors = getColors();
const { width: SCREEN_WIDTH } = Dimensions.get("window");

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.WHITE || "#FFFFFF",
    borderRadius: 12,
    ...Platform.select({
      ios: {
        shadowColor: Colors.BLACK || "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
      },
      android: {
        elevation: 5,
      },
    }),
  },
  header: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: Colors.LIGHT_GRAY || "#E0E0E0",
  },
  headerButton: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 6,
    backgroundColor: Colors.BLUE10 || "#007AFF",
    alignSelf: "flex-start",
  },
  headerButtonText: {
    fontSize: 14,
    fontWeight: "600",
    color: Colors.WHITE || "#FFFFFF",
  },
  body: {
    flex: 1,
    padding: 16,
  },
  bodyInner: {
    flex: 1,
  },
  clearSection: {
    alignItems: "flex-end",
    marginBottom: 12,
  },
  clearButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.LIGHT_GRAY || "#E0E0E0",
    justifyContent: "center",
    alignItems: "center",
  },
  clearIcon: {
    width: 21,
    height: 20,
    tintColor: Colors.BLACK || "#000000",
  },
  drawSection: {
    flex: 1,
    minHeight: 210,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.LIGHT_GRAY || "#E0E0E0",
    overflow: "hidden",
    backgroundColor: Colors.WHITE || "#FFFFFF",
  },
  signatureCanvas: {
    flex: 1,
    width: "100%",
    height: 210,
  },
  infoSection: {
    marginTop: 16,
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: Colors.LIGHT_GRAY || "#F5F5F5",
    borderRadius: 8,
  },
  requiredSign: {
    fontSize: 14,
    color: Colors.V2_Text || Colors.BLACK || "#333333",
  },
  requiredSignStrong: {
    fontWeight: "bold",
  },
  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: Colors.LIGHT_GRAY || "#E0E0E0",
    gap: 12,
  },
  button: {
    flex: 1,
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  buttonCancel: {
    backgroundColor: Colors.WHITE || "#FFFFFF",
    borderWidth: 1,
    borderColor: Colors.BLACK || "#000000",
  },
  buttonCancelText: {
    fontSize: 16,
    fontWeight: "600",
    color: Colors.BLACK || "#000000",
  },
  buttonSave: {
    backgroundColor: Colors.BLUE10 || "#007AFF",
  },
  buttonDisabled: {
    backgroundColor: Colors.LIGHT_GRAY || "#E0E0E0",
    opacity: 0.6,
  },
  buttonSaveText: {
    fontSize: 16,
    fontWeight: "600",
    color: Colors.WHITE || "#FFFFFF",
  },
  buttonSaveTextDisabled: {
    color: Colors.GRAY1 || "#666666",
  },
});

export default styles;

