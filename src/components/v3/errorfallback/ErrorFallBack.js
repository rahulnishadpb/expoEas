import React from "react";
import { View, Text, TouchableOpacity, Image } from "react-native";
import { styles } from "./style";

const ErrorFallBack = ({ isErrorImage = true }) => {
   const handleRetry = () => {
      // In React Native, we can't use location.reload()
      // You might want to implement a custom retry mechanism
      console.log("Retry pressed");
   };

   return (
      <View style={styles.cardOops}>
         {isErrorImage && (
            <View style={styles.oopsImage}>
               <Image
                  source={{ uri: "https://cdn.policybazaar.ae/pbuae/images/error-img.svg" }}
                  style={styles.errorImage}
                  resizeMode="contain"
               />
            </View>
         )}
         <View style={styles.oopsFooter}>
            <Text style={styles.oopsTitle}>Oops! Something went wrong.</Text>
            <Text style={styles.oopsText}>
               Please{" "}
               <TouchableOpacity onPress={handleRetry}>
                  <Text style={styles.btnTry}>try again</Text>
               </TouchableOpacity>
            </Text>
         </View>
      </View>
   );
};

export default ErrorFallBack;
