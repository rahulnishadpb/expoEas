import React, {memo} from 'react';
import {View, Text} from 'react-native';
import Strings from '../../../../utilities/Strings';

/**
 * Transaction info component with ID, date, order number, and status
 */
const TransactionInfo = ({
  transactionId,
  date,
  time,
  pgOrderNumber,
  txMessage,
  statusStyle,
  style,
}) => {
  return (
    <View style={style.transactionIdSection}>
      <View style={style.transactionIdLeft}>
        <Text style={style.transactionIdLabel}>{Strings.TRANSACTION_ID}</Text>
        <Text style={style.transactionIdValue} numberOfLines={1}>
          {transactionId}
        </Text>
        <Text style={style.transactionDate}>
          {date} | {time}
        </Text>
        {pgOrderNumber && (
          <Text style={style.transactionDate}>
            {Strings.PG_ORDER_NO}:{' '}
            <Text style={style.transactionOrderNo}>{pgOrderNumber}</Text>
          </Text>
        )}
      </View>
      <View style={style.statusBadge}>
        <Text style={statusStyle}>{txMessage}</Text>
      </View>
    </View>
  );
};

export default memo(TransactionInfo);

