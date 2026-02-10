import React, { useMemo } from 'react';
import { View } from 'react-native';
import { useSelector } from 'react-redux';
import createStyles from './style';

const PlanSkeleton = () => {
  const styles = useMemo(() => createStyles(), []);

  return (
    <View style={styles.container}>
      <View style={styles.product}>
        <View style={styles.productLeft}>
          <View style={styles.productInfo}>
            <View style={styles.productImage} />
            <View style={styles.productTitle}>
              <View style={styles.titleLine} />
              <View style={styles.subtitleLine} />
            </View>
          </View>
        </View>

        <View style={styles.productRight}>
          <View style={styles.productTitleMobile}>
            <View style={styles.titleLine} />
          </View>

          {[1, 2, 3].map(index => (
            <View style={styles.amountTag} key={index}>
              <View style={styles.priceInfo}>
                <View style={styles.priceLine} />
                <View style={styles.priceSmall} />
              </View>
            </View>
          ))}
        </View>
      </View>
    </View>
  );
};

export default PlanSkeleton;
