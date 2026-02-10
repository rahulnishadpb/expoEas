import React, {useEffect, useMemo, useState} from 'react';
import {View, Text, Image, TouchableOpacity} from 'react-native';
import CustomTooltip from '../../../../common/tooltip/CustomTooltip';
import {SvgUri} from 'react-native-svg';
import {QuickFilterJson} from '../../../../utilities/Constants';
import {useSelector} from 'react-redux';
import createStyles from './style';
import Strings from '../../../../utilities/Strings';
import getColors from '../../../../utilities/Color';

import Icons from '../../../../utilities/IconsV2';
import ThreeDotsLoader from '../../../../common/v2/loader/ThreeDotsLoader';

let quickFilterJson = {...(QuickFilterJson?.[1] || {})};

const CarQuotesCard = ({
  singleQuote,
  quickFilterVisibiltyHandler,
  quickFilterMasterIdHandler,
  setIsShowAvailableRider,
  setSelectedRiderQuote,
  isSelected,
  setIsSelected,
  isShortSelected,
  selectedPlanArray,
  planDetailsHandler,
  selectedShortArray,
  xAxis,
  isShowCompareDetails = false,
  selectedPlan,
  compareQuotesArray,
  comparsionDetailsPopupHandler,
  userSelectionHandler,
  handleSplitTabbyPopup,
  setIsBorEligible,
  setBorEligibleQuotes,
  isBorRequired,
  isQuotesLoading,
  ...props
}) => {
  const Colors = getColors();
  const style = useMemo(() => createStyles(), []);
  let tooltip = [];
  tooltip.push(singleQuote?.voucher?.toolTip);
  const isPreviousInsurer = singleQuote?.offers?.some(
    insurer => insurer.description === 'Previous Insurer',
  );
  const paymentButtonHandler = () => {
    if (isPreviousInsurer && isBorRequired) {
      setIsBorEligible(true);
      setBorEligibleQuotes(singleQuote);
      return;
    } else if (singleQuote?.referral?.isReferral) {
      return;
    } else {
      userSelectionHandler(singleQuote.selection);
      return;
    }
  };
  const [isShortListed, setIsShortListed] = useState(false);
  const [isAddedToCompare, setIsAddedToCompare] = useState(false);
  useEffect(() => {
    setIsShortListed(isShortSelected);
  }, []);
  useEffect(() => {
    setIsAddedToCompare(
      compareQuotesArray.some(singleCompareQuote => {
        return singleCompareQuote.planId == singleQuote.planId;
      }),
    );
  }, [compareQuotesArray.length]);

  const getOffValueString = () => {
    const basicPremium = singleQuote.basicPremium.id;
    const discountedPremium = singleQuote.discountedPremium.id;
    // Calculate Insurer Discount in percentage
    const insurerDiscount = Math.round(
      singleQuote.insurerDiscount
        ? (singleQuote.insurerDiscount.id /
            (basicPremium + singleQuote.insurerDiscount.id)) *
            100
        : 0,
    );
    // Calculate PBW (PB Website) in percentage
    const PBW = Math.round(
      ((basicPremium - discountedPremium) / basicPremium) * 100,
    );
    if (insurerDiscount > 0 && PBW > 0) {
      return `${insurerDiscount}% + ${PBW}% OFF`;
    } else if (insurerDiscount > 0 && PBW <= 0) {
      return `${insurerDiscount}% OFF`;
    } else if (insurerDiscount <= 0 && PBW > 0) {
      return `${PBW}% OFF`;
    }
    return '';
  };
  return (
    <View style={style.insurerCardContainerCar}>
      {singleQuote?.badge2?.[0]?.description && (
        <View
          style={{
            justifyContent: 'flex-end',
            alignItems: 'flex-end',
            width: '100%',
          }}>
          <View style={style.offerDescriptionSection}>
            <Text style={style.offersDescriptiontext}>
              {singleQuote?.badge2?.[0]?.description}
            </Text>
          </View>
        </View>
      )}
      <View style={style.badgeRatingContainer}>
        <View style={style.ratingSection}>
          <Text style={style.starText}>★</Text>
          <Text style={style.ratingText}>{singleQuote.rating}</Text>
        </View>
      </View>
      <View style={style.carInsuranceCard1}>
        <View style={style.insuranceCardSection}>
          <View style={style.providerLogoContainer}>
            <Image
              style={style.providerLogoImg}
              source={{
                uri: `${singleQuote?.providerLogo}`,
              }}
            />
          </View>
          <View style={style.planNameContainer}>
            <Text style={style.planNameText}>{singleQuote?.planName}</Text>
          </View>
        </View>
        <View>
          {singleQuote?.limits
            ?.map(limits => {
              if (quickFilterJson[limits.name]) {
                return {
                  ...limits,
                  filterSortMasterId:
                    quickFilterJson[limits.name].filterSortMasterId,
                };
              }
              return limits;
            })
            ?.filter(limits => limits.value !== 'NA')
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
                    {quickFilterJson[limits.name] && (
                      <TouchableOpacity
                        onPress={() => {
                          quickFilterMasterIdHandler(limits.filterSortMasterId);
                          quickFilterVisibiltyHandler(true);
                        }}>
                        <Image
                          style={{
                            height: 14,
                            width: 14,
                            marginLeft: 6,
                          }}
                          resizeMode="contain"
                          source={Icons.IC_GROUP}
                        />
                      </TouchableOpacity>
                    )}
                  </View>
                </View>
              );
            })}
        </View>
        {singleQuote.garageListUrl && (
          <View style={style.garageListContainer}>
            <TouchableOpacity
              onPress={() => planDetailsHandler(singleQuote, true)}
              style={[style.bottomRowSection, {justifyContent: 'flex-start'}]}>
              <Text style={[style.planDetailsText, {fontSize: 12}]}>
                {Strings.GARAGE_LIST}
              </Text>
              <Image
                style={[style.iconImg, {tintColor: Colors.RIGHT_IC_BLUE11}]}
                resizeMode="contain"
                source={{
                  uri: Icons.IC_RIGHT_CHEVRON,
                }}
              />
            </TouchableOpacity>
            <CustomTooltip text={Strings.TYPICALLY_REFERS_TO}>
              <Image
                style={[style.informationIcon, {marginLeft: '5%'}]}
                resizeMode="contain"
                source={Icons.IC_INFORMATION}
              />
            </CustomTooltip>
          </View>
        )}

        <View style={style.splitPremiumContainer}>
          <View style={style.splitSection}>
            <Text style={style.splitText}>
              {Strings.SPLIT_IN_4}{' '}
              <Text style={style.splitText1}>
                {' '}
                {singleQuote?.payableAmount?.unit}{' '}
                {(singleQuote?.payableAmount?.id / 4).toFixed(2)}
                {'  '}
              </Text>
            </Text>
            <TouchableOpacity
              onPress={() => {
                handleSplitTabbyPopup(true);
              }}>
              <Image
                style={[style.informationIcon, {tintColor: Colors.BLUE_D1}]}
                resizeMode="contain"
                source={Icons.IC_INFORMATION}
              />
            </TouchableOpacity>
          </View>
          {!singleQuote?.referral?.isReferral ? (
            <View style={style.inclusionContainer2}>
              {singleQuote?.pbDiscount?.id > 0 && (
                <View style={style.deletedOffSection}>
                  <Text style={style.deletedTextStyle}>
                    {singleQuote?.payableAmount?.unit}{' '}
                    {parseInt(
                      singleQuote?.payableAmount?.id +
                        singleQuote?.pbDiscount?.id,
                    )}
                  </Text>
                  <Text style={style.text35Off}>{getOffValueString()}</Text>
                </View>
              )}
              <View>
                <TouchableOpacity
                  onPress={() => {
                    userSelectionHandler(singleQuote.selection, singleQuote);
                  }}
                  style={style.premiumContainer1}>
                  <Text style={style.premiumValueText}>
                    {singleQuote?.payableAmount?.unit}{' '}
                    {Math.round(
                      singleQuote?.payableAmount?.id,
                    ).toLocaleString()}{' '}
                    {singleQuote?.paymentFrequency?.unit}
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          ) : (
            <View style={style.priceOnRequestButtonContainer}>
              <TouchableOpacity
                disabled={isQuotesLoading && isPreviousInsurer && isBorRequired}
                onPress={() => {
                  paymentButtonHandler();
                }}
                style={style.premiumSection2}>
                {isQuotesLoading && isPreviousInsurer && isBorRequired ? (
                  <ThreeDotsLoader />
                ) : (
                  <Text style={style.premiumValueText2}>
                    {Strings.PRICE_ON_REQUEST}
                  </Text>
                )}
              </TouchableOpacity>
              <CustomTooltip text={Strings.SOME_ADDITIONAL_DETAILS}>
                <Image
                  style={style.informationIcon}
                  resizeMode="contain"
                  source={Icons.IC_INFORMATION}
                />
              </CustomTooltip>
            </View>
          )}
        </View>
        <View style={style.greyline}></View>
        <View style={style.addonSection}>
          <Text style={style.addonText}>{Strings.ADDONS}</Text>
          <View style={{width: '90%'}}>
            <TouchableOpacity
              onPress={() => {
                if (singleQuote.addons.length > 0) {
                  setIsShowAvailableRider(true);
                  setSelectedRiderQuote(singleQuote);
                }
              }}
              style={style.includingOptionalSection}>
              <View>
                <Text style={style.includingOptionalText}>
                  {singleQuote?.addons?.length > 0
                    ? `${
                        singleQuote.addons.filter(addon => addon?.is_included)
                          ?.length
                      } including and ${
                        singleQuote.addons.filter(addon => !addon?.is_included)
                          ?.length
                      } Optional`
                    : ` Not Available`}
                </Text>
              </View>
              <View style={{marginLeft: '1.5%', backgroundColor: 'white'}}>
                <Image
                  style={{
                    height: 12,
                    width: 12,
                  }}
                  resizeMode="contain"
                  source={{
                    uri: Icons.IC_INFOSQARE,
                  }}
                />
              </View>
            </TouchableOpacity>
          </View>
        </View>
        <View style={style.bottomContainer}>
          {/* Plan details */}
          <TouchableOpacity
            onPress={() => planDetailsHandler(singleQuote)}
            style={style.bottomRowSection}>
            <Text style={style.planDetailsText}>{Strings.PLAN_DETAILS}</Text>
            <Image
              style={[style.iconImg, {tintColor: Colors.RIGHT_IC_BLUE11}]}
              resizeMode="contain"
              source={{
                uri: Icons.IC_RIGHT_CHEVRON,
              }}
            />
          </TouchableOpacity>
          <TouchableOpacity
            style={style.bottomRowSection}
            onPress={() => {
              selectedPlanArray(singleQuote);
            }}>
            <View
              style={[
                style.checkmarkContainer,
                isAddedToCompare && style.selectedCheckmark,
              ]}>
              {isAddedToCompare && <Text style={style.checkmark}>✓</Text>}
            </View>
            <Text style={style.checkmarkText}>{Strings.ADD_TO_COMPARE}</Text>
          </TouchableOpacity>
          {/* ShortList */}
          <TouchableOpacity
            style={style.bottomRowSection}
            onPress={() => {
              selectedShortArray(singleQuote);
              setIsShortListed(!isShortListed);
            }}>
            <View style={[style.shortlistCircleSection]}>
              {!isShortListed ? (
                <Image
                  style={style.bookmarkImg}
                  resizeMode="contain"
                  source={{
                    uri: Icons.IC_QUOTES_BOOKMARK,
                  }}
                />
              ) : (
                <Image
                  style={style.bookmarkImg1}
                  resizeMode="contain"
                  source={Icons.IC_BOOKMARK_ACTIVE}
                />
              )}
            </View>
            <Text style={style.shortlistText}>{Strings.SHORTLIST}</Text>
          </TouchableOpacity>
        </View>
      </View>
      {/* feature */}
      {singleQuote?.offers?.[0]?.description && (
        <View style={style.bottomFeatureSection}>
          <View style={{width: '5%'}}>
            <SvgUri height={14} width={14} uri={Icons.IC_FEATURE} />
          </View>
          <View>
            <Text style={style.featureText}>{Strings.FEATURES}</Text>
          </View>
          <View style={{width: '70%'}}>
            <Text numberOfLines={1} style={style.featureText1}>
              ✓ {singleQuote?.offers?.[0]?.description}
            </Text>
          </View>
          <CustomTooltip
            text={[
              ...singleQuote?.offers
                ?.filter((item, i) => {
                  if (i !== 0) {
                    return item;
                  }
                })
                .map(item => item.description),
            ]}>
            <Text style={style.moreText}>{Strings.MORE}</Text>
          </CustomTooltip>
        </View>
      )}
      {/* offers */}
      {singleQuote?.voucher && (
        <View style={style.bottomOfferSection}>
          <View style={{width: '5%'}}>
            <SvgUri height={16} width={16} uri={Icons.IC_OFFERS} />
          </View>
          <Text style={style.featureText}>{Strings.OFFERS}</Text>
          <Text style={style.featureText1}>{singleQuote?.voucher?.data}</Text>
          <View style={style.toolTipSection}>
            <CustomTooltip text={singleQuote?.voucher?.toolTip}>
              <Image
                style={style.informationIcon}
                resizeMode="contain"
                source={Icons.IC_INFORMATION}
              />
            </CustomTooltip>
          </View>
        </View>
      )}
    </View>
  );
};

export default CarQuotesCard;
