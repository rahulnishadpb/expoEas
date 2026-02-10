import React, {useMemo} from 'react';
import {View, Text, Image, TouchableOpacity} from 'react-native';
import {SvgUri} from 'react-native-svg';
import CustomTooltip from '../../../../common/tooltip/CustomTooltip';
import AnnualTripCard from './AnnualTripCard';
import {QuickFilterJson} from '../../../../utilities/Constants';
import {useSelector} from 'react-redux';
import createStyles from './style';
import getColors from '../../../../utilities/Color';
import SvgImage from '../../../../common/v2/image/SvgImage';
import Icons from '../../../../utilities/IconsV2';
import Strings from '../../../../utilities/Strings';

let quickFilterJson = {...QuickFilterJson[2]};
const TravelQuotesCard = ({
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
  membersData = [],
  index = 0,
  enquiries,
  countryProductId,
  refUrl,
  enquiryId,
  ...props
}) => {
  const Colors = getColors();
  const style = useMemo(() => createStyles(), []);
  let tooltip = [];
  singleQuotes?.membersBreakup?.map(memberBreakup => {
    tooltip.push(
      `${
        membersData.find(memberData => {
          if (memberData.id == memberBreakup.memberId) {
            return memberData;
          }
        })?.relationshipName
      } :AED ${memberBreakup.basicPremium}`,
    );
  });

  return (
    <View style={style.travelInsuranceCard}>
      {singleQuotes?.badge1 && (
        <View
          style={[
            style.offerDescriptionSection,
            {backgroundColor: singleQuotes.badgeColourCode},
          ]}>
          <Text style={style.offersDescriptionText}>{singleQuotes.badge1}</Text>
        </View>
      )}
      <View style={style.travelInsuranceCard1}>
        <View style={style.insuranceCardSection}>
          <View style={style.providerLogoContainer}>
            <Image
              style={style.providerImg}
              source={{
                uri: singleQuotes.providerLogo,
              }}
            />
          </View>
          <View style={style.planNameContainer}>
            <Text style={style.planNameText}>{singleQuotes.planName}</Text>
            <Text style={style.providerNameText}>
              {singleQuotes.providerName}
            </Text>
          </View>
        </View>
      </View>
      <View style={style.travelInsuranceCard1}>
        {singleQuotes?.limits?.map((limit, index) => {
          return (
            <View style={style.limitValueAmountContainer} key={index}>
              <View
                style={[
                  style.limitTextContainer,
                  {justifyContent: 'flex-start'},
                ]}>
                <Text style={style.limitNameText}>{limit.name}</Text>
              </View>
              <View
                style={[
                  style.limitTextContainer,
                  {justifyContent: 'flex-end'},
                ]}>
                <Text numberOfLines={2} style={style.limitValueText}>
                  {limit.value}{' '}
                </Text>
              </View>
            </View>
          );
        })}
      </View>
      <View style={style.instantIssuanceContainer}>
        <View style={style.instantIssuanceContainer1}>
          {singleQuotes?.offers?.map((offer, index) => {
            return (
              <View
                key={index}
                style={{alignItems: 'center', flexDirection: 'row'}}>
                <SvgUri height={20} width={20} uri={offer.image} />
                <Text style={style.instantIssuanceText}>
                  {' '}
                  {offer.description}
                </Text>
              </View>
            );
          })}
        </View>
        {singleQuotes?.membersBreakup?.length > 0 && (
          <View style={style.memberPremiumSection}>
            <Text style={[style.memberPremiumText, {marginRight: '2.5%'}]}>
              {Strings.MEMBER_PREMIUM}
            </Text>
            <CustomTooltip text={tooltip}>
              <Image
                style={[style.informationIcon, {tintColor: Colors.IC_BLUE}]}
                resizeMode="contain"
                source={Icons.IC_INFORMATION}
              />
            </CustomTooltip>
          </View>
        )}
        <View style={style.inclusionContainer2}>
          <TouchableOpacity
            onPress={() => {
              userSelectionHandler(singleQuotes.selection, singleQuotes);
            }}
            style={style.premiumContainer}>
            <Text style={style.premiumValueText}>
              {singleQuotes.basicPremium.unit}{' '}
              {Math.round(singleQuotes.basicPremium.id).toLocaleString()}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
      <View style={style.greyline}></View>
      {singleQuotes?.features?.length > 0 && (
        <View style={style.inclusionContainer}>
          <Text style={style.inclusionText}>{Strings.INCLUSIONS}</Text>
        </View>
      )}
      <View style={style.bottomInclusionContainer}>
        {singleQuotes?.features?.map((feature, ind) => {
          return (
            <View key={ind} style={style.inclusionImg}>
              <SvgImage
                height={20}
                width={20}
                fill={Colors.IC_BLUE}
                url={feature.icon}
              />
              <Text numberOfLines={1} style={style.imgText1}>
                {feature?.title?.split(':')[0]}:
              </Text>
              <Text style={style.imgText2}>{feature?.title?.split(':')[1]}</Text>
            </View>
          );
        })}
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
                source={{uri: Icons.IC_QUOTES_BOOKMARK}}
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

export default TravelQuotesCard;
