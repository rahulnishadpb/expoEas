import React, { useMemo } from 'react';
import { View, Text, Image } from 'react-native';
import { useSelector } from 'react-redux';
import { JourneyTitle } from '../../../lib/constant';
import Icon from 'react-native-vector-icons/FontAwesome';
import createStyles from './style';

const ThankYouCard = () => {
  const { enquiryData = [] } = useSelector(state => state.enquiry);
  const { cache = {}, countryProductId } = enquiryData[0] || {};
  const styles = useMemo(() => createStyles(), []);

  const productName = JourneyTitle[countryProductId];

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <View style={styles.cardTop}>
          <View style={styles.cardTopInner}>
            <Icon name="check-circle" size={27} color={styles.checkIconColor} />
            <Text style={styles.title}>Thank you {cache.name}</Text>
          </View>
          <Text style={styles.subTitle}>
            Your payment for {productName} insurance has been successfully received.
          </Text>
        </View>
      </View>
    </View>
  );
};

export default ThankYouCard;
