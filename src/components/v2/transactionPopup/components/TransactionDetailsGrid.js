import React, {memo} from 'react';
import {View, Text, Image} from 'react-native';
import Strings from '../../../../utilities/Strings';
import Icons from '../../../../utilities/IconsV2';

/**
 * Transaction details grid showing product, cover, premium, and payment info
 */
const TransactionDetailsGrid = ({
  productName,
  coverAmount,
  premiumAmount,
  paidWith,
  cardlast4digit,
  style,
}) => {
  return (
    <View style={style.detailsGrid}>
      <View style={style.detailRow}>
        <View style={style.detailItem}>
          <Text style={style.detailLabel}>{Strings.PRODUCT}</Text>
          <Text style={style.detailValue}>{productName}</Text>
        </View>
        <View style={style.detailItem}>
          <Text style={style.detailLabel}>{Strings.COVER}</Text>
          <Text style={style.detailValue}>{coverAmount}</Text>
        </View>
      </View>

      <View style={style.detailRow}>
        <View style={style.detailItem}>
          <Text style={style.detailLabel}>{Strings.PREMIUM_PAID}</Text>
          <Text style={style.detailValue}>{premiumAmount}</Text>
        </View>
        {cardlast4digit && (
          <View style={style.detailItem}>
            <Text style={style.detailLabel}>{Strings.PAID_WITH_TXT}</Text>
            <View style={style.paidWithRow}>
              <Image
                style={style.cardIcon}
                resizeMode="contain"
                source={{uri: Icons.IC_CREDITCARD}}
              />
              <Text style={style.detailValue}>(****{cardlast4digit})</Text>
              <Text style={style.detailValue}>{paidWith}</Text>
            </View>
          </View>
        )}
      </View>
    </View>
  );
};

export default memo(TransactionDetailsGrid);

