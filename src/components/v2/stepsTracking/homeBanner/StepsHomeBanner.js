import React, {useMemo} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Image,
} from 'react-native';
import {useSelector} from 'react-redux';
import createStyles from './style';

const StepsHomeBanner = ({onStartPress, campaignData}) => {
  const myaccountState = useSelector(state => state.myaccount);
  const styles = useMemo(() => createStyles(), [myaccountState.isDarkMode]);

  return (
    <TouchableOpacity style={styles.bannerContainer} onPress={onStartPress}>
      <View
        style={styles.gradientBackground}>
        <View style={styles.contentSection}>
          <Text style={styles.mainTitle}>
            {campaignData?.name}
          </Text>
          <Text style={styles.subtitle}>
            {campaignData?.description}
          </Text>
          <TouchableOpacity
            style={styles.ctaButton}
            onPress={onStartPress}
            activeOpacity={0.8}>
            <Text style={styles.buttonText}>Start Now</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.imageSection}>
          <Image
            source={{
              uri: 'https://cdn.policybazaar.ae/pbuae/images/step-tracking-banner.png',
            }}
            style={styles.bannerImage}
            resizeMode="contain"
          />
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default StepsHomeBanner;
