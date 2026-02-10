import { StyleSheet } from "react-native";
import getColors from "../../../../../utilities/Color";
const Colors = getColors();

export const styles = StyleSheet.create({
   fullCardRight: {
      flex: 1,
   },
   fieldsBox: {
      flex: 1,
   },
   fieldsWrapperSection: {
      flex: 1,
   }, 
   fieldsWrapperSectionBox: {
      marginTop: 24,
      backgroundColor: Colors.BLUE1,
      borderTopLeftRadius: 10,
      borderTopRightRadius: 10,
   },
   fieldsWrapper: {
      flex: 1,
      paddingHorizontal: 16,
      backgroundColor: '#fff',
      marginTop: 3,
      paddingTop: 10,
      borderTopLeftRadius: 10,
      borderTopRightRadius: 10,
   },
   screenError: {
      color: "red",
      fontSize: 14,
      textAlign: "center",
      marginTop: 10,
   },
   // Note: React Native doesn't support CSS animations like the original
   // You would need to use Animated API or react-native-reanimated for animations
   animateLToRight: {
      // Animation would need to be implemented using Animated API
   },
   animateRToLeft: {
      // Animation would need to be implemented using Animated API
   },
});
