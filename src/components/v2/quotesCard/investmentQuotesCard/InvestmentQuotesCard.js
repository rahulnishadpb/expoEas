import {
  ImageBackground,
  Modal,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useMemo, useState} from 'react';
import {SafeAreaView} from 'react-native-safe-area-context';
import CustomImage from '../../../../common/v2/fields/customImage/CustomImage';
import CustomTooltip from '../../../../common/tooltip/CustomTooltip';
import Filter from '../strategyFilter/Filter';
import KnowMorePopup from '../../quotesV2/knowMorePopup/KnowMorePopup';
import LinearGradient from 'react-native-linear-gradient';
import Strings from '../../../../utilities/Strings';
import createStyles from './style';
import getColors from '../../../../utilities/Color';
import {useNavigation} from '@react-navigation/native';
import {useSelector} from 'react-redux';
import FormatUtils from '../../../../utilities/FormatUtils';
import InvestmentFrequencyModal from './investmentFrequencyModal/InvestmentFrequencyModal';
import {quotesEnquiry} from '../../quotesV2/api/quoteApiCall';
import ValidationUtils from '../../../../utilities/ValidationUtils';

const InvestmentQuotesCard = ({
  enquiries,
  singleQuotes,
  planDetailsHandler,
  userSelectionHandler,
  isShowUsd,
  enquiryId,
  refUrl,
  setIsLoader,
}) => {
  const style = useMemo(() => createStyles(), []);
  const Colors = getColors();
  const navigator = useNavigation();
  const [isKnowMore, setIsKnowMore] = useState(false);
  const [isFrequencyModalVisible, setIsFrequencyModalVisible] = useState(false);

  const handleFrequencySelect = async selectedFrequency => {
    let enquiry = enquiries?.find(singleEnquiries => {
      return singleEnquiries.enquiryType == 'PARENT_ENQUIRY';
    });
    if (enquiry && selectedFrequency) {
      let reqParams = {
        enquiryId: enquiryId,
        investmentFrequency: enquiry?.investmentFrequency?.id,
        investmentTerm: enquiry?.investmentTerm?.id,
        withdrawalTerm: enquiry?.withdrawalTerm?.id,
      };
      if (enquiry?.investmentFrequency?.id == 20) {
        reqParams = {
          ...reqParams,
          investmentFrequency: selectedFrequency?.id,
          investmentTerm: 10,
          withdrawalTerm: 10,
        };
      }
      if (selectedFrequency?.id == 20) {
        reqParams = {
          ...reqParams,
          investmentFrequency: selectedFrequency?.id,
          investmentTerm: 1,
          withdrawalTerm: 10,
        };
      }
      try {
        setIsLoader(true);
        let res = await quotesEnquiry(reqParams, refUrl);
        console.log('Updating enquiry:', res);
        setIsFrequencyModalVisible(false);
        setIsLoader(false);
        if (res?.success) {
          userSelectionHandler(singleQuotes.selection, singleQuotes);
        }
      } catch (error) {
        console.error('Error updating enquiry:', error);
        setIsLoader(false);
        setIsFrequencyModalVisible(false);
      }
    }
  };

  const handleKnowMoreVisible = () => {
    const selectedFrequency = enquiries?.[0]?.investmentFrequency?.id;
    const hasValidFrequency =
      ValidationUtils.checkValueExists(selectedFrequency);
    const availableFrequencies = singleQuotes?.availablePaymentFrequencies;

    // Check if selected frequency is available in the quotes
    const isFrequencyAvailable =
      hasValidFrequency &&
      availableFrequencies?.length &&
      availableFrequencies.some(freq => freq.id === selectedFrequency);

    if (singleQuotes?.planId === 1597) {
      setIsKnowMore(!isKnowMore);
    } else if (availableFrequencies?.length && (!hasValidFrequency || !isFrequencyAvailable)) {
      handlefrequencyModalVisible();
    } else {
      userSelectionHandler(singleQuotes.selection, singleQuotes);
    }
  };

  const handlefrequencyModalVisible = () => {
    if ((singleQuotes?.availablePaymentFrequencies?.length ?? 0) > 0) {
      setIsFrequencyModalVisible(prev => !prev);
    }
  };
  const usdRate = singleQuotes?.providerId === 89 ? 0.27173913 : 0.27137;

  const toolTip =
    singleQuotes?.planId === 1144
      ? 'Growth rate is as per the historical performance of the funds and government regulations.\nFuture maturity value may vary accordingly.\nMaturity value is inclusive of both FMC and AMC.\nFMC - Fund management charges, AMC - Asset management charges'
      : 'This is as per the regulated growth; however, historical performance may vary.';

  const toolTip1 =
    singleQuotes?.planId === 1003
      ? 'This is as per the regulated growth; however, historical performance may vary.'
      : "Investment strategy is the strategic allocation of the investment amount among funds based on user's risk appetite.";

  const toolTipText = [
    'The investment amount relies on the Basic Sum Insured.',
  ];

  return (
    <View style={style.investmentCardContainer}>
      <View style={style.insuranceCard1}>
        <View style={style.insuranceCardSection}>
          <View style={style.providerLogoContainer}>
            <CustomImage
              style={style.providerImg}
              source={{
                uri: `${singleQuotes?.providerLogo}`,
              }}
            />
          </View>
          <View style={style.planNameSection}>
            <Text
              style={style.planNameText}
              numberOfLines={2}
              ellipsizeMode="tail">
              {singleQuotes?.planName}
            </Text>
          </View>
        </View>
        <View style={style.valueRowSection}>
          <View style={{flexDirection: 'row'}}>
            <Text style={style.valueText}>
              {singleQuotes?.maturityValue?.label}{' '}
              <Text style={style.valueText1}>
                {singleQuotes?.maturityValue?.rate}
              </Text>
            </Text>
            <CustomTooltip text={toolTip}>
              <CustomImage
                style={[style.informationIcon, {marginLeft: '12%'}]}
                resizeMode="contain"
                source={require('../../../../assets/v2/information.png')}
              />
            </CustomTooltip>
          </View>
          <View style={{alignItems: 'flex-end'}}>
            <View style={style.yearSection}>
              <Text style={style.approxText1}>
                {singleQuotes?.maturityValue?.year}
              </Text>
            </View>
            <View style={style.equiSection}>
              {singleQuotes?.planId !== 1144 && (
                <Text style={style.aedText}>≈</Text>
              )}
              <Text style={style.aedText}>
                {Strings.AED} {singleQuotes?.maturityValue?.value}
              </Text>
            </View>
          </View>
        </View>
        <View style={style.rowSection}>
          {isShowUsd && (
            <View>
              <LinearGradient
                colors={['#fff', '#D5FAF3']}
                start={{x: 2, y: 0}}
                end={{x: 0, y: 0}}
                locations={[0.5, 0.96]}
                style={style.gradientBackground}>
                <View>
                  <Text style={style.approxText}>
                    {Strings.APPROX_USD}{' '}
                    {FormatUtils.roundOffPremium(
                      singleQuotes?.maturityValue?.id * usdRate,
                    )}
                  </Text>
                </View>
              </LinearGradient>
            </View>
          )}
        </View>
        <View style={style.illustractionRow}>
          <View>
            <View style={{flexDirection: 'row'}}>
              <Text style={style.aedText}>
                {singleQuotes?.basicPremium?.unit}{' '}
                {singleQuotes?.basicPremium?.value}{' '}
                {singleQuotes?.paymentFrequency?.unit}
              </Text>
              {singleQuotes?.planId == 1597 && (
                <CustomTooltip text={toolTipText}>
                  <CustomImage
                    style={[style.informationIcon, {marginLeft: '12%'}]}
                    resizeMode="contain"
                    source={require('../../../../assets/v2/information.png')}
                  />
                </CustomTooltip>
              )}
            </View>
            {isShowUsd && (
              <View style={{marginTop: 4}}>
                <LinearGradient
                  colors={['#fff', '#D5FAF3']}
                  start={{x: 2, y: 0}}
                  end={{x: 0, y: 0}}
                  locations={[0.5, 0.96]}
                  style={style.gradientBackground}>
                  <View>
                    <Text style={style.approxText}>
                      {Strings.APPROX_USD}{' '}
                      {FormatUtils.roundOffPremium(
                        singleQuotes?.payableAmount?.id * usdRate,
                      )}
                    </Text>
                  </View>
                </LinearGradient>
              </View>
            )}
          </View>
          <TouchableOpacity
            onPress={() => {
              handleKnowMoreVisible();
            }}
            style={style.buttonContainer}>
            <Text style={style.buttonText}>
              {singleQuotes?.planId == 1144
                ? Strings.GET_ILLUSTRATION
                : Strings.KNOW_MORE}
            </Text>
          </TouchableOpacity>
          {isFrequencyModalVisible &&
            (singleQuotes?.availablePaymentFrequencies?.length ?? 0) > 0 && (
              <InvestmentFrequencyModal
                visible={isFrequencyModalVisible}
                onClose={() => handlefrequencyModalVisible()}
                singleQuotes={singleQuotes}
                userSelectionHandler={userSelectionHandler}
                handlefrequencyModalVisible={handlefrequencyModalVisible}
                onFrequencySelect={handleFrequencySelect}
                availableFrequencies={
                  singleQuotes?.availablePaymentFrequencies || []
                }
              />
            )}
        </View>
        {isKnowMore && (
          <Modal
            animationType="fade"
            transparent={true}
            visible={isKnowMore}
            onClosePress={() => {
              handleKnowMoreVisible();
            }}>
            <ImageBackground
              imageStyle={{opacity: 0.9}}
              blurRadius={1}
              source={require('../../../../assets/v2/blur.png')}
              style={{height: '100%', width: '100%'}}>
              <SafeAreaView style={style.certificateModalSection}>
                <TouchableOpacity
                  activeOpacity={1}
                  onPress={() => {
                    handleKnowMoreVisible();
                  }}>
                  <CustomImage
                    style={style.halfmodalCloseIcon}
                    resizeMode="contain"
                    source={require('../../../../assets/v2/close-black.png')}
                  />
                </TouchableOpacity>
                <KnowMorePopup
                  singleQuotes={singleQuotes}
                  userSelectionHandler={userSelectionHandler}
                  handleKnowMoreVisible={handleKnowMoreVisible}
                />
              </SafeAreaView>
            </ImageBackground>
          </Modal>
        )}
        <View style={style.greyline}></View>
        <View style={style.center}>
          {[1144, 1003].includes(singleQuotes?.planId) ? (
            <Text style={style.valueText1}>
              {Strings.YOUR_CURRENT_STRATEGY}
            </Text>
          ) : null}
          {![1144, 1003].includes(singleQuotes?.planId) ? (
            <Text style={style.valueText2}>{Strings.KEY_FEATURES}</Text>
          ) : null}
          {[1144, 1003].includes(singleQuotes?.planId) && (
            <CustomTooltip text={toolTip1}>
              <CustomImage
                style={[style.informationIcon, {tintColor: Colors.BLUE_D1}]}
                resizeMode="contain"
                source={require('../../../../assets/v2/information.png')}
              />
            </CustomTooltip>
          )}
        </View>
      </View>
      <Filter
        singleQuotes={singleQuotes}
        planDetailsHandler={planDetailsHandler}
      />
      {singleQuotes?.planId == 1144 && (
        <View style={style.bottomContainer}>
          <TouchableOpacity
            onPress={() =>
              planDetailsHandler(singleQuotes, {
                id: 1,
                name: 'Strategy',
                priority: 40,
                content: null,
              })
            }
            style={style.center}>
            <Text style={style.bottomText}>{Strings.CHANGE_YOUR_STRATEGY}</Text>
            <CustomImage
              source={require('../../../../assets/v2/chevron-right.png')}
              style={{height: 6, width: 6, marginLeft: 4}}
            />
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() =>
              planDetailsHandler(singleQuotes, {
                id: 2,
                name: 'Plan Details',
                priority: 10,
                content: null,
              })
            }
            style={style.center}>
            <Text style={style.bottomText}>{Strings.PLAN_DETAILS}</Text>
            <CustomImage
              source={require('../../../../assets/v2/chevron-right.png')}
              style={{height: 6, width: 6, marginLeft: 4}}
            />
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() =>
              planDetailsHandler(singleQuotes, {
                id: 3,
                name: 'Fund Details',
                priority: 30,
                content: null,
              })
            }
            style={style.center}>
            <Text style={style.bottomText}>{Strings.FUND_DETAILS}</Text>
            <CustomImage
              source={require('../../../../assets/v2/chevron-right.png')}
              style={{height: 6, width: 6, marginLeft: 4}}
            />
          </TouchableOpacity>
        </View>
      )}
      {singleQuotes?.planId == 1003 && (
        <View style={style.bottomContainer}>
          <TouchableOpacity
            onPress={() =>
              planDetailsHandler(singleQuotes, {
                id: 2,
                name: 'Plan Details',
                priority: 10,
                content: null,
              })
            }
            style={style.center}>
            <Text style={style.bottomText}>{Strings.PLAN_DETAILS}</Text>
            <CustomImage
              source={require('../../../../assets/v2/chevron-right.png')}
              style={{height: 6, width: 6, marginLeft: 4}}
            />
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() =>
              planDetailsHandler(singleQuotes, {
                id: 3,
                name: 'Fund Details',
                priority: 30,
                content: null,
              })
            }
            style={style.center}>
            <Text style={style.bottomText}>{Strings.FUND_DETAILS}</Text>
            <CustomImage
              source={require('../../../../assets/v2/chevron-right.png')}
              style={{height: 6, width: 6, marginLeft: 4}}
            />
          </TouchableOpacity>
        </View>
      )}

      {![1144, 1003].includes(singleQuotes?.planId) && (
        <View style={style.bottomContainer1}>
          <TouchableOpacity
            onPress={() => planDetailsHandler(singleQuotes)}
            style={style.center}>
            <Text style={style.bottomText}>{Strings.PLAN_DETAILS}</Text>
            <CustomImage
              source={require('../../../../assets/v2/chevron-right.png')}
              style={{height: 6, width: 6, marginLeft: 4}}
            />
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
};

export default InvestmentQuotesCard;
