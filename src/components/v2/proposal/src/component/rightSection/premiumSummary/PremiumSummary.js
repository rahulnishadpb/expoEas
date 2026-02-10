import React, { useMemo } from 'react';
import { useSelector } from 'react-redux';
import { COUNTRY_PRODUCT_IDS } from '../../../lib/constant';
import AddonInfo from '../../Addons/AddonInfo';
import MaturityCard from '../../maturityCard/MaturityCard';
import TotalPremium from '../totalPremium/TotalPremium';
import { Button, Image, Text, TouchableOpacity, View, StyleSheet, Pressable } from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import createStyles from './style';
import getColors from '../../../../../../../utilities/Color';


function PremiumSummary({ handlePlanSummaryDisplay = null, planData }) {

  const styles = useMemo(() => createStyles(), []);

  const { countryProductID } = useSelector(state => state.enquiry);
  const Colors = getColors();

  const {
    providerLogo,
    planName,
    providerName,
    limits = null,
    maturityValue = null,
    planId,
    addonPremium,
    addons,
    discountedPremium,
    tax,
  } = planData ?? {};

  const totalAmount = discountedPremium?.id + (countryProductID === COUNTRY_PRODUCT_IDS.PRODUCT_ID_1 ? tax?.id : 0);
  const summaryHeading = totalAmount > 0 ? 'Premium Summary' : 'Plan Summary';

  return (
    <View style={styles.overlayWrapper}>
      {/* Simulated ::before */}
      <Pressable style={styles.backdrop} onPress={() => handlePlanSummaryDisplay()} />
      <View style={styles.overlay}>
        <View style={styles.container}>

          <View style={styles.header}>
            <Text style={styles.heading}>{summaryHeading}</Text>
            <TouchableOpacity onPress={() => handlePlanSummaryDisplay()}>
              <Feather name="x" size={22} color={Colors.BLACK} />
            </TouchableOpacity>
          </View>

          <View style={styles.inner}>
            <View style={styles.block}>
              <View style={styles.logoDetails}>
                <View style={styles.imageContainer}>
                  <Image
                    source={{ uri: providerLogo }}
                    style={styles.logo}
                    resizeMode="contain"
                  />
                </View>
                <View style={styles.info}>
                  <Text style={styles.providerName}>{providerName}</Text>
                  <Text style={styles.planName}>{planName}</Text>
                </View>
              </View>

              <View style={styles.aedSection}>
                {
                  limits?.map((item, index) => (
                    <View key={index} style={styles.aedRow}>
                      <Text style={styles.aedLabel}>{item.name}</Text>
                      <Text style={styles.aedValue}>{item.value}</Text>
                    </View>
                  ))
                }
              </View>

              {!!addons?.length && (
                <AddonInfo
                  addons={addons}
                  addonPremium={addonPremium}
                  countryProductId={countryProductID}
                  planId={planId}
                />
              )}

              {!!maturityValue && (
                <MaturityCard maturityInfo={maturityValue} />
              )}
            </View>
          </View>

          {!!totalAmount && (countryProductID == 3 ? !planData?.showPriceOnRequest : true) && (
            <TotalPremium
              plan={planData}
              countryProductId={countryProductID}
            />
          )}
        </View>
      </View>
    </View>
  );
}

export default PremiumSummary;

