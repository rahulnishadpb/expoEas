import {View, Text} from 'react-native';
import React, {useMemo} from 'react';
import QuotesTimer from '../../quotesTimer/QuotesTimer';
import Strings from '../../../../utilities/Strings';
import {useSelector} from 'react-redux';
import createStyles from './style';
import getColors from '../../../../utilities/Color';

const StrikeText = props => {
  const style = useMemo(() => createStyles(), []);
  return (
    <View style={style.container}>
      <Text style={style.text}>{props.children}</Text>
      <View style={style.strike} />
    </View>
  );
};
const Colors = getColors();
const PremiumBreakupCard = ({
  v2Quotes,
  enquiries,
  finalPayableAmount,
  referralPlans,
  ...props
}) => {
  const style = useMemo(() => createStyles(), []);
  return (
    <View style={style.premiumBreakupCardContainer}>
      <View style={style.premiumBreakupCard}>
        <View style={style.premiumBreakupCardHeader}>
          <View>
            <Text style={style.text3}>{Strings.PREMIUM_BREAKUP}</Text>
          </View>
        </View>
        <View style={style.premiumBreakupCardSubContaine}>
          {v2Quotes.basicPremium && (
            <View style={style.premiumBreakupCardContentSection}>
              <View>
                <Text style={style.text2}>
                  {'Basic Premium' || v2Quotes.basicPremium.label}
                </Text>
              </View>
              <View>
                <Text style={style.text2}>
                  {v2Quotes.basicPremium.unit} {v2Quotes.basicPremium.value}
                </Text>
              </View>
            </View>
          )}
          {v2Quotes?.addons?.filter(
            (addon, i) => addon.is_selected && !addon.is_included,
          ).length > 0 && (
            <View>
              <Text style={style.text2}>{'Selected Add-ons'}</Text>
            </View>
          )}
          {v2Quotes?.addons
            ?.filter((addon, i) => addon.is_selected && !addon.is_included)
            .map((addon, i) => {
              return (
                <View
                  key={addon.id}
                  style={[
                    style.premiumBreakupCardContentSection,
                    {
                      marginVertical: '0%',
                      marginBottom: '0.5%',
                    },
                  ]}>
                  <View style={{width: '55%'}}>
                    <Text style={[style.text2, {textAlign: 'left'}]}>
                      {addon.name}
                    </Text>
                  </View>
                  <View style={{width: '40%'}}>
                    <Text style={[style.text2, {textAlign: 'right'}]}>
                      {'AED'} {addon.premium}
                    </Text>
                  </View>
                </View>
              );
            })}

          {enquiries?.countryProductId == 3 && v2Quotes?.insurerCharges && (
            <View style={style.premiumBreakupCardContentSection}>
              <View>
                <Text style={[style.text2, {color: Colors.GRAY_TEXT}]}>
                  {'Insurer Charges (included)' ||
                    v2Quotes.insurerCharges.label}
                </Text>
              </View>
              <View>
                <Text style={[style.text2, {color: Colors.GRAY_TEXT}]}>
                  {v2Quotes.insurerCharges.unit} {v2Quotes.insurerCharges.value}
                </Text>
              </View>
            </View>
          )}
          {enquiries.countryProductId != 5 && v2Quotes.tax && (
            <View style={style.premiumBreakupCardContentSection}>
              <View>
                <Text style={style.text2}>{v2Quotes.tax.label}</Text>
              </View>
              <View>
                <Text style={style.text2}>
                  {v2Quotes.tax.unit} {v2Quotes.tax.value}
                </Text>
              </View>
            </View>
          )}
          {((enquiries.countryProductId != 1 &&
            v2Quotes.adminFee &&
            v2Quotes?.adminFee?.id > 0) ||
            enquiries.countryProductId == 1) && (
            <View style={style.premiumBreakupCardContentSection}>
              <View>
                <Text style={style.text2}>
                  {'Admin Fees' || v2Quotes?.adminFee?.label}
                </Text>
              </View>
              <View>
                <StrikeText style={style.text2}>
                  {v2Quotes?.adminFee?.unit || 'AED'}{' '}
                  {v2Quotes?.adminFee?.id || 50}
                </StrikeText>
              </View>
            </View>
          )}
          {v2Quotes.couponDiscount && v2Quotes?.couponDiscount?.id > 0 && (
            <View style={style.premiumBreakupCardContentSection}>
              <View>
                <Text style={style.text2}>
                  {'Promocode Discount' || v2Quotes.couponDiscount.label}
                </Text>
              </View>
              <View>
                <Text style={style.text2}>
                  {v2Quotes.couponDiscount.unit} {v2Quotes.couponDiscount.value}
                </Text>
              </View>
            </View>
          )}
          {v2Quotes?.pbDiscount && v2Quotes?.pbDiscount?.id > 0 && (
            <View style={style.premiumBreakupCardContentSection}>
              <View>
                <Text style={style.text2}>{v2Quotes.pbDiscount.label}</Text>
              </View>
              <View>
                <Text style={style.text2}>
                  {v2Quotes.pbDiscount.unit} {v2Quotes.pbDiscount.value}
                </Text>
              </View>
            </View>
          )}
          {props.selectedOption && props.selectedOption.isActive && (
            <View style={style.premiumBreakupCardContentSection}>
              <View>
                <Text style={style.text2}>
                  {Strings.SELECTED_INSURANCE_PLANS}
                </Text>
                <Text>{Strings.HOME_INSURANCE}</Text>
              </View>
              <View>
                <Text style={style.text2}>
                  {props?.selectedOption?.payableAmount?.unit}{' '}
                  {props?.selectedOption?.payableAmount?.value}
                </Text>
              </View>
            </View>
          )}
        </View>
        {enquiries.countryProductId == 3 && (
          <View>
            <QuotesTimer
              timerInfo={v2Quotes?.planQuotesOffer}
              onTimerEnds={() => props?.onRefresh?.()}
            />
          </View>
        )}
        <View style={style.premiumBreakupCardSubContainer2}>
          {Object?.entries(v2Quotes?.referralAddons || {}).map(
            ([key, value]) => {
              if (referralPlans && referralPlans[value.planId]) {
                return (
                  <View style={style.premiumBreakupAddonSection}>
                    <View>
                      <Text style={style.text2}>{value.addOnName}</Text>
                    </View>
                    <View>
                      <Text style={style.text2}>
                        {referralPlans[value.planId]?.basicPremium?.id}
                      </Text>
                    </View>
                  </View>
                );
              }
            },
          )}
        </View>

        {v2Quotes.payableAmount && (
          <View style={style.premiumBreakupCardFooter}>
            <View>
              <Text style={style.text2}>
                {'Amount Payable' || v2Quotes.payableAmount.label}
              </Text>
            </View>
            <View>
              <Text style={style.text2}>
                {v2Quotes?.payableAmount?.unit} {finalPayableAmount}
              </Text>
              {v2Quotes.paymentFrequency && (
                <Text style={style.text}>{v2Quotes.paymentFrequency.unit}</Text>
              )}
            </View>
          </View>
        )}
      </View>
    </View>
  );
};

export default PremiumBreakupCard;
