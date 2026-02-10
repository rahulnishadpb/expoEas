import React from "react";
import { View, Text, Image } from "react-native";
import { styles } from "./style";

const Badge = () => {
   return (
      <View style={styles.priceBadgeForm}>
         <View style={styles.badgeImgIco}>
            <Image 
               source={{ uri: "https://cdn.policybazaar.ae/pbuae/images/badge.png" }}
               style={styles.badgeImage}
               resizeMode="contain"
            />
         </View>
         <View style={styles.badgeContent}>
            <Image
               source={{ uri: "https://cdn.policybazaar.ae/pbuae/images/handshake.svg" }}
               style={styles.handshakeImage}
               resizeMode="contain"
            />
            <Text style={styles.badgeText}>
               PB Promise{" "}
               <Text style={styles.boldText}>
                  Best{"\n"}Price Guarantee
               </Text>
            </Text>
         </View>
      </View>
   );
};

export default Badge;
