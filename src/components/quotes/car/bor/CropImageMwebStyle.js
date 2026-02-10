import { StyleSheet, Platform } from "react-native";
import getColors from "../../../../utilities/Color";

const Colors = getColors();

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
    marginBottom: 16,
  },
  cropText: {
    fontSize: 16,
    fontWeight: "600",
    color: Colors.V2_Text || Colors.BLACK || "#333333",
  },
  drawSection: {
    flex: 1,
    minHeight: 200,
    marginBottom: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.LIGHT_GRAY || "#E0E0E0",
    overflow: "hidden",
  },
  infoSection: {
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
  buttonNext: {
    backgroundColor: Colors.BLUE10 || "#007AFF",
  },
  buttonNextText: {
    fontSize: 16,
    fontWeight: "600",
    color: Colors.WHITE || "#FFFFFF",
  },
});

export default styles;

