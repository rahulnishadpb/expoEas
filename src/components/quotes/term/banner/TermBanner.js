import React, { useCallback, memo } from 'react';
import { View, Text, TouchableOpacity, Linking, Alert } from 'react-native';
import { SvgUri } from 'react-native-svg';
import styles from './TermBannerStyle';
import Configs from '../../../../api/Configs';

const BLUE_SHIELD_URL = 'https://cdnqa.policybazaar.ae/quote/new/src/assets/images/term-image/blue-shield.svg';
const SIMPLIFYING_TERM_URL = 'https://cdnqa.policybazaar.ae/quote/new/src/assets/images/term-image/simplifying-term.svg';
const SIMPLIFYING_TERM_PDF = `${Configs.CDN_URL}/certificates/5/TermLife.pdf`;

const TermBanner = memo(() => {
  const handlePress = useCallback(async () => {
    try {
      const supported = await Linking.canOpenURL(SIMPLIFYING_TERM_PDF);
      if (supported) {
        await Linking.openURL(SIMPLIFYING_TERM_PDF);
      } else {
        Alert.alert('Error', 'Cannot open this PDF');
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to open PDF');
    }
  }, []);

  return (
    <View style={styles.shadowContainer}>
      <View style={styles.cardsRow}>
        {/* Left Card */}
        <View style={styles.card}>
          <View style={styles.iconContainer}>
            <SvgUri
              uri={BLUE_SHIELD_URL}
              width={45}
              height={45}
            />
          </View>
          <View style={styles.content}>
            <Text style={styles.text}>
              Premium remains locked for the{' '}
              <Text style={styles.highlightText}>entire policy term</Text>
            </Text>
          </View>
        </View>

        {/* Divider */}
        <View style={styles.divider} />

        {/* Right Card */}
        <View style={styles.card}>
          <View style={styles.iconContainer}>
            <SvgUri
              uri={SIMPLIFYING_TERM_URL}
              width={50}
              height={50}
            />
          </View>
          <View style={styles.content}>
            <Text style={styles.text}>
              Simplifying{'\n'}
              <Text style={styles.boldText}>Term Insurance</Text>
            </Text>
            <TouchableOpacity
              style={styles.button}
              onPress={handlePress}
              activeOpacity={0.8}
            >
              <Text style={styles.buttonText}>Click Here</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  );
});

TermBanner.displayName = 'TermBanner';

export default TermBanner;
