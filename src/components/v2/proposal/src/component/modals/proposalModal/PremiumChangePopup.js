import React, { useMemo } from 'react';
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
} from 'react-native';
import { useSelector } from 'react-redux';
import Icon from 'react-native-vector-icons/MaterialIcons';
import createStyles from './style';

/**
 * Will show when plan has fallback url
 * @param {*} props
 */
const PremiumChangePopup = ({ fallbackData, onClose, handleRedirect, visible }) => {
  const styles = useMemo(() => createStyles(), []);
  
  const { message, url } = fallbackData?.fallbackData?.config || {};

  return (
    <Modal
      transparent
      animationType="fade"
      visible={visible}
      onRequestClose={() => onClose(null)}
    >
      <View style={styles.premiumOverlay}>
        <View style={styles.premiumDialog}>
          <View style={styles.premiumHeader}>
            <Icon name="error-outline" size={40} color={styles.premiumErrorIconColor} />
            <Text style={styles.premiumHeaderText}>Alert</Text>
          </View>

          <Text style={styles.premiumMessage}>{message}</Text>

          <View style={styles.premiumButtonContainer}>
            {url && (
              <TouchableOpacity
                style={[styles.premiumButton, styles.premiumBorderButton]}
                onPress={() => handleRedirect(url)}
              >
                <Text style={styles.premiumBorderButtonText}>Go back to quotes</Text>
              </TouchableOpacity>
            )}
            <TouchableOpacity
              style={[styles.premiumButton, styles.premiumPrimaryButton]}
              onPress={() => onClose(null)}
            >
              <Text style={styles.premiumPrimaryButtonText}>Continue</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default PremiumChangePopup;
