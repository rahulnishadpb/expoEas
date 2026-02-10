import React, { useState, useEffect, useCallback, useMemo, memo, useRef } from 'react';
import { View, Text, TouchableOpacity, FlatList, ScrollView, TextInput, Linking, Image } from 'react-native';
import NetworkDetails from '../tabs/NetworkDetails';
import PolicyWording from '../PolicyWording.js';
import FundDetails from './FundDetails';
import FormatUtils from '../../../../utilities/FormatUtils.js';
import Loader from '../../../../common/v2/loader/Loader.js';
import Configs from '../../../../api/Configs.js';
import { callRequest } from '../../../v2/quotesV2/api/quoteApiCall.js';
import GenericPopup from '../../genericPopup/GenericPopup.js';
import { styles } from './DetailsStyles';
import { useNavigation } from '@react-navigation/native';

const Details = memo((props) => {
  const [selectedTab, setSelectedTab] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedTabDetail, setSelectedTabDetail] = useState(null);
  const [selectedYear, setSelectedYear] = useState('5 Year');
  const [yearWiseFundDeatils, setYearWiseFundDeatils] = useState(null);
  const [resetYearWiseFundDeatils, setResetYearWiseFundDeatils] = useState(null);
  const [allocation, setAllocation] = useState(0);
  const [allocationErrorMsg, setAllocationErrorMsg] = useState('');
  const [isAllocationError, setIsAllocationError] = useState(false);
  const [maturityValue, setMaturityValue] = useState(props.maturityValue || null);
  const [isMaturityPopVisible, setIsMaturityPopVisible] = useState(false);
  const [showInUsd, setShowInUsd] = useState(true);
  const [showStrategyUpdatedMsg, setShowStrategyUpdatedMsg] = useState(false);
  const [isResetPopVisible, setIsResetPopVisible] = useState(false);

  const tabContentRef = useRef(null);
  const aedToUSDExchangeRate = 0.27137;

  const navigation = useNavigation();

  const changeTab = useCallback((index) => {
    setSelectedTab(index);
    setSelectedTabDetail(props.tabs[index]);
    setYearWiseFundDeatils(readStrategyDetails(props.tabs[index]));
  }, [props.tabs]);

  const changeStrategyDetails = useCallback(() => {
    console.log('selectedTabDetail props', props);

    if (props.tabs && props.tabs.length > props.tabIndex) {
      setSelectedTab(props.tabIndex);
      setSelectedTabDetail(props.tabs[props.tabIndex]);
      const resetData = readStrategyDetails(
        props.tabs[props.tabIndex],
        props.updatedYearWiseData
      );
      setResetYearWiseFundDeatils(resetData);
    }
  }, [props.tabs, props.tabIndex, props.updatedYearWiseData]);

  const renderFundDetails = useCallback((data) => {
    return <FundDetails data={data} />;
  }, []);

  const renderContentItem = useCallback(({ item: content, index: contentIndex }) => {
    const selectedTabDetailId = selectedTabDetail?.id;

    return (
      <View key={contentIndex} style={styles.planDetailsContainer}>
        <Text style={styles.perTitle}>{content.name}</Text>
        {content.name === 'Product Details' &&
          selectedTabDetailId == 2 &&
          (props?.quote?.tncDocUrl ||
            props?.quote?.policyWordingUrl ||
            props?.quote?.keyFactsDocumentUrl) && (
            <View style={styles.policyBtnGroup}>
              <PolicyWording
                documentUrl={
                  props.quote.tncDocUrl ||
                  props.quote.policyWordingUrl
                }
                countryProductId={props.countryProductId}
                enquiryId={props.enquiry?.enquiryId}
              />
              {props?.quote?.keyFactsDocumentUrl ? (
                <PolicyWording
                  documentUrl={props?.quote?.keyFactsDocumentUrl}
                  countryProductId={props.countryProductId}
                  enquiryId={props.enquiry?.enquiryId}
                  label={'Key Facts Document'}
                />
              ) : null}
            </View>
          )}

        {content.subGroups?.map((subGroup, subIndex) => (
          <View key={subIndex} style={styles.quoteTabContentItems}>
            <Text style={styles.subGroupName}>{subGroup.name}</Text>
            {subGroup.features?.map((feature, featureIndex) => {
              const text = (feature.key ? (selectedTabDetail?.name === 'Co-Payments' ? '' : feature.key) : '') +
                (feature.key && feature.value ? (selectedTabDetail?.name === 'Co-Payments' ? '' : ' : ') : '') +
                (feature.value ? feature.value : '');

              return (
                <Text key={featureIndex} style={styles.featureText}>
                  • {text}
                </Text>
              );
            })}
          </View>
        ))}
      </View>
    );
  }, [selectedTabDetail, props]);

  const renderPlanDetails = useCallback((data) => {
    return (
      <View style={styles.planDetailsContainer}>
        <FlatList
          data={data.content || []}
          renderItem={renderContentItem}
          keyExtractor={(item, index) => index.toString()}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 20 }}
        />
      </View>
    );
  }, [renderContentItem]);

  const renderStrategyItem = useCallback(({ item: yearWiseFundDeatil, index }) => {
    return (
      <View key={index} style={styles.strategyBodySection}>
        <View style={styles.strategyBodySectionFlex}>
          <View style={styles.strategyFieldLeft}>
            <Text style={styles.fieldTextTitle}>{yearWiseFundDeatil.name}</Text>
            <View style={styles.allocationWp}>
              <Text style={styles.returnsText}>
                Returns <Text style={styles.returnsPer}>{yearWiseFundDeatil.value}</Text>
              </Text>
              <Text style={styles.fieldTextTitle}>
                Allocation charges: <Text>{yearWiseFundDeatil.allocationCharges}%</Text>
              </Text>
            </View>
          </View>
          <View style={styles.strategyFieldCenter}>
            <View style={styles.rangeSlider}>
              <View style={styles.emiProgressBar}>
                <View
                  style={[
                    styles.fillSlider,
                    {
                      width: !`${yearWiseFundDeatil.allocationStrategy}`.includes('%')
                        ? `${yearWiseFundDeatil.allocationStrategy}%`
                        : `${yearWiseFundDeatil.allocationStrategy}`,
                    },
                  ]}
                />
                <TextInput
                  style={styles.fillProgress}
                  value={parseInt(yearWiseFundDeatil.allocationStrategy).toString()}
                  onChangeText={(value) => onFundDetialsHandler(value, yearWiseFundDeatil.name)}
                  keyboardType="numeric"
                />
              </View>
            </View>
          </View>
          <View style={styles.strategyFieldRight}>
            <View style={styles.fieldInp}>
              <TextInput
                style={styles.inputField}
                value={
                  `${yearWiseFundDeatil.allocationStrategy}`.includes('%')
                    ? `${yearWiseFundDeatil.allocationStrategy}`.split('%')[0]
                    : `${yearWiseFundDeatil.allocationStrategy}`
                }
                onChangeText={(value) => onFundDetialsHandler(value, yearWiseFundDeatil.name)}
                keyboardType="numeric"
              />
              <Text style={styles.inputPerText}>%</Text>
            </View>
          </View>
        </View>
      </View>
    );
  }, [onFundDetialsHandler]);

  const renderStrategyDetails = useCallback((data) => {
    const YearWiseReturns = [...(yearWiseFundDeatils || [])];

    return (
      <View style={styles.strategyContainer}>
        <View style={styles.strategyHeader}>
          <Text style={styles.strategyTitle}>Make your Strategy</Text>
        </View>
        <View style={styles.strategyRet}>
          <View>
            <Text style={styles.listPerformance}>Returns </Text>
            <View style={styles.selectCs}>
              <TextInput
                style={styles.selectYear}
                value={selectedYear}
                onChangeText={setSelectedYear}
              />
            </View>
          </View>
          <TouchableOpacity
            onPress={() => setIsResetPopVisible(true)}
            style={styles.textReset}
          >
            <Text style={styles.textReset}>Reset Strategy</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.strategyBody}>
          <FlatList
            data={YearWiseReturns}
            renderItem={renderStrategyItem}
            keyExtractor={(item, index) => index.toString()}
            showsVerticalScrollIndicator={false}
          />
        </View>
        <View style={styles.strategyFooter}>
          <View style={[
            styles.allContainer,
            isAllocationError ? styles.contUnsuccessfull : styles.contSuccessfull,
          ]}>
            <View style={styles.totalAllocation}>
              {showStrategyUpdatedMsg && (
                <Text style={styles.textErrorDanger}>
                  ✓ Strategy updated
                </Text>
              )}
              <Text style={[
                styles.allTextTotal,
                isAllocationError ? styles.messageUnsuccessful : styles.messageSuccessful,
              ]}>
                Total Allocation
              </Text>
              <Text style={[
                styles.perAllocation,
                isAllocationError ? styles.messageUnsuccessful : styles.messageSuccessful,
              ]}>
                {allocation}%
              </Text>
            </View>
            {isAllocationError && (
              <Text style={[styles.erMessage, styles.errorText]}>
                {allocationErrorMsg}
              </Text>
            )}
          </View>
          <View style={[styles.flexB, styles.mt15px]}>
            {maturityValue && (
              <View style={styles.strategyFooterLeft}>
                <Text style={styles.matValue}>Maturity Value</Text>
                <Text style={styles.matValuePer}>{maturityValue.rate}</Text>
                <View style={styles.aedValuesMain}>
                  <Text style={styles.aedValues}>
                    {maturityValue.unit}{maturityValue.value}
                  </Text>
                  {showInUsd && (
                    <Text style={styles.aproxUsd}>
                      Approx. USD {FormatUtils.formatter.format(
                        maturityValue.id * aedToUSDExchangeRate
                      )}
                    </Text>
                  )}
                </View>
              </View>
            )}
            <View style={styles.strategyFooterRight}>
              <TouchableOpacity
                style={[
                  styles.btnReset,
                  isAllocationError && styles.btnResetDisable,
                ]}
                onPress={onSubmitHandler}
                disabled={isAllocationError}
              >
                <Text style={styles.btnResetText}>Confirm Strategy</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </View>
    );
  }, [yearWiseFundDeatils, selectedYear, isAllocationError, allocation, allocationErrorMsg, showStrategyUpdatedMsg, maturityValue, showInUsd, renderStrategyItem, onSubmitHandler]);

  const onFundDetialsHandler = useCallback((value, fundName) => {
    value = value === '' ? 0 : parseInt(value) > 0 ? value.replace(/^0+/, '').replace(/[^0-9]*/g, '') : 0;
    value = parseInt(value) > 100 ? 100 : value;

    let yearWiseFundDeatils = [...(yearWiseFundDeatils || [])];
    yearWiseFundDeatils = yearWiseFundDeatils.map((yearWiseFundDeatil) => {
      if (yearWiseFundDeatil.name == fundName) {
        yearWiseFundDeatil.allocationStrategy = value;
        return yearWiseFundDeatil;
      } else {
        return yearWiseFundDeatil;
      }
    });

    setYearWiseFundDeatils(yearWiseFundDeatils);
    validateStrategyDetails(yearWiseFundDeatils);
  }, [yearWiseFundDeatils]);

  const validateStrategyDetails = useCallback((yearWiseFundDeatils) => {
    let allocation = 0;
    yearWiseFundDeatils = yearWiseFundDeatils || [];
    yearWiseFundDeatils = yearWiseFundDeatils.length > 0 &&
      yearWiseFundDeatils.map((yearWiseFundDeatil) => {
        allocation += parseInt(yearWiseFundDeatil.allocationStrategy);
      });

    if (allocation > 100) {
      setIsAllocationError(true);
      setAllocation(allocation);
      setAllocationErrorMsg(`You have assigned ${allocation}% of the available 100%. Please reduce the extra ${allocation - 100}% to continue.`);
    } else if (allocation < 100) {
      setIsAllocationError(true);
      setAllocation(allocation);
      setAllocationErrorMsg(`You have assigned ${allocation}% of the available 100%. Please assign the remaining ${100 - allocation}% to continue.`);
    } else {
      setIsAllocationError(false);
      setAllocation(allocation);
      setAllocationErrorMsg('');
    }
  }, []);

  const readStrategyDetails = useCallback((data, updatedYearWiseData = null) => {
    let YearWiseReturns = [];
    if (updatedYearWiseData) {
      updatedYearWiseData = updatedYearWiseData.filter(
        (YearWiseReturn) => YearWiseReturn != undefined && YearWiseReturn != null
      );
      setYearWiseFundDeatils(updatedYearWiseData);
      validateStrategyDetails(updatedYearWiseData);
      return updatedYearWiseData;
    }

    data.content &&
      data.content.map((content, i) => {
        YearWiseReturns = content.subGroups.map((subGroup, ind) => {
          return subGroup.features &&
            subGroup.features.find(
              (feature) => feature.key == selectedYear
            )
            ? {
                name: subGroup.name,
                fundId: subGroup.id,
                allocationStrategy: subGroup.allocationStrategy,
                allocationCharges: subGroup.allocationCharges,
                companyMaxGrowthRate: parseInt(subGroup.companyMaxGrowthRate),
                thirdYearGrowth: parseFloat(subGroup.thirdYearGrowth),
                firstYearGrowth: parseFloat(subGroup.firstYearGrowth),
                fifthYearGrowth: parseFloat(subGroup.fifthYearGrowth),
                adminFeePercentage: subGroup.adminFeePercentage,
                ...subGroup.features.find(
                  (feature) => feature.key == selectedYear
                ),
              }
            : null;
        });
      });
    YearWiseReturns = YearWiseReturns.filter(
      (YearWiseReturn) => YearWiseReturn != undefined && YearWiseReturn != null
    );
    setYearWiseFundDeatils(YearWiseReturns);
    validateStrategyDetails(YearWiseReturns);
    return YearWiseReturns;
  }, [selectedYear, validateStrategyDetails]);

  const onResetHandler = useCallback(() => {
    setSelectedYear('5 Year');
    setYearWiseFundDeatils(resetYearWiseFundDeatils);
    setIsResetPopVisible(false);
    changeStrategyDetails();
  }, [resetYearWiseFundDeatils, changeStrategyDetails]);

  const onSubmitHandler = useCallback(() => {
    let url = Configs.BASE_URL + `/user/enquiry/${props.enquiry.enquiryId}`;
    let url2 = Configs.BASE_URL + '/investment/maturityCalculator';
    let tempArray = [];
    yearWiseFundDeatils?.map((yearWiseFundDeatil) => {
      let key = `${yearWiseFundDeatil.fundId}FundHayahDD`;
      let value = {
        dataType: 8,
        value: parseFloat(yearWiseFundDeatil.allocationStrategy) / 100,
      };
      tempArray.push({ [key]: value });
    });
    let payload = {};
    tempArray.map((py) => {
      payload = { ...payload, ...py };
    });
    let payload2 = {
      fundsList: [
        ...(yearWiseFundDeatils || []).map((yearWiseFundDeatil) => {
          return {
            id: parseInt(yearWiseFundDeatil.fundId),
            allocationCharges: parseFloat(yearWiseFundDeatil.allocationCharges),
            companyMaxGrowthRate: parseFloat(yearWiseFundDeatil.companyMaxGrowthRate),
            fifthYearGrowth: yearWiseFundDeatil.fifthYearGrowth,
            firstYearGrowth: yearWiseFundDeatil.firstYearGrowth,
            thirdYearGrowth: yearWiseFundDeatil.thirdYearGrowth,
            adminFeePercentage: yearWiseFundDeatil.adminFeePercentage,
          };
        }),
      ],
      investmentTerm: props.enquiry.investmentTerm && props.enquiry.investmentTerm.id > 0
        ? props.enquiry.investmentTerm.id
        : 10,
      withdrawalTerm: props.enquiry.withdrawalTerm && props.enquiry.withdrawalTerm.id > 0
        ? props.enquiry.withdrawalTerm.id
        : 10,
      investmentFrequency: props.enquiry.investmentFrequency && props.enquiry.investmentFrequency.id,
      yearlyInvestmentAmount: props.enquiry.investmentFrequency && props.enquiry.investmentFrequency.id > 0
        ? props.enquiry.investmentFrequency.id == 12
          ? props.enquiry.investmentAmount * 12
          : props.enquiry.investmentAmount
        : 10000,
      ...payload,
    };

    callRequest(url, 'put', payload)
      .then((res) => {
        callRequest(url2, 'post', payload2)
          .then((response) => {
            if (response.maturityValue) {
              setMaturityValue(response.maturityValue);
              setShowStrategyUpdatedMsg(true);
              setTimeout(() => {
                setShowStrategyUpdatedMsg(false);
              }, 3000);
              if (response.maturityValue?.id != props.maturityValue?.id) {
                props.updateMaturityValueHandler(
                  response.maturityValue,
                  props.planId,
                  yearWiseFundDeatils
                );
              }
              maturityValuePopupHanlder();
            }
          })
          .catch((err) => console.log(err, 'err'));
      })
      .catch((err) => console.log(err));
  }, [yearWiseFundDeatils, props, maturityValuePopupHanlder]);

  const maturityValuePopupHanlder = useCallback(() => {
    setIsMaturityPopVisible(!isMaturityPopVisible);
  }, [isMaturityPopVisible]);

  const renderResetPopUp = useCallback(() => {
    const Content = () => (
      <View>
        <View style={styles.resetBody}>
          <Text style={styles.textWidth}>
            Are you sure you want to reset your strategy to the original?
          </Text>
        </View>
        <View style={styles.resetFooter}>
          <TouchableOpacity
            style={styles.btnBorderBtn}
            onPress={() => setIsResetPopVisible(false)}
          >
            <Text style={styles.btnBorderBtnText}>No</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.btnBorderBtn, styles.bgPrimebtn]}
            onPress={onResetHandler}
          >
            <Text style={[styles.btnBorderBtnText, styles.bgPrimebtnText]}>Yes</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
    return <GenericPopup from="investment" content={<Content />} />;
  }, [onResetHandler]);

  const renderMaturityValuePopup = useCallback(() => {
    const Content = () => (
      <View style={styles.matValueBlock}>
        <View style={styles.matToolBox}>
          <Text>Maturity Value <Text style={{ fontWeight: 'bold' }}>@7.50%</Text></Text>
        </View>
        <View style={styles.matAedText}>
          <Text style={styles.matAedValue}>
            {maturityValue.unit} {maturityValue.value}
          </Text>
          {showInUsd && (
            <Text style={styles.aproxUsd}>
              Approx. USD {FormatUtils.formatter.format(
                maturityValue.id * aedToUSDExchangeRate
              )}
            </Text>
          )}
        </View>
        <TouchableOpacity
          style={styles.matBtn}
          onPress={() => {
            onSubmitHandler();
            return navigation.goBack();
          }}
        >
          <Text style={styles.matBtnText}>Proceed with the new strategy</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={maturityValuePopupHanlder}
          style={styles.matChangeStrategy}
        >
          <Text style={styles.matChangeStrategy}>Change strategy</Text>
        </TouchableOpacity>
      </View>
    );
    return <GenericPopup from="investment" content={<Content />} />;
  }, [maturityValue, showInUsd, onSubmitHandler, props, maturityValuePopupHanlder]);

  const renderTabItem = useCallback(({ item: tab, index }) => {
    return tab.name ? (
      <TouchableOpacity
        key={index}
        style={[
          styles.tabItem,
          selectedTab === index && styles.activeTab,
        ]}
        onPress={() => changeTab(index)}
        activeOpacity={0.7}
      >
        <Text style={[
          styles.tabText,
          selectedTab === index && styles.activeTabText,
        ]}>
          {tab.name}
        </Text>
      </TouchableOpacity>
    ) : null;
  }, [selectedTab, changeTab]);

  const renderContentGroup = useCallback(({ item: group, index }) => {
    return (
      <View key={index} style={styles.quoteTabsGroupContent}>
        <View style={styles.tabTitle}>
          {group.logoUrl ? (
            <View style={styles.flexTitleLogo}>
              <Image
                style={styles.logoImage}
                source={{ uri: group.logoUrl }}
                resizeMode="contain"
              />
            </View>
          ) : null}
          <View style={styles.leftFlexSection}>
            <Text style={styles.groupName}>{group.name}</Text>
            {group.subGroups?.map((subGroup, subIndex) => (
              <View key={subIndex} style={styles.quoteTabContentItems}>
                <Text style={styles.subGroupName}>
                  {subGroup.name && subGroup.name !== '-' ? subGroup.name : ''}
                </Text>
                {subGroup.features?.map((feature, featureIndex) => {
                  const text = (feature.key ? (selectedTabDetail?.name === 'Co-Payments' ? '' : feature.key) : '') +
                    (feature.key && feature.value ? (selectedTabDetail?.name === 'Co-Payments' ? '' : ' : ') : '') +
                    (feature.value ? feature.value : '');

                  return (
                    <Text key={featureIndex} style={styles.featureText}>
                      • {text}
                    </Text>
                  );
                })}
              </View>
            ))}
          </View>
        </View>
      </View>
    );
  }, [selectedTabDetail]);

  useEffect(() => {
    changeStrategyDetails();
  }, [changeStrategyDetails]);

  const selectedTabFunc = useCallback((data, index) => {
    const selectedTabObj = {
      2: renderPlanDetails(data),
      3: renderFundDetails(data),
      1: renderStrategyDetails(data),
    };
    return selectedTabObj[index];
  }, [renderPlanDetails, renderFundDetails, renderStrategyDetails]);

  if (!props.tabs || props.tabs.length === 0) {
    return null;
  }

  return (
    <View style={styles.carPlanTab}>
      {isLoading && <Loader />}
      {isMaturityPopVisible && renderMaturityValuePopup()}
      {isResetPopVisible && renderResetPopUp()}

      {(props.tabs.length === 1 && props.tabs[0].name && props.tabs[0].name !== '') ||
       props.tabs.length > 1 ? (
        <View style={styles.quoteTabs}>
          <FlatList
            data={props.tabs}
            renderItem={renderTabItem}
            keyExtractor={(item, index) => index.toString()}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.tabLink}
          />
        </View>
      ) : null}

      {selectedTabDetail ? (
        <ScrollView
          style={[
            styles.carPlanTabContent,
            selectedTabDetail.id === 1 && styles.investmentContainer,
          ]}
          ref={tabContentRef}
          showsVerticalScrollIndicator={false}
        >
          {props.tncDocUrl ? (
            <TouchableOpacity
              style={styles.policyWording}
              onPress={() => Linking.openURL(props.tncDocUrl)}
            >
              <Text style={styles.policyWordingText}>📄 Policy Wording</Text>
            </TouchableOpacity>
          ) : null}

          {props.countryProductId === 4 && selectedTabDetail &&
            selectedTabFunc?.(selectedTabDetail, selectedTabDetail.id)}

          {selectedTabDetail.content
            ? props.countryProductId === 4
              ? null
              : <FlatList
                  data={selectedTabDetail.content}
                  renderItem={renderContentGroup}
                  keyExtractor={(item, index) => index.toString()}
                  showsVerticalScrollIndicator={false}
                  scrollEnabled={false}
                />
            : props.countryProductId === 4
            ? props.providerId === 4 && (
                <NetworkDetails
                  key="network-details"
                  planId={props.planId}
                  enquiry={props.enquiry}
                  networkHospitalUrl={props.networkHospitalUrl}
                  subTpaId={props.subTpaId}
                />
              )
            : null}
        </ScrollView>
      ) : null}
    </View>
  );
});

export default Details;
