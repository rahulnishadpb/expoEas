import React, {useMemo} from 'react';
import {View, Text, Image, TouchableOpacity} from 'react-native';
import CustomTooltip from '../../../../common/tooltip/CustomTooltip';
import {SvgUri} from 'react-native-svg';
import {QuickFilterJson} from '../../../../utilities/Constants';
import {useSelector} from 'react-redux';
import createStyles from './style';
import Strings from '../../../../utilities/Strings';
import getColors from '../../../../utilities/Color';
import {quotesEnquiry} from '../../quotesV2/api/quoteApiCall';
import Icons from '../../../../utilities/IconsV2';
import SaveUpToV2 from './SaveUptoV2';

let quickFilterJson = {...QuickFilterJson[5]};
const Colors = getColors();
const TermQuotesCard = ({
  enquiries,
  enquiryId,
  refUrl,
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
  console.log(singleQuotes, 'Plan');
  const style = useMemo(() => createStyles(), []);
  let tooltip = [];
  singleQuotes?.features?.map(feature => {
    feature.title && tooltip.push(feature.title);
  });
  let showPriceOnRequest =
    singleQuotes?.referral?.isReferral == 1 ||
    singleQuotes?.showPriceOnRequest == 1;

  const hasDescription = !!singleQuotes?.offers?.[0]?.description;

  const planIdNum = Number(singleQuotes?.planId);
  const hasPayTerm =
    !!singleQuotes?.isPayTermAvailable ||
    !!singleQuotes?.isCriticalIllnessPlan ||
    [846, 889].includes(planIdNum);

  return (
    <View style={style.termInsuranceCard}>
      <View
        style={[
          {flexDirection: 'row', alignItems: 'center'},
          hasDescription && hasPayTerm
            ? {justifyContent: 'space-between'}
            : {justifyContent: 'flex-start'},
        ]}>
        {hasDescription && (
          <View
            style={[
              style.offerDescriptionSection,
              {flexShrink: 1, paddingRight: 8},
            ]}>
            <Text style={style.offersDescriptiontext}>
              {singleQuotes?.offers?.[0]?.description}
            </Text>
          </View>
        )}

        {hasPayTerm && (
          <View
            style={[
              style.limitedPaySection,
              hasDescription ? {marginLeft: 'auto'} : null,
            ]}>
            {singleQuotes?.isPayTermAvailable && (
              <Text style={style.approxText1}>Limited Pay Term</Text>
            )}
            {singleQuotes?.isCriticalIllnessPlan && (
              <Text style={style.approxText1}>Critical illness</Text>
            )}
            {[846, 889].includes(planIdNum) && (
              <Text style={style.approxText1}>Instant Issuance</Text>
            )}
          </View>
        )}
      </View>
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
        <View>
          {singleQuotes?.limits
            ?.map(limit => {
              if (quickFilterJson[limit.name]) {
                return {
                  ...limit,
                  filterSortMasterId:
                    quickFilterJson[limit.name].filterSortMasterId,
                };
              }
              return limit;
            })
            ?.map(limit => {
              return (
                <View key={limit?.name} style={style.limitValueAmountContainer}>
                  <View>
                    <Text style={style.text1}>{limit?.name}</Text>
                  </View>
                  <View style={style.limitValueAmountContainer1}>
                    <Text style={style.text2}>{limit?.value}</Text>
                    <TouchableOpacity
                      onPress={() => {
                        quickFilterMasterIdHandler(limit.filterSortMasterId);
                        quickFilterVisibiltyHandler(true);
                      }}>
                      <Image
                        style={{
                          height: 16,
                          width: 16,
                          marginLeft: 6,
                        }}
                        resizeMode="contain"
                        source={Icons.IC_GROUP}
                      />
                    </TouchableOpacity>
                  </View>
                </View>
              );
            })}
        </View>
        {singleQuotes?.isPayTermAvailable && !singleQuotes?.effectiveSaving ? (
          <SaveUpToV2
            limitedData={props.limitedData}
            handleSaveMoneyModal={props.handleSaveMoneyModal}
            countryProductId={props.countryProductId}
            sortFiltersPayload={props.sortFiltersPayload}
            refUrl={props.refUrl}
            refreshHandler={props.refreshHandler}
          />
        ) : null}
        <View style={style.inclusionContainer}>
          <View style={style.inclusionContainer1}>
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

      <View style={style.greyline} />
      <View style={style.riderBottomSection}>
        <View style={style.riderBottomSection1}>
          <View style={style.riderBottomSection2}>
            <Text style={style.riderText}>{Strings.RIDER}</Text>
          </View>
          <View style={{width: '79%'}}>
            <TouchableOpacity
              onPress={() => {
                if (singleQuotes?.addons?.length > 0) {
                  setIsShowAvailableRider(true);
                  setSelectedRiderQuote(singleQuotes);
                }
              }}
              style={style.includingOptionalSection}>
              <View>
                <Text style={style.includingOptionalText}>
                  {singleQuotes?.addons?.length > 0
                    ? `${
                        singleQuotes?.addons?.filter(addon => addon.is_included)
                          .length
                      } including and ${
                        singleQuotes?.addons?.filter(
                          addon => !addon.is_included,
                        ).length
                      } Optional`
                    : ' Not Available'}
                </Text>
              </View>
              <View style={{marginLeft: '2.5%'}}>
                <Image
                  style={{
                    height: 16,
                    width: 16,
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

        <View style={style.certificateSection}>
          {singleQuotes?.insurerPartner?.map(singleInsurerPartner => {
            return (
              <TouchableOpacity
                onPress={() => {
                  insurerCertificateHandler(singleInsurerPartner);
                }}
                key={singleInsurerPartner.certificateType}
                style={style.cardPartnerContainer1}>
                <SvgUri
                  height={20}
                  width={20}
                  uri={singleInsurerPartner.icon}
                />
              </TouchableOpacity>
            );
          })}
        </View>
      </View>
      <View style={style.bottomContainer}>
        {/* Plan details */}
        <TouchableOpacity
          onPress={() => planDetailsHandler(singleQuotes)}
          style={style.bottomRowSection}>
          <Text style={style.planDetailsText}>{Strings.PLAN_DETAILS}</Text>
          <Image
            style={[style.chevronImg, {tintColor: Colors.BLUE_D1}]}
            resizeMode="contain"
            source={{
              uri: Icons.IC_RIGHT_CHEVRON,
            }}
          />
        </TouchableOpacity>
        <TouchableOpacity
          style={style.bottomRowSection}
          onPress={() => {
            selectedPlanArray(singleQuotes);
          }}>
          <View
            style={[
              style.checkmarkContainer,
              isSelected && style.selectedCheckmark,
            ]}>
            {isSelected && <Text style={style.checkmark}>✓</Text>}
          </View>
          <Text style={style.checkmarkText}>{Strings.ADD_TO_COMPARE}</Text>
        </TouchableOpacity>

        {/* ShortList */}
        <TouchableOpacity
          style={style.bottomRowSection}
          onPress={() => {
            selectedShortArray(singleQuotes);
          }}>
          <View style={[style.shortlistCircleSection]}>
            {!isShortSelected ? (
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
  );
};

export default TermQuotesCard;
