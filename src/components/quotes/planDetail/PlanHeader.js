import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  StyleSheet,
  Linking,
  Alert,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/Feather';
import { useSelectionContext } from '../selectionButton/PlanSelectionProvider.js';
import FormatUtils from '../../../utilities/FormatUtils.js';
import { useNavigation } from '@react-navigation/native';

function PlanHeader( props ) {
  const { quote } = props;
  const { proceedHandler } = useSelectionContext();
  const navigation = useNavigation();

  const { providerLogo, planName, providerName, discountedPremium, tncDocUrl, insurerColourCode } = quote;
  const amount = `AED ${discountedPremium?.id > 0 ? FormatUtils.formatNumber(discountedPremium.id) : '0'}`;

  // Create gradient colors from insurer color
  const gradientColors = insurerColourCode && insurerColourCode !== '#FFFFFF'
    ? [`${insurerColourCode}30`, `${insurerColourCode}15`, 'transparent']
    : ['transparent', 'transparent', 'transparent'];

  const handlePolicyWording = () => {
    if (tncDocUrl) {
      Linking.openURL(tncDocUrl).catch((err) => {
        Alert.alert('Error', 'Unable to open the document');
        console.error('Error opening URL:', err);
      });
    }
  };

  const handleBuyNow = () => {
    if (proceedHandler) {
      proceedHandler(quote);
    }
  };

  const handleClose = () => {
    navigation.goBack();
  };

  return (
    <View style={styles.header}>
      {/* Gradient Overlay */}
      <LinearGradient
        colors={gradientColors}
        locations={[0, 0.3, 1]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.gradientOverlay}
      />
      {/* Top Section: Logo, Plan Info, Close Button */}
      <View style={styles.topSection}>
        <View style={styles.logoContainer}>
          <Image
            source={{ uri: providerLogo }}
            style={styles.logo}
            resizeMode="contain"
          />
        </View>
        <View style={styles.planInfo}>
          <Text style={styles.planName}>{planName}</Text>
          <Text style={styles.providerName}>{providerName}</Text>
        </View>
        <TouchableOpacity
          style={styles.closeButton}
          onPress={handleClose}
          activeOpacity={0.7}
        >
          <Icon name="x" size={18} color="#1a3a5c" />
        </TouchableOpacity>
      </View>

      {/* Premium Row */}
      <View style={styles.premiumRow}>
        <Text style={styles.premiumLabel}>Premium</Text>
        <Text style={styles.premiumAmount}>{amount}</Text>
      </View>

      {/* Action Buttons Row */}
      <View style={styles.actionRow}>
        <TouchableOpacity
          style={styles.policyWordingButton}
          onPress={handlePolicyWording}
          activeOpacity={0.7}
        >
          <Icon name="download" size={14} color="#1a3a5c" />
          <Text style={styles.policyWordingText}>Policy Wordings</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.buyNowButton}
          onPress={handleBuyNow}
          activeOpacity={0.7}
        >
          <Text style={styles.buyNowButtonText}>Buy Now</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    backgroundColor: '#ffffff',
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 12,
    position: 'relative',
    overflow: 'hidden',
  },
  gradientOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  topSection: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  logoContainer: {
    width: 70,
    height: 50,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    marginRight: 12,
  },
  logo: {
    width: 50,
    height: 35,
  },
  planInfo: {
    flex: 1,
  },
  planName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1a3a5c',
    marginBottom: 2,
  },
  providerName: {
    fontSize: 12,
    color: '#6b7280',
  },
  closeButton: {
    width: 28,
    height: 28,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: -4,
  },
  premiumRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    marginBottom: 12,
    gap: 8,
  },
  premiumLabel: {
    fontSize: 12,
    color: '#6b7280',
  },
  premiumAmount: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1a3a5c',
  },
  actionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  policyWordingButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#1a3a5c',
    gap: 6,
  },
  policyWordingText: {
    fontSize: 12,
    fontWeight: '500',
    color: '#1a3a5c',
  },
  buyNowButton: {
    flex: 1,
    backgroundColor: '#e85a2c',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    alignItems: 'center',
  },
  buyNowButtonText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#ffffff',
  },
});

export default PlanHeader;
