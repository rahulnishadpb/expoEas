import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Image,
  Dimensions,
  Linking,
  Modal,
  ImageBackground,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import React, {useEffect, useState, useRef, useMemo} from 'react';
import IntialHeader from '../../header/IntialHeader';
import {SvgUri} from 'react-native-svg';
import {
  getTabsDetails,
  getViewQuotePdfLink,
  maturityCalculator,
  updateStrategy,
} from './api/palnDetailsApiCall';
import RenderHTML from 'react-native-render-html';
import HealthPlanDetailsContent from './HealthPlanDetailsContent';
import Loader from '../../../../common/v2/loader/Loader';
import CarGarageDetailsContent from './CarGarageDetailsContent';
import CustomTooltip from '../../../../common/tooltip/CustomTooltip';
import PBSliderInvestmentV2 from '../../../../common/slider/PBSliderInvestmentV2';
import Strings from '../../../../utilities/Strings';
import FundDetailCard from './FundDetailCard';
import LinearGradient from 'react-native-linear-gradient';
import FundDetailPagev2 from './FundDetailPagev2';
import {useSelector} from 'react-redux';
import createStyles from './style';
import getColors from '../../../../utilities/Color';
import Icons from '../../../../utilities/IconsV2';
import FormatUtils from '../../../../utilities/FormatUtils';
import ValidationUtils from '../../../../utilities/ValidationUtils';

const {width} = Dimensions.get('screen');
const toolTip = [
  '  FMC* are the weighted average basis on the funds allocation in the  strategy',
  ' AMC* vary from min to max value, basis on the  investment',
  ' FMC - Fund management charges, AMC - Asset management charges',
];

const toolTipStrategy = [
  'Growth rate is as per the historical performance of the funds  and government regulations.Future maturity value may vary accordingly.',
  'Maturity value is inclusive of both FMC and AMC',
  'FMC - Fund management charges, AMC - Assest management charges',
];

const PlanDetails = ({
  enquiryId = null,
  countryProductId = 1,
  selectedPlanDetailsQuotes = null,
  refUrl = null,
  setIsShowPlanDetails,
  enquiries,
  isNetworkListVisible,
  refreshHandler,
  ...props
}) => {
  const Colors = getColors();
  const style = useMemo(() => createStyles(), []);
  const [selectedTabs, setSelectedTabs] = useState({});
  const [resetTabsData, setResetTabsData] = useState({});
  const [totalAvailableTabs, setTotalAvailableTabs] = useState(null);
  const [selectedContentTab, setSelectedContentTab] = useState({});
  const [isResetPopVisible, setIsResetPopVisible] = useState(false);
  const [selectedYears, setSelectedYears] = useState({
    name: '5 Yr',
    value: '5 Year',
  });
  const [returnYears, setReturnYears] = useState([
    {
      name: '1 Yr',
      value: '1 Year',
    },
    {
      name: '3 Yr',
      value: '3 Year',
    },
    {
      name: '5 Yr',
      value: '5 Year',
    },
  ]);
  const [isReturnDropdownVisible, setIsReturnDropdownVisible] = useState(false);
  const [uniqueKey, setUniqueKey] = useState(0);
  const [newStrategyData, setNewStrategyData] = useState({});
  const [totalAllocation, setTotalAllocation] = useState(false);
  const [isAllocationError, setisAllocationError] = useState(false);
  const [allocationErrorMsg, setallocationErrorMsg] = useState('');
  const [isLoader, setIsLoader] = useState(false);
  const scrollViewRef = useRef(null);
  const [contentOffsets, setContentOffsets] = useState([]);
  const [maturityCalculatorData, setMaturityCalculatorData] = useState(null);
  const {
    tabs = null,
    planId = null,
    tabsUrl = null,
    garageListUrl = null,
    selection: {sessionId, planSubVariantId, planVariantId},
  } = selectedPlanDetailsQuotes;
  const usdRate =
    selectedPlanDetailsQuotes?.providerId === 89 ? 0.27173913 : 0.27137;

  useEffect(() => {
    let newTabs = tabs;
    let newTabsUrl = tabsUrl;
    if (countryProductId == 4) {
      if (tabs && Array.isArray(tabs)) {
        newTabs = tabs;
      } else {
        newTabsUrl = tabs;
      }
    }

    if (newTabs) {
      let newTotalAvailableTabs = [...newTabs];
      if (countryProductId == 1) {
        if (selectedPlanDetailsQuotes.garageListUrl) {
          !newTotalAvailableTabs.find(item => item.id == 99) &&
            newTotalAvailableTabs.splice(2, 0, {
              id: 99,
              name: 'Garage List',
              content: null,
            });
        }
      }
      setTotalAvailableTabs(newTotalAvailableTabs);
    }
    if (newTabsUrl) {
      getTabsDetailsHandler(newTabsUrl, refUrl);
    }
  }, [tabs, countryProductId]);
  useEffect(() => {
    if (isNetworkListVisible) {
      if (countryProductId == 3) {
        let newSelectedTab = {
          id: 99,
          name: 'Network List',
          content: null,
        };
        setSelectedTabs(newSelectedTab);
        setResetTabsData(newSelectedTab);
      } else if (countryProductId == 1) {
        let newSelectedTab = {
          id: 99,
          name: 'Garage List',
          content: null,
        };
        setSelectedTabs(newSelectedTab);
        setResetTabsData(newSelectedTab);
      } else if (countryProductId == 4 && totalAvailableTabs) {
        //  isNetworkListVisible Object in investment case
        let newSelectedTab = {
          ...isNetworkListVisible,
        };
        setSelectedTabs(
          totalAvailableTabs?.find(tab => tab.id == newSelectedTab.id),
        );
        setResetTabsData(
          totalAvailableTabs?.find(tab => tab.id == newSelectedTab.id),
        );
      }
    } else {
      totalAvailableTabs && setSelectedTabs(totalAvailableTabs?.[0]);
      totalAvailableTabs && setResetTabsData(totalAvailableTabs?.[0]);
    }
  }, [totalAvailableTabs, isNetworkListVisible]);
  useEffect(() => {
    selectedTabs &&
      Object.keys(selectedTabs).length > 0 &&
      setSelectedContentTab(selectedTabs?.content?.[0]);
  }, [selectedTabs]);
  const onSelectTabHandler = tab => {
    console.log(tab);
    setSelectedTabs(tab);
  };
  useEffect(() => {
    selectedTabs &&
      Object.keys(selectedTabs).length > 0 &&
      setSelectedContentTab(selectedTabs?.content?.[0]);

    selectedTabs?.content && intialStratgyDataHandler(selectedTabs);
  }, [selectedTabs]);

  const onSelectContentTabHandler = contentTab => {
    setSelectedContentTab(contentTab);
    scrollToHandlePress(contentTab.name);
  };

  const viewResetHandler = () => {
    setIsResetPopVisible(!isResetPopVisible);
  };
  const confirmStrategyPopupHandler = () => {
    setMaturityCalculatorData(null);
  };
  const onPolicyWordingHandler = url => {
    setIsLoader(true);
    Linking.openURL(url)
      .then(res => {
        setIsLoader(false);
      })
      .catch(err => {
        setIsLoader(false);
        console.log(err);
      });
  };
  const onFundDetailsHandler = url => {
    setIsLoader(true);
    Linking.openURL(url)
      .then(res => {
        setIsLoader(false);
      })
      .catch(err => {
        setIsLoader(false);
        console.log(err);
      });
  };
  const onFundDetailsv2Handler = url => {
    setIsLoader(true);
    Linking.openURL(url)
      .then(res => {
        setIsLoader(false);
      })
      .catch(err => {
        setIsLoader(false);
        console.log(err);
      });
  };
  const onKeyFactDocHandler = url => {
    setIsLoader(true);
    Linking.openURL(url)
      .then(res => {
        setIsLoader(false);
      })
      .catch(err => {
        setIsLoader(false);
        console.log(err);
      });
  };
  const onViewQuotationHandler = () => {
    setIsLoader(true);
    let params = {
      enquiryId: `${enquiryId}`,
      planId: `${planId}`,
      sessionId: `${sessionId}`,
      planSubVariantId: `${planSubVariantId}`,
      planVariantId: `${planVariantId}`,
    };
    getViewQuotePdfLink(params, refUrl)
      .then(res => {
        if (res.success) {
          if (res.quotationPdf.signedUrl !== '') {
            setIsLoader(false);
            Linking.openURL(res.quotationPdf.signedUrl);
          }
        }
      })
      .catch(err => {
        setIsLoader(false);
        return console.log(err, 'Error Massege');
      });
  };
  const getTabsDetailsHandler = (url, refUrl) => {
    setIsLoader(true);
    let key = 'data';
    getTabsDetails(url, refUrl)
      .then(res => {
        console.log(res);
        let newData = key in res ? res?.data : res;
        let newTotalAvailableTabs = [...newData];
        if (countryProductId == 3) {
          !newTotalAvailableTabs.find(item => item.id == 99) &&
            newTotalAvailableTabs.splice(2, 0, {
              id: 99,
              name: 'Network List',
              content: null,
            });
        } else if (countryProductId == 1) {
          if (selectedPlanDetailsQuotes.garageListUrl) {
            !newTotalAvailableTabs.find(item => item.id == 99) &&
              newTotalAvailableTabs.splice(2, 0, {
                id: 99,
                name: 'Garage List',
                content: null,
              });
          }
        }
        setIsLoader(false);
        setTotalAvailableTabs(newTotalAvailableTabs);
      })
      .catch(err => {
        setIsLoader(false);
        console.log(err, 'error at getTabsDetailsHandler in Plandtails.js');
      });
  };
  const calculateWidth = text => {
    // You might use a more accurate width calculation method
    // Here's a simple example based on text length
    if (text) {
      return text?.length * 8; // Adjust this multiplier as needed
    } else {
      return 100;
    }
  };

  let tncDocUrl = selectedPlanDetailsQuotes?.policyWordingUrl;
  let keyFactsDocUrl = selectedPlanDetailsQuotes?.keyFactsDocumentUrl;

  const scrollToHandlePress = scrollToText => {
    // Find the index of the item with the desired text
    const indexToScroll = selectedTabs?.content.findIndex(
      contentTab => contentTab.name === scrollToText,
    );

    if (indexToScroll !== -1) {
      // Scroll to the specified index
      scrollViewRef.current.scrollTo({
        y: contentOffsets[scrollToText],
        animated: true,
      });
    }
  };
  let showPriceOnRequest =
    selectedPlanDetailsQuotes?.referral?.isReferral == 1 ||
    selectedPlanDetailsQuotes?.showPriceOnRequest == 1;

  const addOnTextChangeHandler = text => {
    let isValidCheck = text.includes('AED');
    if (isValidCheck && showPriceOnRequest) {
      return `On Request`;
    } else {
      return text;
    }
  };
  const onReseteHandler = () => {
    setSelectedTabs(resetTabsData);
    setIsResetPopVisible(!isResetPopVisible);
    console.log(resetTabsData, 'resetTabsData');
    intialStratgyDataHandler(resetTabsData);
    setUniqueKey(uniqueKey + 1);
  };
  const onValueChangeStratgyHandler = (id, value) => {
    let newTempStrategyData = {...newStrategyData};
    newTempStrategyData[`${id}FundHayahDD`] = {dataType: 8, value: value / 100};
    let totalPercentage = 0;
    Object.values(newTempStrategyData).map(signalStrategy => {
      totalPercentage += signalStrategy.value * 100;
    });
    checkTotalAllocationHandler(totalPercentage);

    setNewStrategyData(newTempStrategyData);
  };
  const intialStratgyDataHandler = selectedTabs => {
    let newTempStrategyData = {};
    let totalPercentage = 0;
    selectedTabs?.content &&
      selectedTabs?.content?.map((contentTab, i) => {
        contentTab?.subGroups?.map(subGroup => {
          totalPercentage += subGroup.allocationStrategy;
          newTempStrategyData[`${subGroup.id}FundHayahDD`] = {
            dataType: 8,
            value: subGroup.allocationStrategy / 100,
          };
        });
      });
    checkTotalAllocationHandler(totalPercentage);
    setNewStrategyData(newTempStrategyData);
  };
  const checkTotalAllocationHandler = totalPercentage => {
    setTotalAllocation(totalPercentage);
    setisAllocationError(false);
    if (totalPercentage !== 100) {
      setisAllocationError(true);
      setallocationErrorMsg(
        `You have assigned ${totalPercentage} % of the available 100%. Please ${
          totalPercentage > 100
            ? `reduce the extra ${totalPercentage - 100}% to continue.`
            : `assign the remaining ${100 - totalPercentage}%`
        }.`,
      );
    }
  };
  const onSubmitHandler = async () => {
    try {
      const newEnquiries = enquiries.enquiries.find(enquiry => {
        return enquiry.enquiryType == 'PARENT_ENQUIRY';
      });

      const {
        withdrawalTerm,
        investmentFrequency,
        investmentAmount,
        investmentTerm,
      } = newEnquiries;
      let newFundsList = selectedContentTab?.subGroups?.map(subGroup => {
        return {
          id: +subGroup.id,
          allocationCharges: subGroup.allocationCharges,
          companyMaxGrowthRate: subGroup.companyMaxGrowthRate,
          fifthYearGrowth: subGroup.fifthYearGrowth,
          firstYearGrowth: subGroup.firstYearGrowth,
          thirdYearGrowth: subGroup.thirdYearGrowth,
          adminFeePercentage: subGroup.adminFeePercentage,
        };
      });
      const data = await updateStrategy(enquiryId, newStrategyData, refUrl);
      let maturityCalcuPayload = {
        fundsList: [...newFundsList],
        investmentTerm: investmentTerm.id,
        withdrawalTerm: withdrawalTerm.id,
        investmentFrequency: investmentFrequency.id,
        yearlyInvestmentAmount: investmentAmount,
        ...newStrategyData,
      };
      const newData = await maturityCalculator(maturityCalcuPayload, refUrl);
      setMaturityCalculatorData(newData);
      console.log(newStrategyData, maturityCalcuPayload, data, newData);
    } catch (error) {
      console.log(error);
    }
  };
  const RenderDropdown = ({...props}) => {
    return (
      <Modal
        animationType="slide"
        transparent={false}
        visible={isReturnDropdownVisible}>
        <SafeAreaView style={{flex: 1, backgroundColor: Colors.WHITE}}>
          <TouchableOpacity
            activeOpacity={1}
            style={style.backdrop}
            onPress={() => {
              setIsReturnDropdownVisible(false);
            }}></TouchableOpacity>
          <View style={style.dropdownContainer}>
            <TouchableOpacity
              onPress={() => {
                setIsReturnDropdownVisible(false);
              }}>
              <Text style={style.crossSection}>✗</Text>
            </TouchableOpacity>

            <View>
              {returnYears?.map(singleCover => {
                return (
                  <TouchableOpacity
                    key={singleCover.name}
                    onPress={() => {
                      setSelectedYears(singleCover);
                      setIsReturnDropdownVisible(false);
                    }}
                    style={style.coverContainer}>
                    <Text style={style.coverText}>{singleCover.value}</Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>
        </SafeAreaView>
      </Modal>
    );
  };

  const RenderResetModal = () => {
    return (
      <SafeAreaView style={{backgroundColor: Colors.WHITE, flex: 1}}>
        <Modal
          animationType="fade"
          transparent={true}
          visible={isResetPopVisible}>
          <ImageBackground
            imageStyle={{opacity: 0.9}}
            blurRadius={1}
            source={require('../../../../assets/v2/blur.png')}
            style={{height: '100%', width: '100%'}}>
            <SafeAreaView style={style.halfmodalMainSection}>
              <View style={style.confirm}>
                <Text style={style.text}>Please Confirm</Text>
              </View>
              <Text style={style.questionText}>
                Are you sure you want to reset your strategy to the original?
              </Text>
              <View style={style.bottomButtonContainer}>
                <TouchableOpacity
                  onPress={() => {
                    viewResetHandler();
                  }}
                  style={style.noButton}>
                  <Text style={style.noText}>No</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={style.yesButton}
                  onPress={() => {
                    onReseteHandler();
                  }}>
                  <Text style={style.yesText}>Yes</Text>
                </TouchableOpacity>
              </View>
            </SafeAreaView>
          </ImageBackground>
        </Modal>
      </SafeAreaView>
    );
  };
  const RenderStrategyConfirmModal = () => {
    return (
      <SafeAreaView style={{backgroundColor: 'white', flex: 1}}>
        <Modal
          animationType="fade"
          transparent={true}
          visible={!!maturityCalculatorData}>
          <ImageBackground
            imageStyle={{opacity: 0.9}}
            blurRadius={1}
            source={require('../../../../assets/v2/blur.png')}
            style={{height: '100%', width: '100%'}}>
            <SafeAreaView style={style.halfmodalMainSection}>
              <View style={style.confirm}>
                <Text style={style.text}>Please Confirm</Text>
              </View>
              <View style={style.firstSection}>
                <Text style={style.maturityText}>Maturity Value</Text>
                <Text style={style.rateText}>
                  {' '}
                  {maturityCalculatorData.maturityValue.rate}{' '}
                </Text>
                <CustomTooltip text={toolTipStrategy}>
                  <Image
                    style={style.informationIcon}
                    resizeMode="contain"
                    source={require('../../../../assets/v2/information.png')}
                  />
                </CustomTooltip>
              </View>
              <Text style={style.blueText}>
                {selectedPlanDetailsQuotes?.maturityValue?.unit}{' '}
                {selectedPlanDetailsQuotes?.maturityValue?.value}
              </Text>

              <Text style={style.approxText1}>
                Approx. USD{' '}
                {FormatUtils.roundOffPremium(
                  selectedPlanDetailsQuotes?.maturityValue?.id * usdRate,
                )}
              </Text>
              <View
                style={[
                  style.bottomButtonContainer,
                  {flexDirection: 'column'},
                ]}>
                <TouchableOpacity
                  style={[
                    style.yesButton,
                    {width: '80%', marginBottom: '2.5%'},
                  ]}
                  onPress={() => {
                    setIsShowPlanDetails(false);
                    let isOnlyQuotesNeedtoRefresh = true;
                    refreshHandler({isOnlyQuotesNeedtoRefresh});
                  }}>
                  <Text style={style.proceedText}>
                    Proceed with the new strategy
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() => {
                    confirmStrategyPopupHandler();
                  }}
                  style={style.margin}>
                  <Text style={style.changeStrategyText}>Change strategy</Text>
                </TouchableOpacity>
              </View>
            </SafeAreaView>
          </ImageBackground>
        </Modal>
      </SafeAreaView>
    );
  };
  switch (+countryProductId) {
    case 1:
      return (
        <View style={style.screen}>
          <View style={{marginTop: 35}}>
            <IntialHeader
              onBackHandler={() => setIsShowPlanDetails(false)}
              adjacentTitle={'Details'}
            />
          </View>

          {isLoader && <Loader />}
          <View style={style.mainContainer}>
            <View style={style.containerSection}>
              <Image
                style={style.providerLogoImg}
                resizeMode="contain"
                source={{
                  uri: selectedPlanDetailsQuotes.providerLogo,
                }}
              />
            </View>

            <View style={style.planNameSection}>
              <Text style={style.text2}>
                {selectedPlanDetailsQuotes.planName}
              </Text>
              <Text numberOfLines={1} style={[style.text1, {fontSize: 13}]}>
                {selectedPlanDetailsQuotes.providerName}
              </Text>
            </View>
            <View style={style.buttonWidth}>
              {showPriceOnRequest ? (
                <TouchableOpacity
                  onPress={() => {
                    return;
                  }}
                  style={style.button2}>
                  <Text style={style.buttonText2}>
                    {Strings.PRICE_ON_REQUEST}
                  </Text>
                </TouchableOpacity>
              ) : (
                <TouchableOpacity
                  onPress={() => {
                    props?.userSelectionHandler?.(
                      selectedPlanDetailsQuotes.selection,
                      selectedPlanDetailsQuotes,
                    );
                    setIsShowPlanDetails(false);
                  }}
                  style={style.button}>
                  <Text style={style.buttonText}>
                    {selectedPlanDetailsQuotes.payableAmount.unit}{' '}
                    {Math.round(selectedPlanDetailsQuotes.payableAmount.id)}{' '}
                    {selectedPlanDetailsQuotes.paymentFrequency.unit}
                  </Text>
                </TouchableOpacity>
              )}
            </View>
          </View>
          <View style={style.limitsContainer}>
            {selectedPlanDetailsQuotes?.limits?.map(limit => {
              return (
                <View style={style.limitContent}>
                  <Text style={style.text1}>{limit.name}</Text>
                  <Text style={style.text2}>{limit.value}</Text>
                </View>
              );
            })}
          </View>
          <View style={style.container2}>
            <TouchableOpacity
              onPress={() => {
                onPolicyWordingHandler(selectedPlanDetailsQuotes?.tncDocUrl);
              }}
              style={style.policyWordingContainer}>
              <SvgUri height={15} width={15} uri={Icons.IC_POLICY_WORDING} />
              <Text style={style.text6}>{Strings.POLICY_WORDING}</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => {
                onViewQuotationHandler();
              }}
              style={style.policyWordingContainer}>
              <SvgUri height={15} width={15} uri={Icons.IC_VIEW_QUOTATION} />
              <Text style={style.text6}>{Strings.VIEW_QUOTATION}</Text>
            </TouchableOpacity>
          </View>
          <View style={style.detailsContainer}>
            <ScrollView
              indicatorStyle={'black'}
              horizontal={true}
              showsHorizontalScrollIndicator={false}>
              <View>
                <View style={style.tabContainer}>
                  {totalAvailableTabs &&
                    totalAvailableTabs?.map(tab => {
                      const tabWidth = calculateWidth(tab.name); // Calculate width based on content
                      return (
                        <View key={tab.id}>
                          <TouchableOpacity
                            onPress={() => {
                              onSelectTabHandler(tab);
                            }}
                            style={{...style.tabContainer1, width: tabWidth}}>
                            <View>
                              <Text
                                style={{
                                  fontSize: 12,
                                  color: Colors.V2_Text,
                                  fontWeight:
                                    selectedTabs?.id == tab.id ? '600' : '400',
                                }}>
                                {tab.name}
                              </Text>
                            </View>
                            {selectedTabs?.id == tab.id && (
                              <View style={style.selectedTabsBottomBorder} />
                            )}
                          </TouchableOpacity>
                        </View>
                      );
                    })}
                </View>
              </View>
            </ScrollView>
            <View style={style.greylinev1} />
          </View>
          <View style={style.tabsVerticalContainer}>
            <ScrollView
              indicatorStyle={'black'}
              horizontal={true}
              showsHorizontalScrollIndicator={false}>
              <View style={style.tabContainer}>
                {selectedTabs?.content &&
                  selectedTabs?.content?.length > 1 &&
                  selectedTabs?.content?.map(singleContent => {
                    return (
                      <TouchableOpacity
                        onPress={() => onSelectContentTabHandler(singleContent)}
                        key={singleContent?.id}
                        style={
                          selectedContentTab?.id == singleContent?.id
                            ? style.selectedContentTabs
                            : style.contentTabs
                        }>
                        <Text
                          style={
                            selectedContentTab?.id == singleContent?.id
                              ? style.selectedContentTabsText
                              : style.contentTabsText
                          }>
                          {singleContent.name}
                        </Text>
                      </TouchableOpacity>
                    );
                  })}
              </View>
            </ScrollView>
          </View>
          <ScrollView
            indicatorStyle={'black'}
            ref={scrollViewRef}>
            <View style={{marginHorizontal: '5%'}}>
              {selectedTabs?.content ? (
                selectedTabs?.content?.map(contentTab => {
                  return (
                    <View
                      key={contentTab.id}
                      onLayout={event => {
                        const layout = event.nativeEvent.layout;
                        contentOffsets[contentTab.name] = layout.y;
                        setContentOffsets(contentOffsets);
                        console.log(contentOffsets);
                        console.log('height:', layout.height);
                        console.log('width:', layout.width);
                        console.log('x:', layout.x);
                        console.log('y:', layout.y);
                      }}>
                      <View>
                        <Text style={style.text5}>{contentTab.name}</Text>
                      </View>

                      {contentTab?.subGroups?.map(subGroup => {
                        return (
                          <View style={style.subGroupSection}>
                            {subGroup.name.trim() && (
                              <Text style={style.text3}>{subGroup.name}</Text>
                            )}
                            {subGroup.features.map(feature => {
                              return (
                                <View style={style.subGroupSection1}>
                                  <View>
                                    <Text style={style.dotSign}>&#x2022;</Text>
                                  </View>
                                  <View>
                                    <Text style={style.text4}>
                                      {feature.key && `${feature.key}: `}
                                      {feature.value}
                                    </Text>
                                  </View>
                                </View>
                              );
                            })}
                          </View>
                        );
                      })}
                      <View style={style.verticalmargin}>
                        <View style={style.greylinev1}></View>
                      </View>
                    </View>
                  );
                })
              ) : (
                <CarGarageDetailsContent
                  enquiries={enquiries}
                  enquiryId={enquiryId}
                  refUrl={refUrl}
                  selectedPlanDetailsQuotes={selectedPlanDetailsQuotes}
                />
              )}
            </View>
          </ScrollView>
        </View>
      );
    case 2:
      return (
        <View style={style.screen}>
          <View style={{marginTop: 35}}>
            <IntialHeader
              onBackHandler={() => setIsShowPlanDetails(false)}
              adjacentTitle={'Details'}
            />
          </View>
          {isLoader && <Loader />}
          <View style={style.mainContainer}>
            <View style={style.containerSection}>
              <Image
                style={style.providerLogoImg}
                resizeMode="contain"
                source={{
                  uri: selectedPlanDetailsQuotes.providerLogo,
                }}
              />
            </View>

            <View style={style.planNameSection}>
              <Text style={style.text2}>
                {selectedPlanDetailsQuotes.planName}
              </Text>
              <Text numberOfLines={1} style={[style.text1, {fontSize: 13}]}>
                {selectedPlanDetailsQuotes.providerName}
              </Text>
            </View>
            <View style={style.buttonWidth}>
              <TouchableOpacity
                onPress={() => {
                  props?.userSelectionHandler?.(
                    selectedPlanDetailsQuotes.selection,
                    selectedPlanDetailsQuotes,
                  );
                  setIsShowPlanDetails(false);
                }}
                style={style.button}>
                <Text style={style.buttonText}>
                  {selectedPlanDetailsQuotes.payableAmount.unit}{' '}
                  {Math.round(
                    selectedPlanDetailsQuotes.basicPremium.id,
                  ).toLocaleString()}{' '}
                  {selectedPlanDetailsQuotes.paymentFrequency.unit}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
          <View style={style.limitsContainer}>
            {selectedPlanDetailsQuotes?.limits?.map(limit => {
              return (
                <View style={style.limitContent}>
                  <Text style={style.text1}>{limit.name}</Text>
                  <Text style={style.text2}>{limit.value}</Text>
                </View>
              );
            })}
          </View>

          <View style={style.container2}>
            <TouchableOpacity
              onPress={() => {
                onPolicyWordingHandler(selectedPlanDetailsQuotes?.tncDocUrl);
              }}
              style={style.policyWordingContainer}>
              <SvgUri height={15} width={15} uri={Icons.IC_POLICY_WORDING} />
              <Text style={style.text6}>{Strings.POLICY_WORDING}</Text>
            </TouchableOpacity>
            {/* Bellow code can be usefull in future . pls check before remove */}
            {/* <TouchableOpacity
                onPress={() => {
                  onViewQuotationHandler();
                }}
                style={style.policyWordingContainer}>
                <SvgUri
                  height={15}
                  width={15}
                  uri={
                    'https://cdnqa.policybazaar.ae/quote/new/src/assets/images/Health-component-images/view-quotation.svg'
                  }
                />
                <Text style={style.text6}>View Quotation</Text>
              </TouchableOpacity> */}
          </View>
          <View style={style.detailsContainer}>
            <ScrollView
              indicatorStyle={'black'}
              horizontal={true}
              showsHorizontalScrollIndicator={false}>
              <View>
                <View style={style.tabContainer}>
                  {totalAvailableTabs &&
                    totalAvailableTabs.map(tab => {
                      const tabWidth = calculateWidth(tab.name); // Calculate width based on content

                      return (
                        <View key={tab.id}>
                          <TouchableOpacity
                            onPress={() => {
                              onSelectTabHandler(tab);
                            }}
                            style={{...style.tabContainer1, width: tabWidth}}>
                            <View>
                              <Text
                                style={{
                                  fontSize: 12,
                                  color: Colors.V2_Text,
                                  fontWeight:
                                    selectedTabs?.id == tab.id ? '600' : '400',
                                }}>
                                {tab.name}
                              </Text>
                            </View>
                            {selectedTabs?.id == tab.id && (
                              <View style={style.selectedTabsBottomBorder} />
                            )}
                          </TouchableOpacity>
                        </View>
                      );
                    })}
                </View>
              </View>
            </ScrollView>
            <View style={style.greylinev1} />
          </View>
          <View style={style.tabsVerticalContainer}>
            <ScrollView
              indicatorStyle={'black'}
              horizontal={true}
              showsHorizontalScrollIndicator={false}>
              <View style={style.tabContainer}>
                {selectedTabs?.content?.length >= 1 &&
                  selectedTabs?.content?.map(singleContent => {
                    return (
                      <TouchableOpacity
                        onPress={() => onSelectContentTabHandler(singleContent)}
                        style={
                          selectedContentTab.id == singleContent.id
                            ? style.selectedContentTabs
                            : style.contentTabs
                        }>
                        <Text
                          style={
                            selectedContentTab.id == singleContent.id
                              ? style.selectedContentTabsText
                              : style.contentTabsText
                          }>
                          {singleContent.name}
                        </Text>
                      </TouchableOpacity>
                    );
                  })}
              </View>
            </ScrollView>
          </View>
          <ScrollView
            indicatorStyle={'black'}
            ref={scrollViewRef}>
            <View style={{marginHorizontal: '5%'}}>
              {selectedTabs?.content?.length >= 1 &&
                selectedTabs?.content?.map(contentTab => {
                  return (
                    <View
                      onLayout={event => {
                        const layout = event.nativeEvent.layout;
                        contentOffsets[contentTab.name] = layout.y;
                        setContentOffsets(contentOffsets);
                        console.log(contentOffsets);
                        console.log('height:', layout.height);
                        console.log('width:', layout.width);
                        console.log('x:', layout.x);
                        console.log('y:', layout.y);
                      }}>
                      <View>
                        <Text style={style.text5}>{contentTab.name}</Text>
                      </View>

                      {contentTab?.subGroups?.map(subGroup => {
                        return (
                          <View style={style.subGroupSection}>
                            {subGroup.name.trim() && (
                              <Text style={style.text3}>{subGroup.name}</Text>
                            )}
                            {subGroup.features.map(feature => {
                              return (
                                <View
                                  key={feature.id}
                                  style={style.subGroupSection1}>
                                  <View>
                                    <Text style={style.dotSign}>&#x2022;</Text>
                                  </View>
                                  <View>
                                    <Text style={style.text4}>
                                      {feature.key && `${feature.key}: `}
                                      {feature.value}
                                    </Text>
                                  </View>
                                </View>
                              );
                            })}
                          </View>
                        );
                      })}
                      <View style={style.verticalmargin}>
                        <View style={style.greylinev1}></View>
                      </View>
                    </View>
                  );
                })}
            </View>
          </ScrollView>
        </View>
      );
    case 3:
      return (
        <View style={style.screen}>
          <View style={{marginTop: 35}}>
            <IntialHeader
              onBackHandler={() => setIsShowPlanDetails(false)}
              adjacentTitle={'Details'}
            />
          </View>
          {isLoader && <Loader />}
          <View style={style.mainContainer}>
            <View style={style.containerSection}>
              <Image
                style={style.providerLogoImg}
                resizeMode="contain"
                source={{
                  uri: selectedPlanDetailsQuotes.providerLogo,
                }}
              />
            </View>

            <View style={style.planNameSection}>
              <Text style={style.text2}>
                {selectedPlanDetailsQuotes.planName}
              </Text>
              <Text numberOfLines={1} style={[style.text1, {fontSize: 13}]}>
                {selectedPlanDetailsQuotes.providerName}
              </Text>
            </View>
            <View style={style.buttonWidth}>
              <TouchableOpacity
                onPress={() => {
                  props?.userSelectionHandler?.(
                    selectedPlanDetailsQuotes.selection,
                    selectedPlanDetailsQuotes,
                  );
                  setIsShowPlanDetails(false);
                }}
                style={style.button}>
                <Text style={style.buttonText}>
                  {selectedPlanDetailsQuotes.basicPremium.unit}{' '}
                  {Math.round(
                    selectedPlanDetailsQuotes?.basicPremium?.id,
                  ).toLocaleString()}{' '}
                  {selectedPlanDetailsQuotes.paymentFrequency.unit}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
          <View style={style.limitsContainer}>
            {selectedPlanDetailsQuotes?.limits?.map(limit => {
              return (
                <View style={style.limitContent}>
                  <Text style={style.text1}>{limit.name}</Text>
                  <Text style={style.text2}>{limit.value}</Text>
                </View>
              );
            })}
          </View>

          <View style={style.container2}>
            <TouchableOpacity
              onPress={() => {
                onPolicyWordingHandler(selectedPlanDetailsQuotes?.tncDocUrl);
              }}
              style={style.policyWordingContainer}>
              <SvgUri height={15} width={15} uri={Icons.IC_POLICY_WORDING} />
              <Text style={style.text6}>{Strings.POLICY_WORDING}</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => {
                onViewQuotationHandler();
              }}
              style={style.policyWordingContainer}>
              <SvgUri height={15} width={15} uri={Icons.IC_VIEW_QUOTATION} />
              <Text style={style.text6}>{Strings.VIEW_QUOTATION}</Text>
            </TouchableOpacity>
          </View>
          <View style={style.detailsContainer}>
            <ScrollView
              indicatorStyle={'black'}
              horizontal={true}
              showsHorizontalScrollIndicator={false}>
              <View style={style.tabContainer}>
                {totalAvailableTabs &&
                  totalAvailableTabs?.map(tab => {
                    const tabWidth = calculateWidth(tab.name); // Calculate width based on content

                    return (
                      <View key={tab.id}>
                        <TouchableOpacity
                          onPress={() => {
                            onSelectTabHandler(tab);
                          }}
                          style={{...style.tabContainer1, width: tabWidth}}>
                          <View>
                            <Text
                              style={{
                                fontSize: 12,
                                color: Colors.V2_Text,
                                fontWeight:
                                  selectedTabs?.id == tab.id ? '600' : '400',
                              }}>
                              {tab.name}
                            </Text>
                          </View>
                          {selectedTabs?.id == tab.id && (
                            <View style={style.selectedTabsBottomBorder} />
                          )}
                        </TouchableOpacity>
                      </View>
                    );
                  })}
              </View>
            </ScrollView>
            <View style={style.greylinev1} />
          </View>
          <View style={style.tabsVerticalContainer}>
            <ScrollView
              indicatorStyle={'black'}
              horizontal={true}
              showsHorizontalScrollIndicator={false}>
              <View style={style.tabContainer}>
                {selectedTabs?.content?.length > 1 &&
                  selectedTabs?.content?.map(singleContent => {
                    return (
                      <TouchableOpacity
                        onPress={() => onSelectContentTabHandler(singleContent)}
                        key={singleContent.id}
                        style={
                          selectedContentTab?.id == singleContent?.id
                            ? style.selectedContentTabs
                            : style.contentTabs
                        }>
                        <Text
                          style={
                            selectedContentTab?.id == singleContent?.id
                              ? style.selectedContentTabsText
                              : style.contentTabsText
                          }>
                          {singleContent.name}
                        </Text>
                      </TouchableOpacity>
                    );
                  })}
              </View>
            </ScrollView>
          </View>
          <ScrollView
            indicatorStyle={'black'}
            ref={scrollViewRef}>
            <View style={{marginHorizontal: '5%'}}>
              {selectedTabs?.content ? (
                selectedTabs?.content?.map(contentTab => {
                  return (
                    <View
                      onLayout={event => {
                        const layout = event.nativeEvent.layout;
                        contentOffsets[contentTab.name] = layout.y;
                        setContentOffsets(contentOffsets);
                        console.log(contentOffsets);
                        console.log('height:', layout.height);
                        console.log('width:', layout.width);
                        console.log('x:', layout.x);
                        console.log('y:', layout.y);
                      }}>
                      <View>
                        <Text style={style.text5}>{contentTab.name}</Text>
                      </View>

                      {contentTab?.subGroups?.map(subGroup => {
                        return (
                          <View key={subGroup.id} style={style.subGroupSection}>
                            {subGroup.name.trim() && (
                              <Text style={style.text3}>{subGroup.name}</Text>
                            )}
                            {subGroup?.features?.map(feature => {
                              return (
                                <View style={style.subGroupSection1}>
                                  {!ValidationUtils.hasHTMLContent(
                                    feature.value,
                                  ) && (
                                    <View>
                                      <Text style={style.dotSign}>
                                        &#x2022;
                                      </Text>
                                    </View>
                                  )}
                                  <View>
                                    <Text style={style.text4}>
                                      {feature.key && `${feature.key}: `}
                                      {ValidationUtils.hasHTMLContent(
                                        feature.value,
                                      ) ? (
                                        <RenderHTML
                                          contentWidth={400}
                                          source={{html: feature.value}}
                                          baseStyle={style.baseStyle}
                                          tagsStyles={style.tagsStyles}
                                        />
                                      ) : (
                                        <Text style={style.text4}>
                                          {feature.value}
                                        </Text>
                                      )}
                                    </Text>
                                  </View>
                                </View>
                              );
                            })}
                          </View>
                        );
                      })}
                      <View style={style.verticalmargin}>
                        <View style={style.greylinev1}></View>
                      </View>
                    </View>
                  );
                })
              ) : (
                <HealthPlanDetailsContent
                  enquiries={enquiries}
                  enquiryId={enquiryId}
                  refUrl={refUrl}
                  selectedPlanDetailsQuotes={selectedPlanDetailsQuotes}
                />
              )}
            </View>
          </ScrollView>
        </View>
      );

    case 4:
      return (
        <View style={style.screen}>
          <View style={{marginTop: 35}}>
            <IntialHeader
              onBackHandler={() => setIsShowPlanDetails(false)}
              adjacentTitle={'Details'}
            />
          </View>
          {isLoader && <Loader />}
          {isReturnDropdownVisible && <RenderDropdown />}
          <View style={style.detailsContainer}>
            <ScrollView
              indicatorStyle={'black'}
              horizontal={true}
              showsHorizontalScrollIndicator={false}>
              <View>
                <View style={style.investtabContainer}>
                  {selectedTabs &&
                    totalAvailableTabs &&
                    totalAvailableTabs?.map(tab => {
                      console.log(
                        calculateWidth(tab.name),
                        ' calculateWidth(tab.name)',
                        tab.name,
                      );
                      const tabWidth = calculateWidth(tab.name); // Calculate width based on content
                      return (
                        <View key={tab.id}>
                          <TouchableOpacity
                            onPress={() => {
                              onSelectTabHandler(tab);
                            }}
                            style={{...style.tabContainer1, width: tabWidth}}>
                            <View>
                              <Text
                                style={{
                                  fontSize: 14,
                                  color:
                                    selectedTabs?.id == tab.id
                                      ? Colors.V2_Text
                                      : Colors.GRAY21,
                                  fontWeight:
                                    selectedTabs?.id == tab.id ? '600' : '400',
                                }}>
                                {tab.name}
                              </Text>
                            </View>
                            {selectedTabs?.id == tab.id && (
                              <View style={style.selectedTabsBottomBorder} />
                            )}
                          </TouchableOpacity>
                        </View>
                      );
                    })}
                </View>
              </View>
            </ScrollView>

            <View style={style.investgreylinev1} />
          </View>
          {selectedTabs?.name === 'Plan Details' && tncDocUrl && (
            <View style={style.investContainer2}>
              <TouchableOpacity
                onPress={() => {
                  onPolicyWordingHandler(tncDocUrl);
                }}
                style={style.policyWordingContainer}>
                <SvgUri
                  height={15}
                  width={15}
                  uri={
                    'https://cdn.policybazaar.ae/pbuae/images/policy-wording-mobile-app.svg'
                  }
                />
                <Text style={style.text6}>Policy Wording</Text>
              </TouchableOpacity>
              {keyFactsDocUrl && (
                <TouchableOpacity
                  onPress={() => {
                    onKeyFactDocHandler(keyFactsDocUrl);
                  }}
                  style={style.policyWordingContainer}>
                  <SvgUri
                    height={15}
                    width={15}
                    uri={
                      'https://cdn.policybazaar.ae/pbuae/images/policy-wording-mobile-app.svg'
                    }
                  />
                  <Text style={style.text6}>Key Facts Document</Text>
                </TouchableOpacity>
              )}
            </View>
          )}
          {selectedTabs?.name === 'Strategy' && (
            <View>
              <View style={style.secondSection}>
                <Text style={style.makeText}>{Strings.MAKE_YOUR_STRATEGY}</Text>
                <View style={style.greyline1}></View>
              </View>
              <View style={style.returnSection}>
                <View style={{flexDirection: 'row', alignItems: 'center'}}>
                  <Text style={style.returnText}>Returns</Text>
                  <TouchableOpacity
                    onPress={() => {
                      setIsReturnDropdownVisible(true);
                    }}
                    style={style.dropdown}>
                    <Text style={style.dropText}>{selectedYears.name}</Text>
                    <Image
                      style={[
                        style.downImg,
                        {tintColor: Colors.RIGHT_IC_BLUE11},
                      ]}
                      resizeMode="contain"
                      source={{
                        uri: 'https://cdn.policybazaar.ae/pbuae/images/down-chevron-mobile-app.png',
                      }}
                    />
                  </TouchableOpacity>
                </View>
                <TouchableOpacity
                  onPress={() => {
                    viewResetHandler();
                  }}>
                  <Text style={style.resetText}>Reset Strategy</Text>
                </TouchableOpacity>
                {isResetPopVisible && <RenderResetModal />}
              </View>
            </View>
          )}

          <View style={{flex: 1}}>
            <ScrollView
              indicatorStyle={'black'}
              ref={scrollViewRef}>
              <View style={{marginHorizontal: '5%'}}>
                {selectedTabs?.content
                  ? selectedTabs?.content?.map((contentTab, i) => {
                      return (
                        <View key={i} style={style.marginContent}>
                          <Text style={style.text5}>{contentTab.name}</Text>
                          {contentTab?.subGroups?.map(subGroup => {
                            if (selectedTabs?.name === 'Strategy') {
                              return (
                                <View
                                  style={{
                                    marginVertical: '2.5%',
                                    justifyContent: 'center',
                                  }}>
                                  <PBSliderInvestmentV2
                                    uniqueKey={uniqueKey}
                                    isPercentage={true}
                                    bannerData={[
                                      {
                                        key: 'Returns',
                                        value: subGroup.features.find(
                                          feature =>
                                            feature.key == selectedYears.value,
                                        )?.value,
                                      },
                                      {
                                        key: 'Allocation charges:',
                                        value: subGroup.allocationCharges,
                                      },
                                    ]}
                                    isButtonVisible={false}
                                    selectedValue={subGroup.allocationStrategy}
                                    step={1}
                                    minimumValue={0}
                                    maximumValue={100}
                                    validations={[]}
                                    label={subGroup.name}
                                    onValueChange={value => {
                                      onValueChangeStratgyHandler(
                                        subGroup.id,
                                        value,
                                      );
                                    }}
                                    isError={false}
                                    errorMessage={''}
                                    {...props}
                                  />
                                </View>
                              );
                            } else if (selectedTabs?.name === 'Fund Details') {
                              return (
                                <View>
                                  <FundDetailCard
                                    planId={planId}
                                    title={subGroup.name}
                                    fundType={subGroup.fundType}
                                    cardsData={subGroup.features.map(
                                      feature => ({
                                        key: feature?.key || feature?.value,
                                        value: feature?.value,
                                      }),
                                    )}
                                    onFundDetailsHandler={() =>
                                      onFundDetailsHandler(subGroup.fact_url)
                                    }
                                  />
                                  {planId == 1003 && (
                                    <FundDetailPagev2
                                      title={subGroup.name}
                                      cardsData={subGroup.features.map(
                                        feature => ({
                                          key: feature.key || feature.value,
                                          value: feature.value,
                                        }),
                                      )}
                                      onFundDetailsHandler={() =>
                                        onFundDetailsHandler(subGroup.fact_url)
                                      }
                                    />
                                  )}
                                </View>
                              );
                            }
                            return (
                              <View style={style.investsubGroupSection}>
                                <View style={{flexDirection: 'row'}}>
                                  {subGroup.name.trim() && (
                                    <Text style={style.investText3}>
                                      {subGroup.name}
                                    </Text>
                                  )}
                                  {subGroup.id == 2 && (
                                    <CustomTooltip text={toolTip}>
                                      <Image
                                        style={[
                                          style.informationIcon,
                                          {marginLeft: '12%'},
                                        ]}
                                        resizeMode="contain"
                                        source={require('../../../../assets/v2/information.png')}
                                      />
                                    </CustomTooltip>
                                  )}
                                </View>
                                {subGroup?.features?.map(feature => {
                                  return (
                                    <View style={style.investsubGroupSection1}>
                                      <View style={{width: '60%'}}>
                                        <Text style={style.keyText}>
                                          {feature.key || feature.value}
                                        </Text>
                                      </View>
                                      {feature.key && (
                                        <View style={{width: '40%'}}>
                                          <Text style={style.valueText}>
                                            {feature.value}
                                          </Text>
                                        </View>
                                      )}
                                    </View>
                                  );
                                })}
                              </View>
                            );
                          })}
                        </View>
                      );
                    })
                  : null}
              </View>
            </ScrollView>
          </View>
          {selectedTabs?.name === 'Strategy' && (
            <View style={style.bottomContainer}>
              <Text
                style={[
                  style.totalAllocationText,
                  {
                    color:
                      totalAllocation === 100 ? Colors.GREEN7 : Colors.RED1,
                  },
                ]}>
                Total Allocation {totalAllocation}%
              </Text>
              {isAllocationError && (
                <Text style={style.statementlineText}>
                  {allocationErrorMsg}
                </Text>
              )}
              <Text style={style.valueText}>
                {selectedPlanDetailsQuotes?.maturityValue?.label}{' '}
                <Text style={style.valueText1}>
                  {selectedPlanDetailsQuotes?.maturityValue?.rate}
                </Text>
              </Text>
              <View style={style.rowSection}>
                <View style={{flexDirection: 'row', alignItems: 'center'}}>
                  <Text style={style.aedText}>
                    {' '}
                    {selectedPlanDetailsQuotes?.maturityValue?.unit}{' '}
                    {selectedPlanDetailsQuotes?.maturityValue?.value}
                  </Text>
                  <CustomTooltip text={toolTipStrategy}>
                    <Image
                      style={style.informationIcon}
                      resizeMode="contain"
                      source={require('../../../../assets/v2/information.png')}
                    />
                  </CustomTooltip>
                </View>
                <TouchableOpacity
                  onPress={() => {
                    onSubmitHandler();
                  }}
                  style={style.buttonContainer}>
                  <Text style={style.buttonText}>Confirm Strategy</Text>
                </TouchableOpacity>
              </View>
              {maturityCalculatorData && <RenderStrategyConfirmModal />}
              <LinearGradient
                colors={['#fff', '#D5FAF3']}
                start={{x: 2, y: 0}}
                end={{x: 0, y: 0}}
                locations={[0.5, 0.96]}
                style={style.approxSection}>
                <View>
                  <Text style={style.approxText}>
                    Approx. USD{' '}
                    {FormatUtils.roundOffPremium(
                      selectedPlanDetailsQuotes?.maturityValue?.id * usdRate,
                    )}
                  </Text>
                </View>
              </LinearGradient>
            </View>
          )}
        </View>
      );

    case 5:
      return (
        <View style={style.screen}>
          <View style={{marginTop: 35}}>
            <IntialHeader
              onBackHandler={() => setIsShowPlanDetails(false)}
              adjacentTitle={'Details'}
            />
          </View>
          {isLoader && <Loader />}
          <View style={style.mainContainer}>
            <View style={style.containerSection}>
              <Image
                style={style.providerLogoImg}
                resizeMode="contain"
                source={{
                  uri: selectedPlanDetailsQuotes.providerLogo,
                }}
              />
            </View>

            <View style={style.planNameSection}>
              <Text style={style.text2}>
                {selectedPlanDetailsQuotes.planName}
              </Text>
              <Text numberOfLines={1} style={[style.text1, {fontSize: 13}]}>
                {selectedPlanDetailsQuotes.providerName}
              </Text>
            </View>
            <View style={style.buttonWidth}>
              {showPriceOnRequest ? (
                <TouchableOpacity
                  onPress={() => {
                    return;
                  }}
                  style={style.button2}>
                  <Text style={style.buttonText2}>
                    {Strings.PRICE_ON_REQUEST}
                  </Text>
                </TouchableOpacity>
              ) : (
                <TouchableOpacity
                  onPress={() => {
                    props?.userSelectionHandler?.(
                      selectedPlanDetailsQuotes.selection,
                      selectedPlanDetailsQuotes,
                    );
                    setIsShowPlanDetails(false);
                  }}
                  style={style.button}>
                  <Text style={style.buttonText}>
                    {selectedPlanDetailsQuotes.payableAmount.unit}{' '}
                    {Math.round(selectedPlanDetailsQuotes.payableAmount.id)}{' '}
                    {selectedPlanDetailsQuotes.paymentFrequency.unit}
                  </Text>
                </TouchableOpacity>
              )}
            </View>
          </View>
          <View style={style.limitsContainer}>
            {selectedPlanDetailsQuotes?.limits?.map(limit => {
              return (
                <View key={limit.id} style={style.limitContent}>
                  <Text style={style.text1}>{limit.name}</Text>
                  <Text style={style.text2}>{limit.value}</Text>
                </View>
              );
            })}
          </View>

          <View style={style.container2}>
            <TouchableOpacity
              onPress={() => {
                onPolicyWordingHandler(selectedPlanDetailsQuotes?.tncDocUrl);
              }}
              style={style.policyWordingContainer}>
              <SvgUri height={15} width={15} uri={Icons.IC_POLICY_WORDING} />
              <Text style={style.text6}>{Strings.POLICY_WORDING}</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => {
                onViewQuotationHandler();
              }}
              style={style.policyWordingContainer}>
              <SvgUri height={15} width={15} uri={Icons.IC_VIEW_QUOTATION} />
              <Text style={style.text6}>{Strings.VIEW_QUOTATION}</Text>
            </TouchableOpacity>
          </View>
          <View style={style.detailsContainer}>
            <ScrollView
              indicatorStyle={'black'}
              horizontal={true}
              showsHorizontalScrollIndicator={false}>
              <View>
                <View style={style.tabContainer}>
                  {totalAvailableTabs &&
                    totalAvailableTabs.map(tab => {
                      const tabWidth = calculateWidth(tab.name); // Calculate width based on content
                      return (
                        <View key={tab.id}>
                          <TouchableOpacity
                            onPress={() => {
                              onSelectTabHandler(tab);
                            }}
                            style={{...style.tabContainer1, width: tabWidth}}>
                            <View>
                              <Text
                                style={{
                                  fontSize: 12,
                                  color: Colors.V2_Text,
                                  fontWeight:
                                    selectedTabs?.id == tab.id ? '600' : '400',
                                }}>
                                {tab.name}
                              </Text>
                            </View>
                            {selectedTabs?.id == tab.id && (
                              <View style={style.selectedTabsBottomBorder} />
                            )}
                          </TouchableOpacity>
                        </View>
                      );
                    })}
                </View>
              </View>
            </ScrollView>
            <View style={style.greylinev1} />
          </View>
          <View style={style.tabsVerticalContainer}>
            <ScrollView
              indicatorStyle={'black'}
              horizontal={true}
              showsHorizontalScrollIndicator={false}>
              <View style={style.tabContainer}>
                {selectedTabs?.content?.length > 1 &&
                  selectedTabs?.content?.map(singleContent => {
                    return (
                      <TouchableOpacity
                        onPress={() => onSelectContentTabHandler(singleContent)}
                        style={
                          selectedContentTab.id == singleContent.id
                            ? style.selectedContentTabs
                            : style.contentTabs
                        }>
                        <Text
                          style={
                            selectedContentTab.id == singleContent.id
                              ? style.selectedContentTabsText
                              : style.contentTabsText
                          }>
                          {singleContent.name}
                        </Text>
                      </TouchableOpacity>
                    );
                  })}
              </View>
            </ScrollView>
          </View>
          <ScrollView
            indicatorStyle={'black'}
            ref={scrollViewRef}>
            <View style={{marginHorizontal: '5%'}}>
              {selectedTabs?.content?.map(contentTab => {
                return (
                  <View
                    key={contentTab.id}
                    onLayout={event => {
                      const layout = event.nativeEvent.layout;
                      contentOffsets[contentTab.name] = layout.y;
                      setContentOffsets(contentOffsets);
                      console.log(contentOffsets);
                      console.log('height:', layout.height);
                      console.log('width:', layout.width);
                      console.log('x:', layout.x);
                      console.log('y:', layout.y);
                    }}>
                    <View>
                      <Text style={style.text5}>{contentTab.name}</Text>
                    </View>

                    {contentTab?.subGroups?.map(subGroup => {
                      return (
                        <View style={style.subGroupSection}>
                          {subGroup.name.trim() && (
                            <Text style={style.text3}>{subGroup.name}</Text>
                          )}
                          {subGroup?.features?.map(feature => {
                            return (
                              <View style={style.subGroupSection1}>
                                <View>
                                  <Text style={style.dotSign}>&#x2022;</Text>
                                </View>
                                <View>
                                  <Text style={style.text4}>
                                    {feature.key && `${feature.key}: `}
                                    {addOnTextChangeHandler(feature.value)}
                                  </Text>
                                </View>
                              </View>
                            );
                          })}
                        </View>
                      );
                    })}
                    <View style={style.verticalmargin}>
                      <View style={style.greylinev1}></View>
                    </View>
                  </View>
                );
              })}
            </View>
          </ScrollView>
        </View>
      );
    case 14:
      return (
        <View style={style.screen}>
          <View style={{marginTop: 35}}>
            <IntialHeader
              onBackHandler={() => setIsShowPlanDetails(false)}
              adjacentTitle={'Details'}
            />
          </View>
          {isLoader && <Loader />}
          <View style={style.mainContainer}>
            <View style={style.containerSection}>
              <Image
                style={style.providerLogoImg}
                resizeMode="contain"
                source={{
                  uri: selectedPlanDetailsQuotes.providerLogo,
                }}
              />
            </View>

            <View style={style.planNameSection}>
              <Text style={style.text2}>
                {selectedPlanDetailsQuotes.planName}
              </Text>
              <Text numberOfLines={1} style={[style.text1, {fontSize: 13}]}>
                {selectedPlanDetailsQuotes.providerName}
              </Text>
            </View>
            <View style={style.buttonWidth}>
              {showPriceOnRequest ? (
                <TouchableOpacity
                  onPress={() => {
                    return;
                  }}
                  style={style.button2}>
                  <Text style={style.buttonText2}>{Strings.GET_QUOTE}</Text>
                </TouchableOpacity>
              ) : (
                <TouchableOpacity
                  onPress={() => {
                    props?.userSelectionHandler?.(
                      selectedPlanDetailsQuotes.selection,
                      selectedPlanDetailsQuotes,
                    );
                    setIsShowPlanDetails(false);
                  }}
                  style={style.button}>
                  <Text style={style.buttonText}>
                    {selectedPlanDetailsQuotes.payableAmount.unit}{' '}
                    {Math.round(selectedPlanDetailsQuotes.payableAmount.id)}{' '}
                    {selectedPlanDetailsQuotes.paymentFrequency.unit}
                  </Text>
                </TouchableOpacity>
              )}
            </View>
          </View>
          <View style={style.limitsContainer}>
            {selectedPlanDetailsQuotes?.limits?.map(limit => {
              return (
                <View key={limit.id} style={style.limitContent}>
                  <Text style={style.text1}>{limit.name}</Text>
                  <Text style={style.text2}>{limit.value}</Text>
                </View>
              );
            })}
          </View>

          <View style={style.container2}>
            <TouchableOpacity
              onPress={() => {
                onPolicyWordingHandler(selectedPlanDetailsQuotes?.tncDocUrl);
              }}
              style={style.policyWordingContainer}>
              <SvgUri height={15} width={15} uri={Icons.IC_POLICY_WORDING} />
              <Text style={style.text6}>{Strings.POLICY_WORDING}</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => {
                onViewQuotationHandler();
              }}
              style={style.policyWordingContainer}>
              <SvgUri height={15} width={15} uri={Icons.IC_VIEW_QUOTATION} />
              <Text style={style.text6}>{Strings.VIEW_QUOTATION}</Text>
            </TouchableOpacity>
          </View>
          <View style={style.detailsContainer}>
            <ScrollView
              indicatorStyle={'black'}
              horizontal={true}
              showsHorizontalScrollIndicator={false}>
              <View>
                <View style={style.tabContainer}>
                  {totalAvailableTabs &&
                    totalAvailableTabs.map(tab => {
                      const tabWidth = calculateWidth(tab.name); // Calculate width based on content
                      return (
                        <View key={tab.id}>
                          <TouchableOpacity
                            onPress={() => {
                              onSelectTabHandler(tab);
                            }}
                            style={{...style.tabContainer1, width: tabWidth}}>
                            <View>
                              <Text
                                style={{
                                  fontSize: 12,
                                  color: Colors.V2_Text,
                                  fontWeight:
                                    selectedTabs?.id == tab.id ? '600' : '400',
                                }}>
                                {tab.name}
                              </Text>
                            </View>
                            {selectedTabs?.id == tab.id && (
                              <View style={style.selectedTabsBottomBorder} />
                            )}
                          </TouchableOpacity>
                        </View>
                      );
                    })}
                </View>
              </View>
            </ScrollView>
            <View style={style.greylinev1} />
          </View>
          <View style={style.tabsVerticalContainer}>
            <ScrollView
              indicatorStyle={'black'}
              horizontal={true}
              showsHorizontalScrollIndicator={false}>
              <View style={style.tabContainer}>
                {selectedTabs?.content?.length > 1 &&
                  selectedTabs?.content?.map(singleContent => {
                    return (
                      <TouchableOpacity
                        onPress={() => onSelectContentTabHandler(singleContent)}
                        style={
                          selectedContentTab.id == singleContent.id
                            ? style.selectedContentTabs
                            : style.contentTabs
                        }>
                        <Text
                          style={
                            selectedContentTab.id == singleContent.id
                              ? style.selectedContentTabsText
                              : style.contentTabsText
                          }>
                          {singleContent.name}
                        </Text>
                      </TouchableOpacity>
                    );
                  })}
              </View>
            </ScrollView>
          </View>
          <ScrollView
            indicatorStyle={'black'}
            ref={scrollViewRef}>
            <View style={{marginHorizontal: '5%'}}>
              {selectedTabs?.content?.map(contentTab => {
                return (
                  <View
                    key={contentTab.id}
                    onLayout={event => {
                      const layout = event.nativeEvent.layout;
                      contentOffsets[contentTab.name] = layout.y;
                      setContentOffsets(contentOffsets);
                      console.log(contentOffsets);
                      console.log('height:', layout.height);
                      console.log('width:', layout.width);
                      console.log('x:', layout.x);
                      console.log('y:', layout.y);
                    }}>
                    <View>
                      <Text style={style.text5}>{contentTab.name}</Text>
                    </View>

                    {contentTab?.subGroups?.map(subGroup => {
                      return (
                        <View style={style.subGroupSection}>
                          {subGroup.name.trim() && (
                            <Text style={style.text3}>{subGroup.name}</Text>
                          )}
                          {subGroup?.features?.map(feature => {
                            return (
                              <View style={style.subGroupSection1}>
                                <View>
                                  <Text style={style.dotSign}>&#x2022;</Text>
                                </View>
                                <View>
                                  <Text style={style.text4}>
                                    {feature.key && `${feature.key}: `}
                                    {addOnTextChangeHandler(feature.value)}
                                  </Text>
                                </View>
                              </View>
                            );
                          })}
                        </View>
                      );
                    })}
                    <View style={style.verticalmargin}>
                      <View style={style.greylinev1}></View>
                    </View>
                  </View>
                );
              })}
            </View>
          </ScrollView>
        </View>
      );

    default:
      break;
  }
};

export default PlanDetails;
