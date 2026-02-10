import { StyleSheet, Dimensions } from "react-native";

const { width: screenWidth } = Dimensions.get("window");
const imageSize = screenWidth > 768 ? 78 : 65; // Responsive sizing like CSS

export const styles = StyleSheet.create({
   sectionSearchHistory: {
      marginTop: 23,
      marginBottom: 48,
   },
   searchHistoryText: {
      marginBottom: 20,
   },
   headingText: {
      fontSize: 14,
      lineHeight: 20,
      fontWeight: "700",
      color: "#003d82",
      marginBottom: 0,
   },
   subHeadingText: {
      fontSize: 14,
      lineHeight: 20,
      color: "#003d82",
      fontWeight: "400",
   },
   searchHistoryCard: {
      flexDirection: "row",
      flexWrap: "wrap",
      justifyContent: "space-between",
      gap: 15,
   },
   searchCardItem: {
      alignItems: "center",
      justifyContent: "flex-start",
      width: 95,
   },
   selectedItem: {
      // Selected state handled in countryFlags and countryFlagsName
   },
   countryFlags: {
      width: imageSize,
      height: imageSize,
      borderRadius: imageSize / 2,
      overflow: "hidden",
      marginBottom: 13,
      borderWidth: 1,
      borderColor: "#e0e0e0",
      backgroundColor: "#fff",
      alignSelf: "center",
      shadowColor: "#0065ff",
      shadowOffset: {
         width: 0,
         height: 2,
      },
      shadowOpacity: 0.4,
      shadowRadius: 6,
      elevation: 4,
   },
   countryFlagsSelected: {
      shadowColor: "#000",
      shadowOffset: {
         width: 8,
         height: 8,
      },
      shadowOpacity: 0.2,
      shadowRadius: 16,
      elevation: 8,
      borderColor: "#ffffff",
   },
   flagImage: {
      width: "100%",
      height: "100%",
   },
   flagImageSelected: {
      borderWidth: 4,
      borderColor: "#fff",
      borderRadius: imageSize / 2,
   },
   countryFlagsName: {
      fontSize: 12,
      lineHeight: 16,
      color: "#333",
      fontWeight: "400",
      textAlign: "center",
      width: "100%",
   },
   countryFlagsNameSelected: {
      color: "#0065ff",
      fontWeight: "500",
   },
});
