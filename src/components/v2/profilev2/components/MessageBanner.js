import React, {useMemo} from 'react';
import {View, Text, StyleSheet} from 'react-native';
import getColors from '../../../../utilities/Color';

/**
 * MessageBanner component - A badge for displaying success or error messages
 * @param {string} message - The message to display
 * @param {boolean} isSuccess - Whether the message is a success message
 */
const MessageBanner = React.memo(({message, isSuccess}) => {
  const Colors = getColors();

  const styles = useMemo(() => StyleSheet.create({
    successContainer: {
      padding: 12,
      marginHorizontal: 16,
      marginBottom: 8,
      backgroundColor: Colors.SUCCESS_BG,
      borderRadius: 8,
    },
    successText: {
      color: Colors.SUCCESS_TEXT,
      fontSize: 14,
      fontWeight: '500',
      textAlign: 'center',
    },
    errorContainer: {
      padding: 12,
      marginHorizontal: 16,
      marginBottom: 8,
      backgroundColor: Colors.LIGHTEST_PINK || '#FEE2E2',
      borderRadius: 8,
    },
    errorText: {
      color: Colors.RED,
      fontSize: 14,
      fontWeight: '500',
      textAlign: 'center',
    },
  }), [Colors]);

  if (!message) return null;
  
  return (
    <View style={isSuccess ? styles.successContainer : styles.errorContainer}>
      <Text style={isSuccess ? styles.successText : styles.errorText}>
        {message}
      </Text>
    </View>
  );
});

MessageBanner.displayName = 'MessageBanner';

export default MessageBanner;

