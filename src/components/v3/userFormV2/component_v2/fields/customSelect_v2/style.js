import { StyleSheet, Dimensions } from "react-native";
import getColors from '../../../../../../utilities/Color';

const Colors = getColors();

export const styles = StyleSheet.create({
   // Container styles
   container: {
      position: "relative",
   },
   w100: {
      width: "100%",
   },
   pb25: {
      paddingBottom: 25,
   },
   mt0: {
      marginTop: 0,
   },

   // Select Title styles
   selectTitle: {
      flexDirection: "row",
      alignItems: "center",
      flexWrap: "wrap",
      marginBottom: 16,
   },
   selectTitleInfo: {
      columnGap: 3,
   },
   selectTitleText: {
      fontSize: 18,
      fontWeight: "600",
      color: "#444",
      marginBottom: 16,
      textAlign: "center",
      width: "90%",
   },
   requiredStar: {
      fontSize: 16,
      color: "#333",
   },
   errStar: {
      color: "#be3144",
   },

   // Label Tool Box styles
   labelToolBox: {
      flexDirection: "row",
      alignItems: "center",
      marginLeft: 3,
   },
   infoIconButton: {
      padding: 4,
   },
   infoIconContainer: {
      width: 20,
      height: 20,
      borderRadius: 10,
      backgroundColor: "#e3f2fd",
      borderWidth: 1,
      borderColor: "#006edc",
      alignItems: "center",
      justifyContent: "center",
   },
   iconI: {
      fontSize: 12,
      fontWeight: "bold",
      color: "#006edc",
   },
   labelToolBoxContent: {
      position: "absolute",
      top: -30,
      left: 0,
      backgroundColor: "#fff",
      padding: 8,
      borderRadius: 4,
      borderWidth: 1,
      borderColor: "#ddd",
      minWidth: 150,
      zIndex: 10,
      elevation: 5,
   },
   labelToolBoxText: {
      fontSize: 12,
      color: "#333",
   },
   // Tooltip styles
   tooltipBackdrop: {
      flex: 1,
      backgroundColor: "transparent",
   },
   tooltipContent: {
      position: "absolute",
      backgroundColor: "#333",
      paddingHorizontal: 12,
      paddingVertical: 8,
      borderRadius: 6,
      width: 300,
      shadowColor: "#000",
      shadowOffset: {
         width: 0,
         height: 2,
      },
      shadowOpacity: 0.25,
      shadowRadius: 3.84,
      elevation: 5,
   },
   tooltipArrow: {
      position: "absolute",
      top: -6,
      width: 0,
      height: 0,
      borderLeftWidth: 6,
      borderRightWidth: 6,
      borderBottomWidth: 6,
      borderLeftColor: "transparent",
      borderRightColor: "transparent",
      borderBottomColor: "#333",
   },
   tooltipText: {
      fontSize: 12,
      color: "#fff",
      lineHeight: 16,
   },

   // Description styles
   customSelectDescription: {
      fontSize: 15,
      lineHeight: 15,
      textAlign: "center",
      fontWeight: "400",
      color: "#000",
      marginBottom: 30,
   },

   // Custom Select container
   customSelect: {
      marginBottom: 0,
      marginTop: 10
   },

   // Input Container
   inputContainer: {
      height: 50,
      justifyContent: "center",
      borderWidth: 0.5,
      borderColor: "#666",
      borderRadius: 4,
      backgroundColor: "#fff",
      paddingHorizontal: 20,
      paddingRight: 50,
      height: 55,
   },

   // Search Input styles
   csSearchInput: {
      fontWeight: "normal",
      color: "#333",
      width: "100%",

   },
   inputFocused: {
      borderColor: Colors.BLUE_D1,
      borderWidth: 0.8,
   },
   errorBorder: {
      borderColor: Colors.RED,
      borderWidth: 0.8,
   },
   hidePlaceholder: {
      // Placeholder visibility handled in component
   },

   // Search Icon
   searchIcon: {
      position: "absolute",
      right: 40,
      top: 13,
      zIndex: 1,
   },
   searchIconImage: {
      width: 20,
      height: 20,
   },

   // Drop Image Icon
   dropImgIco: {
      position: "absolute",
      top: 0,
      bottom: 0,
      right: 0,
      zIndex: 10,
      justifyContent: "center",
      alignItems: "center",
      width: 50,
      height: 50
   },
   dropImgImage: {
      width: 20,
      height: 20,
   },

   // Floating Label styles (Material UI)
   floatingLabel: {
      position: "absolute",
      backgroundColor: Colors.WHITE,
      left: 22,
      top: -10,
      zIndex: 999,
      paddingHorizontal: 8,
      paddingVertical: 2,
      fontSize: 14,
      pointerEvents: "none",
      textAlignVertical: 'center',
   },

   // Input Error styles
   inputError: {
      fontSize: 12,
      lineHeight: 12,
      fontWeight: "600",
      color: "#ff0000",
      position: "absolute",
      bottom: -18,
      right: 0,
   },

   // No Options Message
   customSelectNoOpt: {
      paddingVertical: 10,
      paddingHorizontal: 5,
      color: "#666",
      fontSize: 14,
   },

   // Modal Backdrop
   modalBackdrop: {
      flex: 1,
      backgroundColor: "rgba(0, 0, 0, 0.01)",
   },
   // Modal Dropdown Container
   modalDropdownContainer: {
      position: "absolute",
      backgroundColor: "#fff",
      borderRadius: 8,
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.25,
      shadowRadius: 8,
      elevation: 999,
      zIndex: 999,
   },
   // Options Outer (Dropdown)
   optionsOuter: {
      position: "relative",
      backgroundColor: "#fff",
      padding: 10,
      borderWidth: 1,
      borderColor: "#e0e0e0",
      width: "100%",
      maxHeight: 300,
      borderRadius: 8,
      zIndex: 1000,
      elevation: 1000,
   },
   scrollBar: {
      maxHeight: 280,
   },

   // Items Options (Dropdown items)
   itemsOptions: {
      fontSize: 14,
      lineHeight: 14,
      color: "#333",
      width: "100%",
      fontWeight: "normal",
      paddingVertical: 8,
      paddingHorizontal: 5,
      borderBottomWidth: 1,
      borderBottomColor: "#f0f0f0",
   },
   dropImg: {
      flexDirection: "row",
      alignItems: "flex-start",
   },
   itemOptionsImg: {
      width: 30,
      height: 30,
      marginRight: 10,
      marginTop: -5
   },
   optionName: {
      fontSize: 14,
      lineHeight: 18,
      color: "#333",
      flex: 1,
      flexWrap: 'wrap',
      flexShrink: 1,
   },

   // Option Container
   optionContainer: {
      marginVertical: 20,
      alignItems: "center",
      justifyContent: "space-between",
   },

   // Expand Section
   expendSection: {
      marginTop: 5,
      width: "100%",
      alignItems: "flex-end",
   },
   btnBtnExpend: {
      fontSize: 12,
      lineHeight: 12,
      textAlign: "right",
      color: "#0065ff",
      fontWeight: "500",
   },

   // CS Option Section (Select Button Style)
   csOptionSection: {
      maxHeight: 280,
      marginTop: 0,
   },
   csOptionSectionInner: {
      flexDirection: "row",
      justifyContent: "space-between",
      flexWrap: "wrap",
      columnGap: 10,
   },

   // CS Listing (Select Button Style items)
   csListing: {
      width: '48%', // screenWidth - containerPadding(32) - columnGap(10) / 2
      flexGrow: 0,
      flexShrink: 0,
      paddingVertical: 4,
      paddingHorizontal: 16,
      borderWidth: 0.8,
      borderColor: Colors.Border_Gray,
      borderRadius: 8,
      alignItems: "center",
      justifyContent: "center",
      marginBottom: 15,
      flexDirection: "row",
      gap: 0,
      minHeight: 45,
      backgroundColor: Colors.WHITE,
   },
   csListingThirdItem: {
      marginBottom: -10,
   },
   csListingActive: {
      borderColor: Colors.BLUE_D1,
      backgroundColor: Colors.BLUE_D1,
   },
   csListingDisabled: {
      opacity: 0.4,
   },
   selectImg: {
      flexDirection: "row",
      alignItems: "center",
      columnGap: 10,
   },
   spanName: {
      fontSize: 12,
      lineHeight: 14,
      color: Colors.BLACK,
      fontWeight: "normal",
      marginLeft: -10,
   },
   spanNameActive: {
      color: Colors.WHITE,
   },
   spanDescription: {
      fontSize: 12,
      lineHeight: 12,
      color: "#666",
      marginTop: 4,
   },
   // Icon container styles for performance
   iconCenter: {
      alignItems: "center",
      width: '30%',
      justifyContent: "center",
   },
   iconScaleSvg: {
      transform: [{ scale: 0.8 }],
   },
   iconScaleImage: {
      transform: [{ scale: 1 }],
   },
});
