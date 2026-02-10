import React, {useMemo, useState} from 'react';
import {View, Text, Image, TouchableOpacity} from 'react-native';
import {useSelector} from 'react-redux';
import createStyles from './style';
import Strings from '../../../../../utilities/Strings';
import {renderPolicyPremium} from '../../modules/ThankyouUI/PolicyPremium';
import getColors from '../../../../../utilities/Color';
import FormatUtils from '../../../../../utilities/FormatUtils';

const ThankyouPremiumBreakup = ({DetailsPopupHandler}) => {
  const {enquiries, planData, pageDetails, parentEnquiries, countryProductId} =
    useSelector(state => state.thankyou);

  let policyPremium = renderPolicyPremium(
    pageDetails?.countryProductId,
    planData,
    parentEnquiries,
  );

  const style = useMemo(() => createStyles(), []);
  const Colors = getColors();
  const [isDropDownShow, setIsDropDownShow] = useState(false);
  const handleRiderDropDown = () => {
    setIsDropDownShow(!isDropDownShow);
  };
  let newAmountPaid =
    planData?.paidAmount?.id == 0
      ? planData?.payableAmount?.id
      : planData?.paidAmount?.id;

  let refundAmount = parentEnquiries?.bookings?.items?.[0]?.refund;
  // Memoized calculations
  const [settlements] = useMemo(() => {
    let premium = 0;
    let discount = 0;
    const validSettlements = [];
    if (enquiries?.enquiries) {
      enquiries?.enquiries?.forEach(
        ({enquiryType, settlements: enquirySettlements}) => {
          if (countryProductId !== 3 && enquiryType !== 'PARENT_ENQUIRY')
            return;
          enquirySettlements?.forEach(
            ({settlementStatus, settlementTypeId, amount}) => {
              const isPaid = settlementStatus === 1 || countryProductId !== 1;
              if (isPaid) {
                if (settlementTypeId === 2) premium += amount;
                else if ([1, 4].includes(settlementTypeId)) discount += amount;
              }
            },
          );
        },
      );
      if (discount > 0) {
        validSettlements.push({
          settlementTypeDisplayName: 'Additional Discount',
          amount: FormatUtils.formatNumber(discount),
        });
      }
      if (premium > 0) {
        validSettlements.push({
          settlementTypeDisplayName: 'Additional Premium',
          amount: FormatUtils.formatNumber(premium),
        });
      }
    }
    return [validSettlements];
  }, [enquiries, countryProductId]);

  let settlementDetails = settlements?.[0];

  const renderPlan = () => {
    return (
      <View style={style.planNameSection}>
        <Text style={style.planNameText}>{planData?.planName}</Text>
        <Text style={style.referenceNoText}>
          {Strings.REFERENCE_NO} {enquiries?.enquiries?.[0]?.pbMatrixLeadId}
        </Text>
      </View>
    );
  };

  const renderLimits = () => {
    return planData?.limits?.length ? (
      <View style={style.limitValueSection}>
        {planData?.limits?.map((limits, index) => {
          return (
            <View key={index} style={style.limitsContainer}>
              <View style={style.limitWidth}>
                <Text style={style.text1}>{limits.name}</Text>
              </View>
              <View>
                <Text style={style.text2}>{limits.value}</Text>
              </View>
            </View>
          );
        })}
      </View>
    ) : null;
  };

  const renderPolicyPrem = () => {
    return (
      <View style={style.policyPremiumSection}>
        <Text style={style.text1}>{Strings.POLICY_PREMIUM}</Text>
        <Text style={style.text2}>
          {policyPremium} {planData?.paymentFrequency?.unit}
        </Text>
      </View>
    );
  };

  const renderSettlement = () => {
    return (
      <>
        {settlementDetails?.amount && (
          <View style={style.policyPremiumSection}>
            <Text style={style.text1}>
              {settlementDetails?.settlementTypeDisplayName}
            </Text>
            <Text style={style.text2}>
              {Strings.AED} {settlementDetails?.amount}
            </Text>
          </View>
        )}
        {settlementDetails?.amount && planData?.payableAmount?.id && (
          <View style={style.settlementSection}>
            <Text style={style.paidlabelText}>{Strings.AMOUNT_PAYABLE}</Text>
            <View style={style.payableSection}>
              <Image
                style={{
                  height: 10,
                  width: 10,
                }}
                resizeMode="contain"
                source={require('../../../../../assets/v2/warning.png')}
              />
              <Text style={style.paidUnitText}>
                {' '}
                {planData?.payableAmount?.unit} {planData?.payableAmount?.id}
              </Text>
            </View>
          </View>
        )}
      </>
    );
  };

  const renderAddon = () => {
    return planData?.addons?.length ? (
      <View style={style.riderSection}>
        <View style={style.flexRow}>
          <Text style={style.riderBoldText}>{Strings.RIDER}</Text>
          <TouchableOpacity
            onPress={() => {
              handleRiderDropDown();
            }}
            style={style.riderdropdown}>
            <Image
              style={[style.chevronImg, {tintColor: Colors.BLUE_D1}]}
              resizeMode="contain"
              source={{
                uri: `https://cdn.policybazaar.ae/pbuae/images/down-chevron-mobile-app.png`,
              }}
            />
          </TouchableOpacity>
        </View>
        {isDropDownShow &&
          planData?.addons?.map((item, i) => {
            return (
              item.is_available &&
              (item.is_included || item.is_selected) && (
                <View key={`${item.name} ${item.coverText}` + i}>
                  <View style={style.riderDropDownSection}>
                    <View style={style.checkmarkContainer}>
                      <Text style={style.checkmark}>✓</Text>
                    </View>
                    <View style={style.addonsListContainer}>
                      <Text style={style.addonsListText}>
                        {item.name.toLowerCase().includes('cover') ||
                        !item.coverText
                          ? item.name
                          : `${item.name} Cover `}
                        {`: ${item.coverText}`}
                        {item?.termText ? ` Term : ${item.termText}` : ''}
                      </Text>
                      <Text style={style.addonPremiumText}>
                        {item.premium > 0
                          ? ' AED ' + item.premium
                          : item.is_included
                          ? 'included'
                          : 'Free'}
                      </Text>
                    </View>
                  </View>
                </View>
              )
            );
          })}
      </View>
    ) : null;
  };

  return (
    <View style={style.cardContainer}>
      {renderPlan()}
      {renderLimits()}
      <View>
        {renderPolicyPrem()}
        {renderSettlement()}
      </View>
      {renderAddon()}
      <View style={style.thankyouContainer}>
        <View>
          <View style={style.amountSection}>
            <Text style={style.amountText}>{Strings.AMOUNT_PAID}</Text>
            <View style={style.aedSection}>
              <Text style={style.paidText1}>
                {Strings.AED} {newAmountPaid}{' '}
              </Text>
              {![2, 5].includes(countryProductId) && (
                <TouchableOpacity
                  style={style.detailsSection}
                  onPress={() => {
                    DetailsPopupHandler(true);
                  }}>
                  <Text style={style.detailsText}>{Strings.DETAILS}</Text>
                </TouchableOpacity>
              )}
            </View>
          </View>
          {refundAmount && (
            <View style={style.refundRow}>
              <Text style={style.amountText}>{Strings.AMOUNT_REFUNDED}</Text>
              <Text style={style.refundText}>
                {' '}
                {Strings.AED} {refundAmount}
              </Text>
            </View>
          )}
        </View>
      </View>
    </View>
  );
};

export default ThankyouPremiumBreakup;
