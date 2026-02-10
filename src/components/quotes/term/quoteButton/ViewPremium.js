import React from "react";
import { View, Text } from "react-native";
import FormatUtils from "../../../../utilities/FormatUtils";
import styles from './ViewPremiumStyle';

function ViewPremium({ premium, tax }) {
  const amount = premium?.id > 0 && FormatUtils.formatNumber(premium.id);
  return (
    <View style={styles.premiumSection}>
      <Text style={styles.premiumTitle}>Premium</Text>
      <Text style={styles.premiumAmount}>
        {premium.unit}{' '}{amount}
      </Text>
    </View>
  )
}

export default ViewPremium
