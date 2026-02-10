import React, {memo} from 'react';
import {View} from 'react-native';
import ProviderLogo from './ProviderLogo';
import TransactionDetails from './TransactionDetails';

/**
 * Card content component containing logo and transaction details
 * @param {Object} props
 * @param {string} props.logoUrl - URL of the provider logo
 * @param {Object} props.transactionData - Processed transaction data
 * @param {string} props.pgName - Payment gateway name
 * @param {boolean} props.isSuccess - Whether the transaction was successful
 * @param {Object} props.style - Style object
 */
const CardContent = ({logoUrl, transactionData, pgName, isSuccess, style}) => {
  return (
    <View style={style.logoDetailsRow}>
      {/* Provider Logo */}
      <ProviderLogo logoUrl={logoUrl} style={style} />

      {/* Details Section - Transaction Data */}
      <TransactionDetails
        transactionData={transactionData}
        pgName={pgName}
        isSuccess={isSuccess}
        style={style}
      />
    </View>
  );
};

export default memo(CardContent);

