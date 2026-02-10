import { StyleSheet } from "react-native";

// Convert CSS variables to React Native constants
export const COLORS = {
   blue: "#0065FF",
   btnColorOrange: "#E65733",
   labelColor: "#999FAD",
   inputTextColor: "#313F5D",
};

export const styles = StyleSheet.create({
   pb25: {
      paddingBottom: 25,
   },
   mb20: {
      marginBottom: 20,
   },
   mt0: {
      marginTop: 0,
   },
   w480px: {
      width: 480,
      maxWidth: "100%",
   },
   relative: {
      position: "relative",
   },
});
