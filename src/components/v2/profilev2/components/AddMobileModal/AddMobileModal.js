import React, { useState, useMemo, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Modal,
  TextInput,
} from 'react-native';
import getColors from '../../../../../utilities/Color';
import Strings from '../../../../../utilities/Strings';
import createStyles from './styles';

// Constants
const DEFAULT_COUNTRY_CODE = '971';
const MAX_MOBILE_LENGTH = 9;

// Validation patterns
const UAE_MOBILE_REGEX = /^(5){1}(0|2|4|5|6|8){1}[0-9]{7}$/;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const AddMobileModal = ({
  visible,
  onClose,
  onSendOtp,
  loading = false,
  type = 'mobile',
}) => {
  const Colors = getColors();
  const styles = useMemo(() => createStyles(Colors), [Colors]);

  // Input state
  const [inputValue, setInputValue] = useState('');

  // Memoized values
  const isMobile = useMemo(() => type === 'mobile', [type]);

  const isValidInput = useMemo(() => {
    if (!inputValue) {
      return false;
    }
    return isMobile
      ? UAE_MOBILE_REGEX.test(inputValue)
      : EMAIL_REGEX.test(inputValue);
  }, [inputValue, isMobile]);

  // Reset state when modal opens
  useEffect(() => {
    if (visible) {
      setInputValue('');
    }
  }, [visible]);

  // Handlers
  const handleInputChange = useCallback(
    value => {
      if (isMobile) {
        // Only allow numeric input for mobile
        const numericValue = value.replace(/[^0-9]/g, '');
        if (numericValue.length <= MAX_MOBILE_LENGTH) {
          setInputValue(numericValue);
        }
      } else {
        setInputValue(value);
      }
    },
    [isMobile],
  );

  const handleSendOtp = useCallback(() => {
    if (isValidInput) {
      onSendOtp(inputValue);
    }
  }, [isValidInput, inputValue, onSendOtp]);

  const handleClose = useCallback(() => {
    setInputValue('');
    onClose();
  }, [onClose]);

  // Memoized title and description
  const modalTitle = useMemo(
    () =>
      isMobile
        ? Strings.ADD_MOBILE_NUMBER || 'Add Mobile Number'
        : Strings.ADD_EMAIL || 'Add Email',
    [isMobile],
  );

  const modalDescription = useMemo(
    () =>
      isMobile
        ? Strings.ADD_MOBILE_DESCRIPTION ||
          'Add your alternate number and manage where you wish to be called.'
        : Strings.ADD_EMAIL_DESCRIPTION ||
          'Add your alternate email address.',
    [isMobile],
  );

  const buttonText = useMemo(
    () => (loading ? 'Sending...' : Strings.SEND_OTP || 'Send OTP'),
    [loading],
  );

  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="none"
      statusBarTranslucent={true}
      onRequestClose={handleClose}>
      <View style={styles.modalOverlay}>
        <View style={styles.modalContainer}>
          {/* Close Button */}
          <TouchableOpacity style={styles.closeButton} onPress={handleClose}>
            <Text style={styles.closeButtonText}>×</Text>
          </TouchableOpacity>

          {/* Title */}
          <Text style={styles.modalTitle}>{modalTitle}</Text>

          {/* Description */}
          <Text style={styles.modalDescription}>{modalDescription}</Text>

          {/* Input */}
          {isMobile ? (
            <View style={styles.inputContainer}>
              <View style={styles.countryCodeSection}>
                <Text style={styles.countryCode}>+{DEFAULT_COUNTRY_CODE}</Text>
              </View>
              <View style={styles.divider} />
              <TextInput
                style={styles.input}
                value={inputValue}
                onChangeText={handleInputChange}
                placeholder="eg. 523443555"
                placeholderTextColor={Colors.PLACEHOLDER_DARK}
                keyboardType="number-pad"
                maxLength={MAX_MOBILE_LENGTH}
                autoFocus={true}
              />
            </View>
          ) : (
            <View style={styles.inputContainer}>
                <TextInput
                  style={[styles.input, styles.inputFullWidth]}
                value={inputValue}
                onChangeText={handleInputChange}
                placeholder="eg. example@email.com"
                placeholderTextColor={Colors.PLACEHOLDER_DARK}
                keyboardType="email-address"
                autoCapitalize="none"
                autoFocus={true}
              />
            </View>
          )}

          {/* Send OTP Button */}
          <TouchableOpacity
            style={[
              styles.sendOtpButton,
              (!isValidInput || loading) && styles.sendOtpButtonDisabled,
            ]}
            onPress={handleSendOtp}
            disabled={!isValidInput || loading}>
            <Text style={styles.sendOtpButtonText}>{buttonText}</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

export default AddMobileModal;
