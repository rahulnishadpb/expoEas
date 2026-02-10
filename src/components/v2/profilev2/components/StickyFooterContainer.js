import React, {useMemo} from 'react';
import {View, Text, TouchableOpacity, StyleSheet} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import MessageBanner from './MessageBanner';
import Strings from '../../../../utilities/Strings';
import getColors from '../../../../utilities/Color';

/**
 * StickyFooterContainer component for displaying a sticky footer with message banner and save button
 * @param {string} message - The message to display in the banner (success or error)
 * @param {boolean} isSuccess - Whether the message is a success message
 * @param {boolean} loading - Whether the form is in a loading state
 * @param {Function} onSavePress - Callback function when save button is pressed
 * @param {string} buttonText - Optional button text (defaults to Strings.SAVE)
 */
const StickyFooterContainer = React.memo(({
  isButtonDisabled = false,
  message,
  isSuccess,
  loading,
  onSavePress,
  buttonText = Strings.SAVE,
}) => {
  const insets = useSafeAreaInsets();
  const Colors = getColors();

  const styles = useMemo(() => StyleSheet.create({
    stickyFooterContainer: {
      position: 'absolute',
      bottom: 0,
      left: 0,
      right: 0,
      backgroundColor: Colors.WHITE,
      zIndex: 10,
      borderTopWidth: 1,
      borderTopColor: Colors.LIGHT_BLUE_BORDER,
    },
    fixedButtonContainer: {
      paddingHorizontal: 16,
      paddingVertical: 12,
      backgroundColor: Colors.WHITE,
    },
    saveButton: {
      backgroundColor: Colors.BLUE1,
      justifyContent: 'center',
      alignItems: 'center',
      paddingVertical: 16,
      borderRadius: 10,
    },
    saveButtonText: {
      color: Colors.WHITE,
      fontSize: 16,
      fontWeight: '600',
    },
    disabledButton: {
      backgroundColor: Colors.DISABLED_BUTTON_BG || '#9CA3AF',
      opacity: 0.6,
    },
    disabledButtonText: {
      color: Colors.WHITE,
      opacity: 0.7,
    },
  }), [Colors]);

  const isDisabled = isButtonDisabled || loading;

  return (
    <View style={[styles.stickyFooterContainer, {paddingBottom: insets.bottom}]}>
      <MessageBanner
        message={message}
        isSuccess={isSuccess}
      />

      <View style={styles.fixedButtonContainer}>
        <TouchableOpacity
          style={[styles.saveButton, isDisabled && styles.disabledButton]}
          onPress={onSavePress}
          disabled={isDisabled}
          activeOpacity={isDisabled ? 1 : 0.7}>
          <Text style={[styles.saveButtonText, isDisabled && styles.disabledButtonText]}>
            {buttonText}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
});

StickyFooterContainer.displayName = 'StickyFooterContainer';

export default StickyFooterContainer;

