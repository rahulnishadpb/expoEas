import {useState, useEffect} from 'react';
import DateTimeUtils, {
  TIME_FORMAT13,
  TIME_FORMAT14,
} from '../../../../../utilities/DateTimeUtils';
import {TRANSACTION_STATUS, TRANSACTION_STATUS_TEXT} from '../constants';

/**
 * Custom hook to process and format transaction data from payment item
 * @param {Object} data - Payment item data containing card details
 * @returns {Object|null} - Formatted transaction data or null
 */
const useTransactionData = data => {
  const [transactionData, setTransactionData] = useState(null);

  useEffect(() => {
    const cardDetails = data?.cardDetails;
    if (!cardDetails) {
      return;
    }

    let txData = null;

    if (cardDetails?.Attempts?.length) {
      // Get the latest attempt
      const latestAttempt = cardDetails.Attempts[0];
      let date = null;
      let time = null;

      if (latestAttempt?.txDate) {
        date = DateTimeUtils.formatTime(latestAttempt?.txDate, TIME_FORMAT13);
        time = DateTimeUtils.formatTime(latestAttempt?.txDate, TIME_FORMAT14);
      }

      // Use parent cardDetails.txMessage/txStatus as they reflect the latest state,
      // fall back to latestAttempt values if parent values don't exist
      const txMessageKey = cardDetails.txMessage || latestAttempt.txMessage;
      const txStatusKey = cardDetails.txStatus ?? latestAttempt.txStatus;

      txData = {
        txAmount: cardDetails?.txAmount,
        date,
        time,
        paidWith: latestAttempt.cardType,
        cardlast4digit: latestAttempt.cardlast4digit,
        status: TRANSACTION_STATUS[txStatusKey],
        txMessage: TRANSACTION_STATUS_TEXT[txMessageKey],
        pgTxnId: latestAttempt.pgTxId,
      };
    } else if (Object.keys(cardDetails)?.length) {
      let date = null;
      let time = null;
      const uiDate = data?.pymentSuccessAt || cardDetails?.txDate;

      if (uiDate) {
        date = DateTimeUtils.formatTime(uiDate, TIME_FORMAT13);
        time = DateTimeUtils.formatTime(uiDate, TIME_FORMAT14);
      }

      txData = {
        txAmount: cardDetails?.txAmount,
        date,
        time,
        paidWith: cardDetails.cardType,
        cardlast4digit: cardDetails.cardlast4digit,
        status: TRANSACTION_STATUS[cardDetails.txStatus],
        txMessage: TRANSACTION_STATUS_TEXT[cardDetails.txMessage] || data?.statusText,
        pgTxnId: cardDetails.pgTxnId || data?.pgTxnId,
      };
    }

    setTransactionData(txData);
  }, [data]);

  return transactionData;
};

export default useTransactionData;

