import React, {memo} from 'react';
import {View, Text} from 'react-native';
import Strings from '../../../../../utilities/Strings';
import StatusBadge from './StatusBadge';

/**
 * Transaction details component displaying amount, date, time, and status
 * @param {Object} props
 * @param {Object} props.transactionData - Processed transaction data
 * @param {string} props.pgName - Payment gateway name
 * @param {boolean} props.isSuccess - Whether the transaction was successful
 * @param {Object} props.style - Style object containing detail styles
 */
const TransactionDetails = ({transactionData, pgName, isSuccess, style}) => {
  const formattedAmount = transactionData?.txAmount
    ? `${Strings.AED} ${transactionData.txAmount}`
    : 'N/A';

  const formattedDateTime =
    transactionData?.date && transactionData?.time
      ? `${transactionData.date} | ${transactionData.time}`
      : 'N/A';

  return (
    <View style={style.detailsSection}>
      {/* Amount with Chevron */}
      <View style={style.planNameRow}>
        <Text style={style.amountText} numberOfLines={1}>
          {formattedAmount}
        </Text>
        {/* Chevron indicator */}
        <View style={style.chevronContainer}>
          <Text style={style.chevronIcon}>›</Text>
        </View>
      </View>

      {/* Date and Time */}
      <Text style={style.dateText} numberOfLines={1}>
        {formattedDateTime}
      </Text>

      {/* Payment Gateway Name */}
      {pgName && (
        <Text style={style.pgNameText} numberOfLines={1}>
          {pgName}
        </Text>
      )}

      {/* Status Badge */}
      <StatusBadge
        isSuccess={isSuccess}
        statusText={transactionData?.txMessage}
        style={style}
      />
    </View>
  );
};

export default memo(TransactionDetails);

