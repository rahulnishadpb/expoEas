import React, {memo} from 'react';
import {View, Text, TouchableOpacity} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import Strings from '../../../utilities/Strings';

import useTransactionPopup from './hooks/useTransactionPopup';
import TransactionHeader from './components/TransactionHeader';
import TransactionInfo from './components/TransactionInfo';
import TransactionDetailsGrid from './components/TransactionDetailsGrid';

const TransactionPopup = ({transactionHandler, transaction, cardData}) => {
  const {
    style,
    Colors,
    isLoader,
    policyUrl,
    logoUrl,
    productName,
    displayName,
    transactionId,
    coverAmount,
    premiumAmount,
    headerStyle,
    statusStyle,
    navigateToTalkToExpert,
    onSeePolicyHandler,
  } = useTransactionPopup(transaction, cardData, transactionHandler);

  return (
    <View style={style.modalContainer}>
      {/* Backdrop */}
      <TouchableOpacity
        activeOpacity={1}
        style={style.backdrop}
        onPress={transactionHandler}
      />

      {/* Bottom Sheet */}
      <SafeAreaView edges={['bottom']} style={style.bottomSheet}>
        {/* Handle Bar */}
        <View style={style.handleBarContainer}>
          <View style={style.handleBar} />
        </View>

        {/* Header Section */}
        <TransactionHeader
          logoUrl={logoUrl}
          displayName={displayName}
          policyUrl={policyUrl}
          isLoader={isLoader}
          onSeePolicyPress={onSeePolicyHandler}
          headerStyle={headerStyle}
          style={style}
          Colors={Colors}
        />

        {/* Transaction ID & Status */}
        <TransactionInfo
          transactionId={transactionId}
          date={transaction?.date}
          time={transaction?.time}
          pgOrderNumber={cardData?.pgOrderNumber}
          txMessage={transaction?.txMessage}
          statusStyle={statusStyle}
          style={style}
        />

        {/* Details Grid */}
        <TransactionDetailsGrid
          productName={productName}
          coverAmount={coverAmount}
          premiumAmount={premiumAmount}
          paidWith={transaction?.paidWith}
          cardlast4digit={transaction?.cardlast4digit || cardData?.cardlast4digit}
          style={style}
        />

        {/* Get Help Button */}
        <TouchableOpacity
          style={style.helpButton}
          onPress={navigateToTalkToExpert}
          activeOpacity={0.8}>
          <Text style={style.helpButtonText}>{Strings.GET_HELP}</Text>
        </TouchableOpacity>
      </SafeAreaView>
    </View>
  );
};

export default memo(TransactionPopup);
