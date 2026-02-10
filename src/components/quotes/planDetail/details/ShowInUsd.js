import React, { useEffect, useState, memo } from "react";
import { View, Text } from "react-native";
import FormatUtils from "../../../../utilities/FormatUtils.js";
import { styles } from './ShowInUsdStyles';

const ShowInUsd = memo(({ maturityValue, providerId, showInUsd: showInUsdProp }) => {
  const [showInUsd, setShowInUsd] = useState(showInUsdProp !== undefined ? showInUsdProp : true);
  const usdRate = providerId === 89 ? 0.27173913 : 0.27137;

  useEffect(() => {
    if (showInUsdProp !== undefined) {
      setShowInUsd(showInUsdProp);
    }
  }, [showInUsdProp]);

  if (!showInUsd) {
    return null;
  }

  return (
    <View style={styles.matApprox}>
      <Text style={styles.maturityUsd}>
        Approx. USD {FormatUtils.formatter.format(maturityValue * usdRate)}
      </Text>
    </View>
  );
});

export default ShowInUsd;
