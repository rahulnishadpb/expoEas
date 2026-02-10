import { StyleSheet, Platform } from "react-native";
import getColors from "../../../../utilities/Color";

const Colors = getColors();

const styles = StyleSheet.create({
  container: {
    marginTop: 20,
    padding: 16,
  },
  signatureUpload: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 24,
    paddingVertical: 16,
    paddingHorizontal: 20,
    backgroundColor: Colors.GREEN || "#E8F5E9",
    borderRadius: 8,
    borderLeftWidth: 4,
    borderLeftColor: Colors.GREEN || "#4CAF50",
  },
  successIcon: {
    width: 37,
    height: 32,
    marginRight: 12,
    tintColor: Colors.GREEN || "#4CAF50",
  },
  signatureUploadText: {
    fontSize: 16,
    fontWeight: "600",
    color: Colors.WHITE || "#2E7D32",
    flex: 1,
  },
  footer: {
    gap: 12,
  },
  transparentButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.LIGHT_GRAY || "#E0E0E0",
    backgroundColor: Colors.WHITE || "#FFFFFF",
  },
  buttonIcon: {
    width: 16,
    height: 16,
    marginRight: 8,
    tintColor: Colors.V2_Text || Colors.BLACK || "#333333",
  },
  transparentButtonText: {
    fontSize: 14,
    fontWeight: "500",
    color: Colors.V2_Text || Colors.BLACK || "#333333",
  },
  processingContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    backgroundColor: Colors.LIGHT_GRAY || "#F5F5F5",
  },
  processingText: {
    fontSize: 14,
    fontWeight: "500",
    color: Colors.V2_Text || Colors.BLACK || "#333333",
    marginRight: 12,
  },
  dotsAnimation: {
    width: 20,
    height: 20,
    justifyContent: "center",
    alignItems: "center",
  },
  proceedButtonContainer: {
    marginTop: 8,
  },
  proceedButton: {
    backgroundColor: Colors.BLUE10 || "#007AFF",
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  proceedButtonText: {
    fontSize: 16,
    fontWeight: "600",
    color: Colors.WHITE || "#FFFFFF",
  },
});

export default styles;

