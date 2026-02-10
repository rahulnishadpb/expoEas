import React from "react";
import { View, Text } from "react-native";
import BasePremium from "./BasePremium";
import styles from './BasicPremiumStyle';

function BasicPremium(props) {
  let data = BasePremium(props);
  return (
    <View style={styles.priceArea}>
      <Text style={styles.cutPrice}>{data.premium}</Text>
      <View style={styles.greenContainer}>
        <Text style={styles.greenText}>{data.perc}</Text>
      </View>
    </View>
  );
}

export default BasicPremium;
