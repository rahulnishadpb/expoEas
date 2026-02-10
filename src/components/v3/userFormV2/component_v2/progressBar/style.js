import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
   progressBar: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      paddingVertical: 15,
      backgroundColor: "#ffffff",
      marginBottom: 20,
      marginTop: 10,
      width: "100%",
      overflow: "visible", // Allow connector lines to overflow
   },
   stepContainer: {
      alignItems: "center",
      justifyContent: "flex-start",
      flex: 1,
      minWidth: 0, // Allow flex shrinking
      position: "relative",
      minHeight: 80, // Ensure consistent height for label alignment
      overflow: "visible", // Allow connector lines to overflow
   },
   stepCircleWrapper: {
      alignItems: "center",
      justifyContent: "center",
      width: "100%",
   },
   // Circle Container for ripple effect
   circleContainer: {
      width: 36,
      height: 36,
      alignItems: "center",
      justifyContent: "center",
      marginBottom: 8,
   },
   // Ripple Effect
   rippleEffect: {
      position: "absolute",
      width: 36,
      height: 36,
      borderRadius: 18,
      backgroundColor: "#00ba44", // Green for ripple effect
      opacity: 0.6,
   },
   // Step Circle Styles
   stepCircle: {
      width: 36,
      height: 36,
      borderRadius: 18,
      borderWidth: 1.5,
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: "#ffffff",
      zIndex: 1,
   },
   stepCircleActive: {
      borderColor: "#00ba44", // Blue for active
      backgroundColor: "#E3F2FD", // Light blue fill for active
   },
   stepCircleCompleted: {
      borderColor: "#00BA44", // Green for completed
      backgroundColor: "#E8F5E9", // Light green fill for completed
   },
   stepCircleInactive: {
      borderColor: "#0065FF", // Light grey for inactive (matching images)
   },
   stepCircleText: {
      fontSize: 14,
      lineHeight: 14,
      fontWeight: "600",
      textAlign: "center",
   },
   stepCircleTextActive: {
      color: "#00ba44", // Blue text for active
   },
   stepCircleTextCompleted: {
      color: "#00BA44", // Green text for completed (not shown, checkmark instead)
   },
   stepCircleTextInactive: {
      color: "#000000", // Black text for inactive
   },
   // Checkmark for completed steps
   checkmark: {
      width: 10,
      height: 8,
      position: "relative",
      justifyContent: "center",
      alignItems: "center",
   },
   checkmarkStem: {
      position: "absolute",
      width: 2,
      height: 5,
      backgroundColor: "#00BA44",
      transform: [{ rotate: "45deg" }],
      left: 2.5,
      top: -0.5,
   },
   checkmarkKick: {
      position: "absolute",
      width: 2,
      height: 7,
      backgroundColor: "#00BA44",
      transform: [{ rotate: "-45deg" }],
      left: 5.5,
      top: 1.5,
   },
   // Connector Line Styles
   connectorContainer: {
      position: "absolute",
      left: "50%",
      top: 18, // Center of 36px circle (18px from top)
      height: 1,
      justifyContent: "center",
      alignItems: "stretch",
      zIndex: 0,
      marginLeft: 18, // Half of circle width (36px / 2 = 18px) to start from circle center
      right: 0, // Extend to right edge of container
      marginRight: "-50%", // Extend into next container
      paddingRight: 18, // End at left edge of next circle
   },
   connectorLine: {
      width: "80%",
      height: 1,
      alignSelf: "center",
   },
   connectorLineSolid: {
      backgroundColor: "#B9C6E5", // Solid line for active/default
      height: 1,
   },
   connectorLineCompleted: {
      backgroundColor: "#00BA44", // Green line for completed steps
   },
   // Dotted Line Styles
   dottedLineContainer: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      height: 1,
      overflow: "hidden",
   },
   dottedLineDot: {
      borderRadius: 1,
   },
   // Legacy styles (keeping for backward compatibility)
   progressBarBlock: {
      alignItems: "center",
      justifyContent: "center",
      minWidth: 60,
   },
   active: {
      // Active step styling
   },
   activeSuccess: {
      // Completed step styling
   },
   deActive: {
      // Inactive step styling
      opacity: 0.5,
   },
   progressBarCount: {
      fontSize: 16,
      fontWeight: "bold",
      marginBottom: 5,
   },
   activeText: {
      color: "#4caf50", // Green for active
   },
   activeSuccessText: {
      color: "#4caf50", // Green for completed
   },
   deActiveText: {
      color: "#2196f3", // Blue for inactive
   },
   progressBarTitle: {
      fontSize: 13,
      lineHeight: 18,
      textAlign: "center",
      fontWeight: "600",
      color: "#000000",
      paddingHorizontal: 2,
      position: "absolute",
      top: 50, // 36px circle + 8px marginBottom = 44px from top
      left: 0,
      right: 0,
      alignSelf: "center",
   },
   activeTitleText: {
      color: "#00BA44", // Blue for active (matches CSS var(--typo-color-text-2))
      fontWeight: "600",
   },
   activeSuccessTitleText: {
      color: "#00BA44", // Green for completed (matching first image)
      fontWeight: "600",
   },
   deActiveTitleText: {
      color: "#000000", // Black for inactive
      fontWeight: "600",
   },
});
