import React, {useMemo} from 'react';
import {View, Text, Image, TouchableOpacity} from 'react-native';
import CustomTooltip from '../../../../common/tooltip/CustomTooltip';
import {useSelector} from 'react-redux';
import createStyles from './style';
import Strings from '../../../../utilities/Strings';
import getColors from '../../../../utilities/Color';
import Icons from '../../../../utilities/IconsV2';

const Colors = getColors();
const BikeQuotesCard = ({
  singleQuotes,
  xAxis,
  isShowCompareDetails = false,
  onLayoutHandler = () => {},
  PolicyTermModalHandler = () => {},
  selectedPlan,
  selectedPlanArray,
  compareQuotesArray,
  comparsionDetailsPopupHandler,
  isSelected,
  setIsSelected,
  isShortSelected,
  planDetailsHandler,
  selectedShortArray,
  setIsShowAvailableRider,
  setSelectedRiderQuote,
  quickFilterVisibiltyHandler,
  quickFilterMasterIdHandler,
  insurerCertificateHandler,
  userSelectionHandler,
  ...props
}) => {
  const style = useMemo(() => createStyles(), []);
  let tooltip = [];
  singleQuotes?.features?.map(feature => {
    feature.title && tooltip.push(feature.title);
  });
  let showPriceOnRequest =
    singleQuotes?.referral?.isReferral == 1 ||
    singleQuotes?.showPriceOnRequest == 1;
  return (
    <View style={style.termInsuranceCard}>
      {singleQuotes?.offers?.[0]?.description && (
        <View style={style.offerDescriptionSection}>
          <Text style={style.offersDescriptiontext}>
            {singleQuotes?.offers?.[0]?.description}
          </Text>
        </View>
      )}
      <View style={style.termInsuranceCard1}>
        <View style={style.insuranceCardSection}>
          <View style={style.providerLogoContainer}>
            <Image
              style={style.providerImg}
              source={{
                uri: `${singleQuotes?.providerLogo}`,
              }}
            />
          </View>
          <View style={style.planNameContainer}>
            <Text style={style.planNameText}>{singleQuotes?.planName}</Text>
            {singleQuotes?.planClaimSettlementRatio > 0 && (
              <View style={style.claimSection}>
                <Text style={style.text11}>
                  {Strings.CLAIM_SETTLEMENT_RATIO}{' '}
                </Text>
                <View style={style.claimRatio}>
                  <Text style={{color: Colors.BLUE_D1, fontSize: 12}}>
                    {singleQuotes?.planClaimSettlementRatio}%
                  </Text>
                </View>
              </View>
            )}
          </View>
        </View>

        <View style={style.inclusionContainer}>
          <View style={style.inclusionContainer1}>
            <View>
              <View>
                <Text style={style.inclusionText}>{Strings.INCLUSIONS}</Text>
              </View>
              <View onLayout={event => onLayoutHandler(event)}>
                <CustomTooltip text={tooltip}>
                  <Image
                    style={[style.informationIcon, {tintColor: Colors.BLUE_D1}]}
                    resizeMode="contain"
                    source={Icons.IC_INFORMATION}
                  />
                </CustomTooltip>
              </View>
              <View></View>
            </View>
            <View>
              {singleQuotes?.subLimits

                ?.filter(limits => limits.value !== 'N/A')
                ?.map(limits => {
                  return (
                    <View
                      key={limits?.name}
                      style={style.limitValueAmountContainer}>
                      <View>
                        <Text style={style.text1}>{limits?.name}</Text>
                      </View>
                      <View style={style.limitValueAmountContainer1}>
                        <Text style={style.text2}>{limits?.value}</Text>
                      </View>
                    </View>
                  );
                })}
            </View>
          </View>

          <View style={style.inclusionContainer2}>
            {showPriceOnRequest ? (
              <View style={style.priceOnRequestButtonContainer}>
                <TouchableOpacity
                  onPress={() => {
                    return;
                  }}
                  style={style.premiumSection2}>
                  <Text style={style.premiumValueText2}>
                    {Strings.PRICE_ON_REQUEST}
                  </Text>
                </TouchableOpacity>
                <CustomTooltip text={Strings.SOME_ADDITIONAL_DETAILS}>
                  <Image
                    style={style.informationIcon}
                    resizeMode="contain"
                    source={Icons.IC_INFORMATION}
                  />
                </CustomTooltip>
              </View>
            ) : (
              <View style={style.premiumContainer}>
                <TouchableOpacity
                  onPress={() => {
                    userSelectionHandler(singleQuotes.selection, singleQuotes);
                  }}
                  style={style.premiumContainer1}>
                  <Text style={style.premiumValueText}>
                    {singleQuotes?.basicPremium?.unit}{' '}
                    {Math.round(
                      singleQuotes?.basicPremium?.id,
                    ).toLocaleString()}{' '}
                    {singleQuotes?.paymentFrequency?.unit}
                  </Text>
                </TouchableOpacity>
              </View>
            )}
          </View>
        </View>
      </View>
    </View>
  );
};

export default BikeQuotesCard;
