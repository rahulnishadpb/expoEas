import React, {useState, useEffect, useMemo} from 'react';
import {View, Text, TouchableOpacity, Modal} from 'react-native';
import style from './style';
import TransactionPopup from '../../transactionPopup/TransactionPopup';
import {useIsFocused} from '@react-navigation/native';
import DateTimeUtils, {
  TIME_FORMAT13,
  TIME_FORMAT14,
} from '../../../../utilities/DateTimeUtils';
import {useDispatch, useSelector} from 'react-redux';
import Strings from '../../../../utilities/Strings';
import createStyles from './style';

const TRANSACTION_STATUS = {
  2: 'FAILURE',
  4: 'FAILED',
  3: 'SUCCESS',
};

const TRANSACTION_STATUS1 = {
  TXN_FAILURE: 'Failure',
  TXN_INITIATED: 'Initiated',
  TXN_SUCCESS: 'Success',
  AMBIGUITY_STATE: 'Ambiguity',
  TXN_AUTHORIZED: 'Authorized',
  TXN_RELEASED: 'Released',
  TXN_REQUESTED: 'Requested',
  TXN_PENDING: 'Pending',
  Failed: 'Failed',
};

const TransactionList = props => {
  const style = useMemo(() => createStyles(), []);
  const [istransactionPopup, setIsTransactionPopup] = useState(false);
  const [transactionDetails, setTransactionDetails] = useState(null);
  const [transactionList, setTransactionList] = useState(null);
  const [keyToFetch, setKeyToFetch] = useState(
    `${props.leadId}_${props.pgOrderId}`,
  );
  const isFocused = useIsFocused();

  const transactionHandler = cardDetails => {
    if (cardDetails && cardDetails?.status !== 'SUCCESS') {
      return;
    }
    setIsTransactionPopup(!istransactionPopup);
    setTransactionDetails(cardDetails);
  };
  useEffect(() => {
    setTransactionDetails(null);
  }, [isFocused]);

  const globalStatePaymentReducer = useSelector(state => state.PaymentReducer);
  const dispatch = useDispatch();
  useEffect(() => {
    const cardDetails = props.cardData?.cardDetails;

    let cardDetailList = [];
    if (cardDetails?.Attempts?.length) {
      cardDetails.Attempts?.map((attemptObj, index) => {
        let date = null;
        let time = null;
        if (attemptObj?.txDate) {
          date = DateTimeUtils.formatTime(attemptObj?.txDate, TIME_FORMAT13);
          time = DateTimeUtils.formatTime(attemptObj?.txDate, TIME_FORMAT14);
        }
        cardDetailList.push({
          txAmount: cardDetails?.txAmount ? cardDetails?.txAmount : null,
          date: date,
          time: time,
          paidWith: attemptObj.cardType ? attemptObj.cardType : null,
          cardlast4digit: attemptObj.cardlast4digit,
          status: TRANSACTION_STATUS[attemptObj.txStatus],
          txMessage: TRANSACTION_STATUS1[attemptObj.txMessage],
          pgTxnId: attemptObj.pgTxId,
        });
      });
    } else if (cardDetails && Object.keys(cardDetails)?.length) {
      let date = null;
      let time = null;
      if (props.cardData?.pymentSuccessAt || cardDetails?.txDate) {
        let uiDate = props.cardData?.pymentSuccessAt || cardDetails?.txDate;
        date = DateTimeUtils.formatTime(uiDate, TIME_FORMAT13);
        time = DateTimeUtils.formatTime(uiDate, TIME_FORMAT14);
      }

      cardDetailList.push({
        txAmount: cardDetails?.txAmount ? cardDetails?.txAmount : null,
        date: date,
        time: time,
        paidWith: cardDetails.cardType ? cardDetails.cardType : null,
        status: TRANSACTION_STATUS[cardDetails.txStatus],
        pgTxnId: cardDetails.pgTxnId,
        txMessage: TRANSACTION_STATUS1[cardDetails.txMessage],
      });
    }
    setTransactionList([...cardDetailList]);
  }, [isFocused]);

  if (istransactionPopup) {
    return (
      <Modal
        animationType="slide"
        transparent={true}
        visible={istransactionPopup}>
        <TransactionPopup
          transaction={transactionDetails}
          istransactionPopup={istransactionPopup}
          transactionHandler={transactionHandler}
          cardData={props.cardData}
        />
      </Modal>
    );
  }
  return (
    <>
      {transactionList &&
        transactionList.length > 0 &&
        transactionList?.map((transaction, index, array) => {
          let statusText = transaction.txMessage;
          let statusViewStyle = null;
          let statusTextStyle = null;
          if (transaction?.status == 'SUCCESS') {
            statusViewStyle = style.textUnderLineSuccess;
            statusTextStyle = style.statusSuccessText;
          } else {
            statusTextStyle = style.statusFailedText;
          }
          return (
            <React.Fragment key={index}>
              <View style={style.transactionSection}>
                <View style={style.firstCol}>
                  {transaction?.txAmount && (
                    <Text style={style.amounttext}>
                      {Strings.AED} {transaction?.txAmount}
                    </Text>
                  )}
                  {transaction?.date && transaction?.time && (
                    <Text style={style.dateText}>
                      {transaction?.date} | {transaction?.time}
                    </Text>
                  )}
                </View>
                {transaction?.status == 'SUCCESS' &&
                transaction?.paidWith &&
                transaction?.cardlast4digit ? (
                  <View style={style.secondCol}>
                    <Text style={style.txtText}>{Strings.PAID_WITH_TXT}</Text>
                    <Text style={style.txtText1}>
                      {transaction?.paidWith}
                      {`${
                        transaction?.paidWith
                          ? `(****${transaction?.cardlast4digit})`
                          : ''
                      }`}
                    </Text>
                  </View>
                ) : null}
                <TouchableOpacity
                  style={style.statusSection}
                  disabled={transaction.status !== 'SUCCESS'}
                  onPress={() => {
                    transactionHandler(transaction);
                  }}>
                  {statusText && (
                    <View style={statusViewStyle}>
                      <Text style={statusTextStyle}>{statusText}</Text>
                    </View>
                  )}
                </TouchableOpacity>
              </View>
              {array.length - 1 > index && <View style={style.greyline}></View>}
            </React.Fragment>
          );
        })}
    </>
  );
};

export default TransactionList;
