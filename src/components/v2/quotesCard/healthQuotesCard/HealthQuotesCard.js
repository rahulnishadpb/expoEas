import React, {useState, useEffect, useMemo} from 'react';
import {View, Text, TouchableOpacity, Image, Modal} from 'react-native';
import {SvgUri} from 'react-native-svg';
import {margin} from '../../../../utilities/Style';
import CustomTooltip from '../../../../common/tooltip/CustomTooltip';
import Copay from '../../quotesV2/copay/Copay';
import SubTpa from '../../quotesV2/subTpa/SubTpa';
import {useIsFocused} from '@react-navigation/native';
import Strings from '../../../../utilities/Strings';
import Icons from '../../../../utilities/IconsV2';
import QuotesTimer from '../../quotesTimer/QuotesTimer';
import {useSelector} from 'react-redux';
import createStyles from './style';
import getColors from '../../../../utilities/Color';

const HealthQuotesCard = ({
  singleQuotes,
  xAxis,
  isShowPlanDetails,
  setIsShowPlanDetails,
  isShowCompareDetails = false,
  onLayoutHandler = () => {},
  PolicyTermModalHandler = () => {},
  isSelected,
  setIsSelected,
  selectedPlan,
  selectedPlanArray,
  compareQuotesArray,
  comparsionDetailsPopupHandler,
  allHealthFeature,
  allHealthPlanOffers,
  allHealthCopayment,
  enquiries,
  planDetailsHandler,
  refUrl,
  userSelectionHandler,
  subTpaSelectionHandler = () => {},
  subTpaDropdownByPlanId,
  allHealthCoverageType,
  membersData = [],
  healthPlanquotesOffers,
  ...props
}) => {
  const style = useMemo(() => createStyles(), []);
  const [featureName, setFeatureName] = useState([]);
  const [offersArray, setOffersArray] = useState([]);
  const [isChangeOptions, setIsChangeOptions] = useState(false);
  const [isWeLovePopUpVisible, setIsWeLovePopUpVisible] = useState(false);
  const [selectedCopayId, setSelectedCopayId] = useState(null);
  const [selectedCopay, setSelectedCopay] = useState(null);
  const [isSubTpaDropdownVisible, setIsSubTpaDropdownVisible] = useState(false);
  const [selectedSubTpa, setSelectedSubTpa] = useState(null);
  const [copayArray, setCopayArray] = useState(false);
  const Colors = getColors();
  const isFocused = useIsFocused();
  useEffect(() => {
    if (isFocused) {
      let offersArray = allHealthPlanOffers.reduce((accu, curr, i) => {
        if (accu[curr.planId]) {
          accu[curr.planId].push(curr);
        } else {
          accu[curr.planId] = [curr];
        }
        return accu;
      }, {});
      setOffersArray(offersArray);
      let featureName =
        allHealthFeature &&
        allHealthFeature.find(singleHealthFeature => {
          return singleHealthFeature.planId === singleQuotes.planId;
        })?.title;
      setFeatureName(featureName);
    }
  }, [isFocused]);

  useEffect(() => {
    if (isFocused) {
      let newCopayArray =
        singleQuotes?.copayGroups?.map(copayGroup => {
          let newAllHealthCopayment = allHealthCopayment?.find(
            singleHealthCopay => {
              return (
                singleHealthCopay?.copaymentGroupId ==
                copayGroup?.copaymentGroupId
              );
            },
          );

          if (newAllHealthCopayment) {
            return {
              ...newAllHealthCopayment,
              ...copayGroup,
              paymentFrequency: singleQuotes.paymentFrequency.unit,
              is_selected: selectedCopayId
                ? selectedCopayId == copayGroup.copaymentGroupId
                : singleQuotes.copaymentGroupId == copayGroup.copaymentGroupId,
              unit: 'AED',
            };
          } else {
            return copayGroup;
          }
        }) || [];
      setCopayArray(newCopayArray);
    }
  }, [isFocused, selectedCopayId, allHealthCopayment]);
  useEffect(() => {
    if (selectedCopayId) {
      const newSelectedCopay = singleQuotes?.copayGroups?.find(copayGroup => {
        return copayGroup?.copaymentGroupId == selectedCopayId;
      });
      setSelectedCopay(newSelectedCopay);
    }
  }, [selectedCopayId]);
  const transformCopayGrouplikeCopayment = copaymentGroupId => {
    let copaymentGroup = allHealthCopayment.find(
      item => item.copaymentGroupId == copaymentGroupId,
    );
    let isKeyValueInUsed = {
      key: 'copaymentName',
      value: 'copaymentValueName',
      id: 'copaymentId',
    };

    let array = !copaymentGroup
      ? []
      : Object.entries(copaymentGroup)
          .filter(([key, value], i) => {
            if (
              copaymentGroup[`${isKeyValueInUsed.id}${i}`] &&
              copaymentGroup[`${isKeyValueInUsed.value}${i}`] &&
              copaymentGroup[`${isKeyValueInUsed.value}${i}`]
            )
              return true;
          })
          .map(([key, value], index) => {
            let i = index + 1;
            if (
              copaymentGroup[`${isKeyValueInUsed.id}${i}`] &&
              copaymentGroup[`${isKeyValueInUsed.value}${i}`] &&
              copaymentGroup[`${isKeyValueInUsed.value}${i}`]
            ) {
              return {
                id: copaymentGroup[`${isKeyValueInUsed.id}${i}`],
                name: copaymentGroup[`${isKeyValueInUsed.value}${i}`],
                lable: copaymentGroup[`${isKeyValueInUsed.key}${i}`],
              };
            }
          })
          .filter(item => !!item);

    return array;
  };

  const coPaymentModalHandler = () => {
    setIsChangeOptions(!isChangeOptions);
  };
  const subTpaModalHandler = () => {
    setIsSubTpaDropdownVisible(!isSubTpaDropdownVisible);
  };
  const whatWeLoveModalHandler = () => {
    setIsWeLovePopUpVisible(!isWeLovePopUpVisible);
  };
  if (isChangeOptions) {
    return (
      <Modal animationType="slide" transparent={true} visible={isChangeOptions}>
        <Copay
          enquiries={enquiries}
          singleQuotes={singleQuotes}
          refUrl={refUrl}
          copayArray={copayArray}
          setSelectedCopayId={setSelectedCopayId}
          coPaymentModalHandler={coPaymentModalHandler}
        />
      </Modal>
    );
  }
  if (isSubTpaDropdownVisible) {
    return (
      <Modal
        animationType="slide"
        transparent={true}
        visible={isSubTpaDropdownVisible}>
        <SubTpa
          enquiries={enquiries}
          singleQuotes={singleQuotes}
          refUrl={refUrl}
          subTpaDropdownArray={subTpaDropdownByPlanId[singleQuotes.planId]}
          subTpaSelectionHandler={value => {
            subTpaSelectionHandler(value);
            setSelectedSubTpa({id: value.subTpaId, name: value.name});
          }}
          subTpaModalHandler={subTpaModalHandler}
          selectedSubTpa={props.selectedsubTpa}
        />
      </Modal>
    );
  }
  // if (isWeLovePopUpVisible) {
  //   return (
  //     <Modal
  //       animationType="slide"
  //       transparent={true}
  //       visible={isWeLovePopUpVisible}>
  //       <WhatWeLoveModal
  //         offersArray={offersArray && offersArray[singleQuotes.planId]}
  //         whatWeLoveModalHandler={whatWeLoveModalHandler}
  //       />
  //     </Modal>
  //   );
  // }

  let tooltip = Strings.THE_LIST_OF;
  let copayTooltip = Strings.THIS_IS_WHAT;

  let memberPremiumTooltip = [];
  singleQuotes?.membersBreakup?.map(memberBreakup => {
    let newEnquiries = enquiries?.enquiries?.find(singleEnquiries => {
      return (
        memberBreakup.enquiryId == singleEnquiries.enquiryId &&
        singleEnquiries.enquiryType !== 'PARENT_ENQUIRY'
      );
    });
    if (newEnquiries) {
      memberPremiumTooltip.push(
        `${newEnquiries.relationship.displayName} :AED ${memberBreakup.basicPremium}`,
      );
    } else if (membersData && membersData.length) {
      let newMemberData = membersData?.find(singleMembersData => {
        return memberBreakup.memberId == singleMembersData.id;
      });
      if (newMemberData) {
        memberPremiumTooltip.push(
          `${newMemberData.relationshipName} :AED ${memberBreakup.basicPremium}`,
        );
      }
    }
  });
  let coverageTypeLable =
    allHealthCoverageType.find(
      item => item.id == singleQuotes.coverageTypeId,
    ) || '';
  return (
    <View 
    key= {enquiries}
    style={style.insurerCardContainerHealth}>
      {coverageTypeLable && (
        <View style={style.coverTypeLableContainer}>
          <View style={style.triangleContainer1}></View>
          <View>
            <Text style={style.coverageText}>{coverageTypeLable?.name} </Text>
          </View>
          <View>
            <CustomTooltip text={coverageTypeLable?.description}>
              <Image
                style={[style.informationIcon]}
                resizeMode="contain"
                source={Icons.IC_INFORMATION}
              />
            </CustomTooltip>
          </View>        
          </View>
      )}
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
          width: '100%',
          marginTop: '7%',
        }}>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            width: '90%',
          }}>
          <View style={[style.providerLogoContainer]}>
            <Image
              resizeMode="contain"
              style={style.providerImg}
              source={{
                uri: singleQuotes.providerLogo,
              }}
            />
            {!!singleQuotes?.referral?.isReferral && (
              <View style={style.referralContainer}>
                <Text style={[style.refText, {fontSize: 11}]}>
                  {Strings.REFERRAL_CASE}
                </Text>
                <View style={{marginLeft: '2.5%'}}>
                  <CustomTooltip text={singleQuotes.referalMessage}>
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
          <View style={[style.insurerTextContainer]}>
            <Text style={style.insurerNameText}>{singleQuotes.planName}</Text>
          </View>
        </View>
      </View>

      {singleQuotes.limits &&
        singleQuotes?.limits?.map((limit, i) => {
          return (
            <View
              key={limit.id + i + limit.name}
              style={style.valueamountContainerHealth}>
              <Text style={style.text1}>{limit.name}</Text>
              <Text style={style.text2}>{limit.value}</Text>
            </View>
          );
        })}
      <View style={style.networkListContainer}>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            width: '45%',
          }}>
          <Text
            onPress={() => {
              let isNetworkListPress = true;
              planDetailsHandler(singleQuotes, isNetworkListPress);
              setIsShowPlanDetails(!isShowPlanDetails);
            }}
            style={[
              style.networkListText,
              {
                marginRight: '3%',
              },
            ]}>
            {Strings.NETWORK_LIST}
          </Text>
          <View>
            <CustomTooltip text={tooltip}>
              <Image
                style={[style.informationIcon, {tintColor: Colors.BLUE_D1}]}
                resizeMode="contain"
                source={Icons.IC_INFORMATION}
              />
            </CustomTooltip>
          </View>
        </View>
        {subTpaDropdownByPlanId[singleQuotes.planId] &&
        subTpaDropdownByPlanId[singleQuotes.planId].length > 1 ? (
          <TouchableOpacity
            onPress={() => {
              setIsSubTpaDropdownVisible(true);
            }}
            style={style.subTpaBannerContainer}>
            <Text style={style.networkListText}>
              {selectedSubTpa?.name || singleQuotes.subTpaName}
            </Text>
            <Image
              style={[style.chevronImg, {tintColor: Colors.BLUE_D1}]}
              resizeMode="contain"
              source={{
                uri: Icons.IC_RIGHT_CHEVRON,
              }}
            />
          </TouchableOpacity>
        ) : (
          featureName && (
            <View style={style.subTpaBannerContainer1}>
              <Text style={style.featureText}>{featureName}</Text>
            </View>
          )
        )}
      </View>
      <View style={style.greyline1}></View>
      <View style={style.container2}>
        <View style={style.container1}>
          <Text style={style.text2}>{Strings.COPAY} </Text>
          {singleQuotes?.copayGroups && (
            <TouchableOpacity
              style={[
                style.container1,
                {
                  marginRight: '0.5%',
                },
              ]}
              onPress={() => {
                coPaymentModalHandler();
              }}>
              <Text style={style.networkListText}>
                {Strings.CHANGE_OPTIONS}
              </Text>
              <Image
                style={[style.chevronImg, {tintColor: Colors.BLUE_D1}]}
                resizeMode="contain"
                source={{
                  uri: Icons.IC_RIGHT_CHEVRON,
                }}
              />
            </TouchableOpacity>
          )}
          <View>
            <CustomTooltip text={copayTooltip}>
              <Image
                style={[style.informationIcon, {tintColor: Colors.BLUE_D1}]}
                resizeMode="contain"
                source={Icons.IC_INFORMATION}
              />
            </CustomTooltip>
          </View>
        </View>

        <TouchableOpacity
          style={style.container1}
          onPress={() => {
            planDetailsHandler(singleQuotes);
            setIsShowPlanDetails(!isShowPlanDetails);
          }}>
          <Text style={style.networkListText}>{Strings.PLAN_DETAILS}</Text>
          <Image
            style={[style.chevronImg, {tintColor: Colors.BLUE_D1}]}
            resizeMode="contain"
            source={{
              uri: Icons.IC_RIGHT_CHEVRON,
            }}
          />
        </TouchableOpacity>
      </View>
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          width: '95%',
          ...margin('2.5%', '2.5%'),
        }}>
        {singleQuotes.copaymentGroupId &&
          singleQuotes.copaymentGroupId &&
          transformCopayGrouplikeCopayment(singleQuotes.copaymentGroupId)
            .map((coPayment, i) => {
              let urlNameObject = {
                6: {
                  url: Icons.IC_DIAGNOSIS,
                  label: Strings.DIAGNOSIS,
                },
                2: {
                  url: Icons.IC_PHYSICIAN_CONSULTATION,
                  label: Strings.PHYSICIAN_CONSULTATION,
                },
                3: {
                  url: Icons.IC_PHARMACY,
                  label: Strings.PHARMACY,
                },
                8: {
                  url: Icons.IC_PHYSIOTHERAPY,
                  label: Strings.PHYSIOTHERAPY,
                },
              };
              return {
                ...coPayment,
                url: urlNameObject?.[coPayment.id]?.url,
                tooltipText: urlNameObject?.[coPayment.id]?.label,
              };
            })
            .map((coPayment, i, array) => {
              return (
                <CustomTooltip
                  key={coPayment.lable}
                  text={coPayment.tooltipText}>
                  <View
                    style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                    }}>
                    <SvgUri height={25} width={25} uri={coPayment.url} />
                    <Text style={style.copayText}>{coPayment.name}</Text>
                  </View>
                </CustomTooltip>
              );
            })}
      </View>
      {offersArray &&
        offersArray[singleQuotes.planId]?.map((offer, i) => {
          return (
            <View
              key={singleQuotes.id + i}
              style={[
                style.copayCardContainer,
                offer.id != 1 && {backgroundColor: '#e8f8f2'},
              ]}>
              <SvgUri
                uri={offer.id == 1 ? Icons.IC_HAND : Icons.IC_HEART}
                height={25}
                width={18}
              />
              <View
                style={{
                  width: '80%',
                  marginLeft: '2.5%',
                  flexDirection: 'row',
                }}>
                <Text numberOfLines={2} style={style.offerText}>
                  <Text style={{fontWeight: 'bold', color: 'black'}}>
                    {offer.name}{' '}
                  </Text>
                  {offer.description}
                </Text>
                {offer.description.length > 65 && (
                  <View style={{position: 'relative', top: 18}}>
                    <CustomTooltip text={offer.description}>
                      <Text style={style.moreText}>{Strings.MORE}</Text>
                    </CustomTooltip>
                  </View>

                  // <TouchableOpacity
                  //   onPress={() => {
                  //     whatWeLoveModalHandler();
                  //   }}
                  //   style={{marginTop: '7%'}}>
                  //   <Text style={style.moreText}>{Strings.MORE}</Text>
                  // </TouchableOpacity>
                )}
              </View>
            </View>
          );
        })}

      <View style={style.container3}>
        <TouchableOpacity
          onPress={() => {
            selectedPlanArray(singleQuotes);
          }}
          style={style.checkboxContainer}>
          <View
            style={[
              style.checkmarkContainer,
              isSelected && style.selectedCheckmark,
            ]}>
            {isSelected && <Text style={style.checkmark}>✓</Text>}
          </View>
          <Text style={style.checkmarkText}>{Strings.ADD_TO_COMPARE}</Text>
        </TouchableOpacity>
        <View style={style.premiumSection}>
          {memberPremiumTooltip && memberPremiumTooltip.length > 0 && (
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-evenly',
                alignItems: 'center',
                width: '100%',
                marginBottom: '2.5%',
              }}>
              <Text style={style.memberText}> {Strings.MEMBER_PREMIUM}</Text>
              <CustomTooltip text={memberPremiumTooltip}>
                <Image
                  style={[style.informationIcon, {tintColor: Colors.BLUE_D1}]}
                  resizeMode="contain"
                  source={Icons.IC_INFORMATION}
                />
              </CustomTooltip>
            </View>
          )}
          <TouchableOpacity
            onPress={() => {
              userSelectionHandler(
                {
                  ...singleQuotes.selection,
                  planVariantId:
                    selectedCopayId || singleQuotes.selection.planVariantId,
                },
                singleQuotes,
              );
            }}
            style={style.premiumButton}>
            <Text style={style.premiumValueText}>
              {' '}
              {singleQuotes?.basicPremium?.unit}{' '}
              {Math.round(
                selectedCopay?.premium || singleQuotes?.discountedPremium?.id,
              ).toLocaleString()}{' '}
              {singleQuotes?.paymentFrequency?.unit}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
      {healthPlanquotesOffers && (
        <QuotesTimer
          timerInfo={healthPlanquotesOffers}
          onTimerEnds={() => {
            props?.refreshHandler?.({
              isOnlyEnquiriesNeedtoRefresh: false,
              isOnlyQuotesNeedtoRefresh: true,
              isHardRefreshTriggered: true,
            });
          }}
        />
      )}
    </View>
  );
};

export default HealthQuotesCard;
