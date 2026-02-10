import React, {useMemo, useState} from 'react';
import {
  View,
  Text,
  Modal,
  TouchableOpacity,
  Image,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import Strings from '../../../../utilities/Strings';
import createStyles from './style';
import {useDispatch, useSelector} from 'react-redux';
import {useNavigation} from '@react-navigation/native';
import {createPaymentAmendment} from '../api/thankYouApiCall';
import Icons from '../../../../utilities/IconsV2';
import {SvgUri} from 'react-native-svg';
import {fallback, isPageLoading} from '../../../../reducersV2/thankyouSlice';

const PaymentSettle = ({navigateToNext}) => {
  const dispatch = useDispatch();
  const {planData, pageDetails} = useSelector(state => state.thankyou);
  const style = useMemo(() => createStyles(), []);
  const {paidAmount, payableAmount, releasedAmount, isPaymentActionRequired} =
    planData || {};
  const [isError, setIsError] = useState(false);
  const [popupType, setPopupType] = useState(null);
  //quotes - 2
  //pay now - 1
  const navigator = useNavigation();

  const setIsLoader = status => {
    dispatch(isPageLoading(status));
  };

  const navigateToQuotes = async actionType => {
    const payload = {
      enquiryId: pageDetails?.enquiryId,
      actionType,
    };
    try {
      setIsError(false);
      setIsLoader(true);
      const response = await createPaymentAmendment(
        payload,
        pageDetails?.refUrl,
      );
      setIsLoader(false);
      if (response?.isSuccess) {
        if (actionType === 'EXISTING_PLAN_WITH_NEW_PREMIUM') {
          if (navigateToNext) {
            navigateToNext();
            return;
          }
        } else if (actionType === 'NEW_PLAN') {
          let newFallback = response;
          dispatch(
            fallback({
              fallbackObject: newFallback?.fallback,
              isFallbackVisible: !newFallback?.fallback?.config?.message,
            }),
          );
        }
      } else {
        setIsError(response?.message);
      }
    } catch (error) {
      console.log('API Fail', error);
      setIsError(error?.message);
    }
  };

  return (
    <View>
      {/* Collect amount from user */}
      {isPaymentActionRequired ? (
        <View style={style.paymentCardContainer}>
          <Text style={style.headingText}>
            {' '}
            {Strings.LOOKS_LIKE_YOUR + '\n' + Strings.BASED_ON_UPDATED_DETAILS}
          </Text>
          <View style={style.premiumRow}>
            <View style={style.premiumContainer1}>
              <View style={style.statusLabel}>
                <Text style={style.statustext}>{Strings.OLD_PREMIUM}</Text>
              </View>
              <Text style={style.text1}>
                {paidAmount?.unit} {Math.round(paidAmount?.id).toLocaleString()}
              </Text>
            </View>
            <View style={style.premiumContainer2}>
              <View style={style.statusLabel1}>
                <Text style={style.statustext1}>{Strings.NEW_PREMIUM}</Text>
              </View>
              <Text style={style.newtext1}>
                {payableAmount?.unit}{' '}
                {Math.round(payableAmount?.id).toLocaleString()}
              </Text>
            </View>
          </View>

          <TouchableOpacity
            style={style.payNowButton}
            onPress={() => {
              setPopupType(1);
            }}>
            <Text style={style.paytext}>
              {Strings.PAY} {payableAmount?.unit}{' '}
              {Math.round(payableAmount?.id).toLocaleString()}
            </Text>
          </TouchableOpacity>
          <Text style={style.andText}>
            {Strings.AND_GET_BACK} ({paidAmount?.unit}{' '}
            {Math.round(paidAmount?.id).toLocaleString()}){' '}
          </Text>

          {/* Show error message if API call fails */}
          {isError && <Text style={style.errormsg}>{isError}</Text>}
          <View style={style.bottomContainer}>
            <View style={{marginLeft: 5}}>
              <Text style={style.notText}>{Strings.NOT_HAPPY_WITH}</Text>
              <TouchableOpacity
                onPress={() => {
                  setPopupType(2);
                }}>
                <Text style={style.cancelText}>
                  {Strings.CANCEL_TO_UNBLOCK}
                </Text>
              </TouchableOpacity>
            </View>
            <View>
              <Text style={style.pleaseText}>{Strings.DONT_WORRY_YOUR}</Text>
            </View>
          </View>
        </View>
      ) : releasedAmount?.id > 0 ? (
        <View style={style.cardContainer11}>
          <View style={style.flexSection}>
            <View style={style.talkToExpertSection}>
              <SvgUri height={40} width={40} uri={Icons.IC_THANKYOU} />
            </View>
            <View style={style.textSection}>
              <Text style={style.goodNewsText}>
                {Strings.GOOD_NEWS}{' '}
                <Text style={{fontWeight: 'bold'}}>
                  {releasedAmount?.unit}{' '}
                  {Math.round(releasedAmount?.id).toLocaleString()}.
                </Text>{' '}
                <Text style={{fontWeight: 'bold'}}>
                  {releasedAmount?.unit}{' '}
                  {Math.round(releasedAmount?.id).toLocaleString()}
                </Text>{' '}
                {Strings.WILL_BE_UNBLOCKED}
              </Text>
            </View>
          </View>
        </View>
      ) : null}

      {popupType == 1 || popupType == 2 ? (
        <Modal
          animationType="fade"
          transparent={true}
          visible={popupType == 1 || popupType == 2}
          onRequestClose={() => {
            setPopupType(null);
          }}>
          <SafeAreaView style={style.halfmodalMainSection}>
            <TouchableOpacity
              onPress={() => {
                setPopupType(null);
              }}>
              <Image
                style={style.halfmodalCloseIcon}
                resizeMode="contain"
                source={Icons.IC_CLOSEBLACK}
              />
            </TouchableOpacity>
            <View style={style.modalContent}>
              <View style={style.detailsContainer}>
                <Text style={style.popupText}>
                  {popupType == 1
                    ? Strings.DO_WANT_TO
                    : popupType == 2
                    ? Strings.DO_WANT_TO_CANCEL
                    : ''}
                </Text>
                <View style={style.buttonRow}>
                  <TouchableOpacity
                    style={style.gobackContainer}
                    onPress={() => {
                      setPopupType(null);
                    }}>
                    <Text style={style.goText}>
                      {popupType == 1
                        ? Strings.GO_BACK
                        : popupType == 2
                        ? Strings.NO
                        : ''}
                    </Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={style.yesContainer}
                    onPress={() => {
                      setPopupType(null);
                      if (popupType == 1) {
                        navigateToQuotes('EXISTING_PLAN_WITH_NEW_PREMIUM');
                      } else if (popupType == 2) {
                        navigateToQuotes('NEW_PLAN');
                      }
                    }}>
                    <Text style={style.yesText}>{Strings.YES}</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </SafeAreaView>
        </Modal>
      ) : null}
    </View>
  );
};

export default PaymentSettle;
