import { StyleSheet, Platform } from "react-native";
import getColors from "../../../../utilities/Color";

const Colors = getColors();

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.WHITE || "#FFFFFF",
    borderRadius: 12,
    padding: 20,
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
  prevUploadedSection: {
    marginBottom: 20,
    padding: 16,
    backgroundColor: Colors.LIGHT_GRAY || "#F5F5F5",
    borderRadius: 8,
  },
  prevUploadedText: {
    fontSize: 16,
    fontWeight: "600",
    color: Colors.V2_Text || Colors.BLACK || "#333333",
    marginBottom: 12,
  },
  prevUploadedFlex: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  prevUploadedImage: {
    flex: 1,
    marginRight: 12,
  },
  signatureImage: {
    width: 173,
    height: 59,
    borderRadius: 4,
  },
  nextButton: {
    backgroundColor: Colors.BLUE10 || "#007AFF",
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  nextButtonText: {
    color: Colors.WHITE || "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: Colors.LIGHT_GRAY || "#E0E0E0",
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: Colors.V2_Text || Colors.BLACK || "#333333",
  },
  closeButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: Colors.LIGHT_GRAY || "#E0E0E0",
    justifyContent: "center",
    alignItems: "center",
  },
  closeIcon: {
    width: 16,
    height: 16,
  },
  body: {
    flex: 1,
  },
  signOptions: {
    gap: 12,
  },
  signOptionItem: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    backgroundColor: Colors.WHITE || "#FFFFFF",
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.LIGHT_GRAY || "#E0E0E0",
  },
  menuIcon: {
    width: 20,
    height: 20,
    marginRight: 12,
  },
  signOptionText: {
    fontSize: 16,
    color: Colors.V2_Text || Colors.BLACK || "#333333",
    flex: 1,
  },
  errorContainer: {
    marginTop: 16,
    padding: 12,
    backgroundColor: Colors.RED || "#FFE5E5",
    borderRadius: 8,
    borderLeftWidth: 4,
    borderLeftColor: Colors.RED || "#FF0000",
  },
  errorText: {
    fontSize: 14,
    color: Colors.RED || "#FF0000",
    fontWeight: "500",
  },
});

export default styles;

