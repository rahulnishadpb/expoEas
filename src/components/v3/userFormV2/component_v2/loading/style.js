import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
   // Loader Form Container
   loaderForm: {
      position: "absolute",
      top: 0,
      left: 0,
      height: "100%",
      width: "100%",
      alignItems: "center",
      justifyContent: "center",
      zIndex: 2,
      backgroundColor: "rgba(255, 255, 255, 0.6)",
   },

   // Loader Dots Container
   loaderDotsContainer: {
      minHeight: 213,
      alignItems: "center",
      justifyContent: "center",
   },

   // Option specific containers
   optIsModified: {
      minHeight: 42,
   },

   optRegistrationYear: {
      minHeight: 99,
   },

   optMakeId: {
      minHeight: 109,
   },

   // Loader Dots
   loaderDots: {
      width: 60,
      height: 26.9,
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      paddingHorizontal: 4,
   },

   dot: {
      width: 13.4,
      height: 13.4,
      borderRadius: 6.7,
      backgroundColor: "#0065ff",
   },

   // Small Dot Variant
   smallDot: {
      // Applied to container
   },

   smallDotDots: {
      width: 42,
      height: 15,
      paddingHorizontal: 2,
   },

   smallDotDotsDot: {
      width: 8,
      height: 8,
   },

   // Select Loader
   selectLoader: {
      position: "absolute",
      top: 15,
      right: 15,
   },

   selectLoaderDots: {
      width: 42,
      height: 14.9,
      paddingHorizontal: 2,
   },

   selectLoaderDotsDot: {
      width: 7.4,
      height: 7.4,
   },

   // Header Loader
   headerLoader: {
      alignItems: "center",
      justifyContent: "flex-end",
      marginBottom: -64,
      height: 64,
   },

   // Menu Loader
   loaderMenuContainer: {
      // Container for menu loader
   },

   loaderMenu: {
      width: 40,
      height: 20,
      position: "relative",
      overflow: "hidden",
   },

   loaderMenuBg: {
      position: "absolute",
      width: 8,
      height: 8,
      backgroundColor: "#0065ff",
   },

   loaderMenuDot: {
      position: "absolute",
      width: 8,
      height: 12,
      backgroundColor: "#0065ff",
   },

   loaderMenuCircle: {
      position: "absolute",
      right: 0,
      top: 0,
      width: 8,
      height: 8,
      borderRadius: 4,
      backgroundColor: "#0065ff",
   },
});
