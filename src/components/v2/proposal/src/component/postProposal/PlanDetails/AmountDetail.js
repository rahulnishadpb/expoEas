import React, { useState, useMemo } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { useSelector } from 'react-redux';
import { COUNTRY_PRODUCT_IDS } from '../../../lib/constant';
import { getPolicyPremium, scrollingStatus } from '../../../lib/utils';
import SeeDetailModal from '../../modals/seeDetail/SeeDetailModal';
import Icon from 'react-native-vector-icons/FontAwesome';
import createStyles from './style';

function AmountDetail({ planData, countryProductId }) {
  const { paidAmount, payableAmount } = planData;
  const [seeDetails, setSeeDetails] = useState(false);
  const styles = useMemo(() => createStyles(), []);

  const toggleDetail = () => {
    scrollingStatus(!seeDetails);
    setSeeDetails(!seeDetails);
  };

  let policyPremium = getPolicyPremium(planData, countryProductId);
  const amount = countryProductId === COUNTRY_PRODUCT_IDS.PRODUCT_ID_3
    ? (paidAmount?.id > 0 ? `${paidAmount.unit} ${paidAmount?.value}` : `${payableAmount.unit} ${payableAmount?.value}`)
    : `AED ${policyPremium}`;

  return (
    <View style={styles.amountDetailContainer}>
      <View style={styles.amountDetailRow}>
        <View style={styles.amountDetailIconWrapper}>
          <Icon name="check" size={12} color={styles.checkIconColor} />
        </View>
        <Text style={styles.amountDetailLabel}>Amount Payable</Text>
        <Text style={styles.amountDetailAmount}>{amount}</Text>
      </View>

      {seeDetails && <SeeDetailModal onClose={toggleDetail} />}
    </View>
  );
}

export default AmountDetail;
