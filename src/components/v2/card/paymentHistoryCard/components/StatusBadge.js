import React, {memo} from 'react';
import {View, Text} from 'react-native';

/**
 * Status badge component displaying transaction status
 * @param {Object} props
 * @param {boolean} props.isSuccess - Whether the transaction was successful
 * @param {string} props.statusText - Status text to display
 * @param {Object} props.style - Style object containing badge styles
 */
const StatusBadge = ({isSuccess, statusText, style}) => {
  return (
    <View
      style={[
        style.statusBadge,
        isSuccess ? style.successBadge : style.failureBadge,
      ]}>
      <Text
        style={[
          style.statusBadgeText,
          isSuccess ? style.successBadgeText : style.failureBadgeText,
        ]}>
        {statusText || 'N/A'}
      </Text>
    </View>
  );
};

export default memo(StatusBadge);

