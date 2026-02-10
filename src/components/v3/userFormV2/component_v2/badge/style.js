import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
   priceBadgeForm: {
      flexDirection: "row",
      alignItems: "center",
      padding: 10,
      backgroundColor: "#f8f9fa",
      borderRadius: 8,
      marginVertical: 10,
   },
   badgeImgIco: {
      marginRight: 10,
   },
   badgeImage: {
      width: 40,
      height: 40,
   },
   badgeContent: {
      flexDirection: "row",
      alignItems: "center",
      flex: 1,
   },
   handshakeImage: {
      width: 20,
      height: 20,
      marginRight: 8,
   },
   badgeText: {
      fontSize: 14,
      color: "#333",
   },
   boldText: {
      fontWeight: "bold",
   },
});
