import React, { useMemo } from 'react';
import { COUNTRY_PRODUCT_IDS } from '../../../lib/constant';
import { Text, View } from 'react-native';
import createStyles from './style';
import { useSelector } from 'react-redux';

function TotalPremium({ plan, countryProductID, isCustomView, hideLabel, customStyle }) {
  const {
    paymentFrequency = null,
    discountedPremium = null,
    tax = null,
    isBorPlan = false
  } = plan;

  const isCarJourney = countryProductID === COUNTRY_PRODUCT_IDS.PRODUCT_ID_1;
  const totalAmount = ((discountedPremium?.id || 0) + (isCarJourney ? (tax?.id || 0) : 0)).toFixed(2);
  const styles = useMemo(() => createStyles(), []);
  
  return (
    <View style={customStyle}>
      {isCarJourney && isBorPlan ? (
        <View style={[styles.bottomPremium, !hideLabel && {paddingHorizontal: 16}]}>
          {!hideLabel && (
            <View style={styles.labelContainer}>
              <Text style={styles.premiumLabel}>PREMIUM</Text>
            </View>
          )}
          <View style={styles.amountContainer}>
            <Text style={styles.premiumAmount}>Authorization form received</Text>
          </View>
        </View>
      ) : (
        discountedPremium?.unit && (
          <View style={[styles.bottomPremium, !hideLabel && {paddingHorizontal: 16}]}>
            {!hideLabel && discountedPremium?.label && (
              <View style={styles.labelContainer}>
                <Text style={styles.premiumLabel}>{discountedPremium.label}</Text>
              </View>
            )}

            <View style={styles.amountContainer}>
              <Text style={styles.premiumAmount}>
                {`${discountedPremium.unit} ${totalAmount}`}
              </Text>
              {paymentFrequency?.unit && <Text style={styles.perUnitText}> /</Text>}
              {paymentFrequency?.unit && (
                <Text style={styles.paymentFrequencyText}>
                  {paymentFrequency.unit.toUpperCase()}
                </Text>
              )}
            </View>
          </View>
        )
      )}
    </View>
  )
}

export default TotalPremium;
