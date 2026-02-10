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
  main: {
    flex: 1,
    padding: 16,
  },
  otpSection: {
    flex: 1,
  },
  dashedBorder: {
    width: 173,
    height: 59,
    borderWidth: 2,
    borderStyle: "dashed",
    borderColor: Colors.LIGHT_GRAY || "#E0E0E0",
    borderRadius: 4,
    justifyContent: "center",
    alignItems: "center",
    alignSelf: "center",
    marginBottom: 24,
    backgroundColor: Colors.WHITE || "#FFFFFF",
  },
  signatureImage: {
    width: 173,
    height: 59,
  },
  otpLabel: {
    fontSize: 16,
    fontWeight: "500",
    color: Colors.V2_Text || Colors.BLACK || "#333333",
    textAlign: "center",
    marginBottom: 20,
  },
  otpSectionInputs: {
    marginBottom: 20,
  },
  otpInputsFields: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 12,
  },
  otpInputsItem: {
    width: 50,
    height: 50,
  },
  otpInput: {
    width: "100%",
    height: "100%",
    borderWidth: 1,
    borderColor: Colors.LIGHT_GRAY || "#E0E0E0",
    borderRadius: 8,
    textAlign: "center",
    fontSize: 20,
    fontWeight: "600",
    color: Colors.V2_Text || Colors.BLACK || "#333333",
    backgroundColor: Colors.WHITE || "#FFFFFF",
  },
  otpInputError: {
    borderColor: Colors.RED || "#FF0000",
    borderWidth: 2,
  },
  verificationSection: {
    alignItems: "center",
    marginBottom: 16,
  },
  verificationText: {
    fontSize: 14,
    color: Colors.V2_Text || Colors.BLACK || "#333333",
    marginBottom: 8,
  },
  resendButton: {
    paddingVertical: 8,
    paddingHorizontal: 16,
  },
  resendButtonText: {
    fontSize: 14,
    fontWeight: "600",
    color: Colors.BLUE10 || "#007AFF",
  },
  messageContainer: {
    marginTop: 12,
    padding: 12,
    borderRadius: 8,
    width: "100%",
  },
  messageSuccess: {
    backgroundColor: Colors.GREEN || "#E8F5E9",
    borderLeftWidth: 4,
    borderLeftColor: Colors.GREEN || "#4CAF50",
  },
  messageError: {
    backgroundColor: Colors.RED || "#FFE5E5",
    borderLeftWidth: 4,
    borderLeftColor: Colors.RED || "#FF0000",
  },
  messageText: {
    fontSize: 14,
    fontWeight: "500",
  },
  messageTextSuccess: {
    color: Colors.GREEN || "#2E7D32",
  },
  messageTextError: {
    color: Colors.RED || "#FF0000",
  },
  signNote: {
    fontSize: 12,
    color: Colors.GRAY1 || "#666666",
    textAlign: "center",
    fontStyle: "italic",
    marginBottom: 12,
  },
  expiresTimer: {
    alignItems: "center",
    marginBottom: 20,
  },
  timerText: {
    fontSize: 14,
    color: Colors.GRAY1 || "#666666",
    fontWeight: "500",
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
    borderColor: Colors.BLUE10 || "#007AFF",
  },
  buttonCancelText: {
    fontSize: 16,
    fontWeight: "600",
    color: Colors.BLUE10 || "#007AFF",
  },
  buttonVerify: {
    backgroundColor: Colors.BLUE10 || "#007AFF",
  },
  buttonVerifyText: {
    fontSize: 16,
    fontWeight: "600",
    color: Colors.WHITE || "#FFFFFF",
  },
  buttonDone: {
    backgroundColor: Colors.GREEN || "#4CAF50",
  },
  buttonDoneText: {
    fontSize: 16,
    fontWeight: "600",
    color: Colors.WHITE || "#FFFFFF",
  },
});

export default styles;

