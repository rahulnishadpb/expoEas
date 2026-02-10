import { StyleSheet, Platform } from "react-native";
import getColors from "../../../../utilities/Color";

const Colors = getColors();

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalInner: {
    backgroundColor: Colors.WHITE || "#FFFFFF",
    borderRadius: 12,
    width: "90%",
    maxWidth: 600,
    maxHeight: "98%",
    minHeight: 500,
    flexDirection: "column",
    overflow: "hidden",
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
  closeModalContainer: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: 60,
    zIndex: 10,
  },
  backdrop: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  closeButton: {
    position: "absolute",
    top: 16,
    right: 16,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: Colors.LIGHT_GRAY || "#E0E0E0",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 11,
  },
  closeIcon: {
    width: 16,
    height: 16,
  },
  modalBody: {
    flex: 1,
    padding: 20,
    minHeight: 0,
  },
  header: {
    marginBottom: 20,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: Colors.V2_Text || Colors.BLACK || "#333333",
  },
  scrollView: {
    flexGrow: 1,
    flexShrink: 1,
    minHeight: 0,
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: 20,
  },
  formContainer: {
    marginBottom: 20,
  },
  disclaimerContainer: {
    marginTop: 16,
    marginBottom: 20,
    padding: 12,
    backgroundColor: Colors.LIGHT_GRAY || "#F5F5F5",
    borderRadius: 8,
  },
  disclaimerText: {
    fontSize: 14,
    color: Colors.V2_Text || Colors.BLACK || "#333333",
    lineHeight: 20,
  },
  disclaimerStrong: {
    fontWeight: "bold",
  },
  pagesContainer: {
    flex: 1,
  },
});

export default styles;

