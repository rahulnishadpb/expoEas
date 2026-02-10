import {
  BackHandler,
  Linking,
  Modal,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {
  JourneyThankyouInsuranceTitle,
  ProductToURLMapping,
} from '../../../utilities/Constants';
import {Enquiries_Url} from '../../../utilities/Url';
import React, {useEffect, useMemo, useState} from 'react';
import {fetchEnquiries, fetchQuotes} from '../../../../Actions';
import {
  getComaprisonDetails,
  getComaprisonEmailDownload,
  userComaprisonDetails,
} from './api/comparsionApiCall';
import {useDispatch, useSelector} from 'react-redux';
import {useIsFocused, useNavigation} from '@react-navigation/native';
import CompareCard from './CompareCard';
import CompareCard2 from './CompareCard2';
import ComparePopup from '../quotesV2/comparepopup/ComparePopup';
import Configs from '../../../api/Configs';
import CustomImage from '../../../common/v2/fields/customImage/CustomImage';
import IntialHeader from '../header/IntialHeader';
import createStyles from './style';
import getColors from '../../../utilities/Color';
import Loader from '../../../common/v2/loader/Loader';
import RouteKeys from '../../../utilities/keys/RouteKeys';

let carSequenceDataTableObj = {
  0: {
    key: 'quotesBasicData',
    label: '',
  },
  1: {
    key: 'featuresAndBenifits',
    label: 'Features And Benefits',
  },
  2: {
    key: 'addonsDetails',
    label: 'Additional Cover',
  },
};
let healthSequenceDataTableObj = {
  0: {
    key: 'allPlansData',
    label: '',
  },
  1: {
    key: 'networkHospitalDetails',
    label: 'Top Hospital Comparison',
  },
};
const supportedOrientations = [
  'portrait',
  'portrait-upside-down',
  'landscape',
  'landscape-left',
  'landscape-right',
];
const ComparsionDetails = ({route, ...props}) => {
  const style = useMemo(() => createStyles(), []);
  let countryProductId = route.params.countryProductId;
  let refUrl = route.params.refUrl;
  let enquiryId = route.params.enquiryId;
  const navigator = useNavigation();

  const [quotes, setQuotes] = useState(null);
  const [enquiries, setEnquiries] = useState(null);
  const [tableData, setTableData] = useState({});
  const [carTableData, setCarTableData] = useState({});
  const [headers, setHeaders] = useState([]);
  const [isEmailSent, setIsEmailSent] = useState(false);
  const [emailSuccessMsg, setEmailSuccessMsg] = useState('');
  const [isComparePopVisible, setIsComparePopVisible] = useState(false);
  const [compareQuotesArray, setCompareQuotesArray] = useState([]);
  const [newRefferalUrl, setNewRefferalUrl] = useState(null);
  const [isLoader, setIsLoader] = useState(false);
  const Colors = getColors();
  const isFocused = useIsFocused();
  const dispatch = useDispatch();
  const onisEmailSentHandler = isEmail => {
    setIsLoader(true);
    isEmail != -1 &&
      enquiries &&
      getComaprisonEmailDownload(
        enquiries?.[0]?.emailComparison,
        {isEmail},
        newRefferalUrl,
        enquiryId,
      )
        .then(res => {
          setIsLoader(false);

          if (!isEmail) {
            setIsEmailSent(true);
            setEmailSuccessMsg(res.message);
            setTimeout(() => {
              setIsEmailSent(false);
            }, 3000);
            Linking.openURL(res.planComparisonPdf.signedUrl);
          } else {
            setIsEmailSent(true);

            if (isEmail == 1) {
              setEmailSuccessMsg('Email sent successfully');
            } else {
              setEmailSuccessMsg('Comparison successfully shared on whatsapp');
            }
            setTimeout(() => {
              setIsEmailSent(false);
            }, 3000);
          }
        })
        .catch(err => {
          setIsLoader(false);
          return err;
        });
  };

  const compareNowPopUpHandler = () => {
    setIsComparePopVisible(!isComparePopVisible);
  };

  const globalState = useSelector(state => state.APIWrapperReducer);
  useEffect(() => {
    setCompareQuotesArray(route?.params?.compareQuotesArray);
  }, [route?.params?.compareQuotesArray]);
  useEffect(() => {
    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      onBackPressHandler,
    );
    return () => backHandler.remove();
  }, [isFocused]);

  useEffect(() => {
    if (countryProductId !== 17) {
      let newRefferal_Url =
        Configs.BASE_URL +
        '/' +
        ProductToURLMapping[countryProductId] +
        '/comparison/' +
        enquiryId;
      setNewRefferalUrl(newRefferal_Url);
    }
  }, [countryProductId]);
  useEffect(() => {
    if (globalState?.enquiries?.enquiries) {
      setEnquiries(globalState.enquiries.enquiries);
    }
  }, [globalState?.enquiries?.enquiries]);
  useEffect(() => {
    if (compareQuotesArray.length) {
      onViewHandler(compareQuotesArray);
    }
  }, [compareQuotesArray.length]);

  useEffect(() => {
    if (countryProductId != 1 && countryProductId != 3 && globalState.quotes) {
      compareQuotesArray &&
        compareQuotesArray.length > 0 &&
        setQuotes(globalState.quotes);
      let tabularDataHeaderColum = [];
      let tabularData = {};
      let data =
        (!globalState.isLoading &&
          globalState.quotes &&
          globalState.quotes.length > 0 &&
          globalState.quotes) ||
        [];

      data.map(quote => {
        return quote.quotes
          .filter(singleQuote => {
            if (
              compareQuotesArray.find(item => {
                return item.planId == singleQuote.planId;
              })
            ) {
              return singleQuote;
            }
          })
          .map(singleQuote => {
            return singleQuote.tabs.map(tab => {
              return (
                tab.id !== 3 &&
                tab.content.map(singleContent => {
                  return singleContent.subGroups.map(subGroup => {
                    if (subGroup?.name?.trim()) {
                      !tabularDataHeaderColum.includes(subGroup.name) &&
                        tabularDataHeaderColum.push(subGroup.name.trim());
                    } else {
                      subGroup.features.map(feature => {
                        !tabularDataHeaderColum.includes(feature.key) &&
                          tabularDataHeaderColum.push(feature.key);
                      });
                    }
                  });
                })
              );
            });
          });
      });

      tabularDataHeaderColum.map(singletTempHeader => {
        data.map(quote => {
          return quote.quotes
            .filter(singleQuote => {
              if (
                compareQuotesArray.find(item => {
                  return item.planId == singleQuote.planId;
                })
              ) {
                return singleQuote;
              }
            })
            .map(singleQuote => {
              let isValuePresent = false;

              singleQuote.tabs.map(tab => {
                return (
                  tab.id !== 3 &&
                  tab.content.map(singleContent => {
                    return (
                      singleContent.id != 3 &&
                      singleContent.subGroups.map(subGroup => {
                        if (
                          subGroup.name.trim() &&
                          singletTempHeader == subGroup.name.trim()
                        ) {
                          isValuePresent = true;
                          if (tabularData[singletTempHeader]) {
                            return tabularData[singletTempHeader].push(
                              subGroup.features,
                            );
                          } else {
                            return (tabularData[singletTempHeader] = [
                              subGroup.features,
                            ]);
                          }
                        } else {
                          subGroup.features.map(feature => {
                            if (singletTempHeader == feature.key) {
                              isValuePresent = true;

                              if (tabularData[singletTempHeader]) {
                                return tabularData[singletTempHeader].push(
                                  feature.value,
                                );
                              } else {
                                return (tabularData[singletTempHeader] = [
                                  feature.value,
                                ]);
                              }
                            }
                          });
                        }
                      })
                    );
                  })
                );
              });
              if (!isValuePresent) {
                if (tabularData[singletTempHeader]) {
                  tabularData[singletTempHeader].push('Not Available');
                } else {
                  tabularData[singletTempHeader] = ['Not Available'];
                }
              }
            });
        });
      });

      setTableData(tabularData);
      setHeaders(tabularDataHeaderColum);
    } else if (globalState.retry == false && globalState.quotes) {
      //  logic for car comparision details
      setQuotes(globalState.quotes);
      // compareQuotesArray.length &&  getComaprisonDetailsHandler();
    }
  }, [compareQuotesArray.length, countryProductId, globalState.quotes]);

  const getComaprisonDetailsHandler = async () => {
    setIsLoader(true);
    try {
      let params = null;

      switch (countryProductId) {
        case 1:
          params = {
            enquiryId: enquiryId,
            planIds: [
              ...compareQuotesArray.map(compareQuote => compareQuote.planId),
            ],
          };
          break;
        case 3:
          params = {
            city: 1,
            enquiryId: enquiryId,
            planData: [
              ...compareQuotesArray.map(compareQuote => ({
                copaymentGroupId: compareQuote.copaymentGroupId,
                planId: compareQuote.planId,
                subTpaId: compareQuote.subTpaId,
              })),
            ],
          };
          break;

        default:
          params = {
            enquiryId: enquiryId,
            planIds: [
              ...compareQuotesArray.map(compareQuote => compareQuote.planId),
            ],
          };
          break;
      }

      const data = await getComaprisonDetails(
        params,
        countryProductId,
        newRefferalUrl,
      );
      if (data) {
        'data' in data ? setCarTableData(data.data) : setCarTableData(data);
        setIsLoader(false);
      }
    } catch (error) {
      setIsLoader(false);
      console.log(error, 'error');
    }
  };
  const Cell3 = ({singleData}) => {
    if (typeof singleData == 'string') {
      return (
        <View style={style.tableDataContainer3}>
          <View key={singleData} style={style.cell3Section}>
            <Text
              style={{
                textAlign: 'center',
                fontSize: 12,
                color:
                  singleData == 'Yes'
                    ? Colors.GREEN
                    : singleData == 'Not Available'
                    ? Colors.RED
                    : Colors.V2_Text,
              }}>
              {singleData == 'Yes'
                ? '✓'
                : singleData == 'Not Available'
                ? '❌'
                : `${singleData}`}
            </Text>
          </View>
        </View>
      );
    } else if (Array.isArray(singleData)) {
      return (
        <View style={style.tableDataContainer3}>
          {singleData?.map((feature, i) => {
            return (
              <View key={feature.value + i} style={style.cell3Section}>
                <Text
                  style={{
                    textAlign: 'center',
                    fontSize: 12,
                    color:
                      feature.value == 'Yes' ? Colors.GREEN : Colors.V2_Text,
                  }}>
                  {feature.value == 'Yes'
                    ? '✓'
                    : `${feature.key ? feature.key : ''} ${feature.value}`}
                </Text>
              </View>
            );
          })}
        </View>
      );
    }
  };
  const Cell2 = () => {
    return (
      <View style={style.tableDataContainer3}>
        <Text
          style={{
            textAlign: 'center',
            fontSize: 16,
            color: Colors.V2_Text,
          }}>
          -
        </Text>
      </View>
    );
  };

  const Cell1 = ({header}) => {
    return (
      <View style={style.tableDataContainer1}>
        <Text style={style.headerText1}>{header}</Text>
      </View>
    );
  };
  const onViewHandler = selectedCompareQuotes => {
    let indevToKeyMap = {
      0: 'planOne',
      1: 'planTwo',
      2: 'planThree',
      3: 'planFour',
      4: 'planFive',
    };

    let indevToKeyMapPlanSubVariant = {
      0: 'planSubVariantOne',
      1: 'planSubVariantTwo',
      2: 'planSubVariantThree',
      3: 'planSubVariantFour',
      4: 'planSubVariantFive',
    };
    let indevToKeyMapPlanVariant = {
      0: 'planVariantOne',
      1: 'planVariantTwo',
      2: 'planVariantThree',
      3: 'planVariantFour',
      4: 'planVariantFive',
    };
    let params = {
      enquiryId: route.params.enquiryId,
      comparisonDetails: [
        {
          profileId: 0,
        },
      ],
    };
    selectedCompareQuotes.map((selectedCompareQuotes, i) => {
      params.comparisonDetails[0][indevToKeyMap[i]] =
        selectedCompareQuotes.planId;
      if (countryProductId == 3) {
        params.comparisonDetails[0][indevToKeyMapPlanSubVariant[i]] =
          selectedCompareQuotes.subTpaId;
        params.comparisonDetails[0][indevToKeyMapPlanVariant[i]] =
          selectedCompareQuotes.copaymentGroupId;
      }
    });

    userComaprisonDetails(params, countryProductId, refUrl)
      .then(res => {
        let quoteParams = {
          enquiryId: route.params.enquiryId,
        };
        let enquiriesParams = {
          enquiryIds: [route.params.enquiryId],
        };

        dispatch(
          fetchEnquiries({
            method: 'POST',
            url: Enquiries_Url,
            refUrl: newRefferalUrl,
            params: enquiriesParams,
            countryProductId,
          }),
        );
        dispatch(
          fetchQuotes({quoteParams, countryProductId, refUrl: newRefferalUrl}),
        );

        if (countryProductId == 1 || countryProductId == 3) {
          getComaprisonDetailsHandler();
        }

        setIsComparePopVisible(false);
        setCompareQuotesArray(selectedCompareQuotes);
      })
      .catch(err => {
        setIsComparePopVisible(false);
        console.log(err, 'error');
      });
  };
  if (isComparePopVisible) {
    let newCompareQuotesArray = [];

    quotes?.map(item => {
      newCompareQuotesArray.push(...item.quotes);
    });

    return (
      <SafeAreaView style={{flex: 1}}>
        <Modal
          supportedOrientations={supportedOrientations}
          animatedType="slide"
          transparent={false}
          visible={true}>
          <SafeAreaView style={{flex: 1, backgroundColor: Colors.WHITE}}>
            <ComparePopup
              isCircularCheckBox={true}
              isRemovable={false}
              compareQuotesArray={compareQuotesArray}
              popupscreen="comparePopup"
              onViewHandler={onViewHandler}
              quotes={newCompareQuotesArray}
              onClosePress={compareNowPopUpHandler}
              setCompareQuotesArray={setCompareQuotesArray}
              orientation={globalState.orientation}
              isVisible={isComparePopVisible}
            />
          </SafeAreaView>
        </Modal>
      </SafeAreaView>
    );
  }
  const onRemoveCardHandler = planId => {
    let newCompareQuotesArray = [...compareQuotesArray];
    newCompareQuotesArray = newCompareQuotesArray.filter(
      singleQuote => singleQuote.planId != planId,
    );
    setCompareQuotesArray(newCompareQuotesArray);
  };
  const RenderEmailDownload = () => {
    let data = [
      {
        name: 'Email',
        id: 1,
        url: 'https://cdn.policybazaar.ae/pbuae/images/icon-vehcile.svg',
      },
      {
        name: 'Download',
        id: 0,
        url: 'https://cdn.policybazaar.ae/pbuae/images/icon-download.png',
      },
    ];
    if (countryProductId == 1) {
      data = [
        // {
        //   name: 'Vehicle Details',
        //   id: -1,
        //   url: 'https://cdn.policybazaar.ae/pbuae/images/icon-vehcile.svg',
        // },
        {
          name: 'Email',
          id: 1,
          url: 'https://cdn.policybazaar.ae/pbuae/images/icon-mail.png',
        },
        {
          name: 'Download',
          id: 0,
          url: 'https://cdn.policybazaar.ae/pbuae/images/icon-download.png',
        },
        {
          name: 'Share',
          id: 2,
          url: 'https://cdn.policybazaar.ae/pbuae/images/icon-share.svg',
        },
      ];
    }
    if (countryProductId == 3) {
      data = [
        // {
        //   name: 'Vehicle Details',
        //   id: -1,
        //   url: 'https://cdn.policybazaar.ae/pbuae/images/icon-vehcile.svg',
        // },
        {
          name: 'Email',
          id: 1,
          url: 'https://cdn.policybazaar.ae/pbuae/images/icon-mail.png',
        },
        {
          name: 'Download',
          id: 0,
          url: 'https://cdn.policybazaar.ae/pbuae/images/icon-download.png',
        },
        {
          name: 'Share',
          id: 2,
          url: 'https://cdn.policybazaar.ae/pbuae/images/icon-share.svg',
        },
      ];
    }
    if (countryProductId == 2) {
      data = [
        // {
        //   name: 'Vehicle Details',
        //   id: -1,
        //   url: 'https://cdn.policybazaar.ae/pbuae/images/icon-vehcile.svg',
        // },
        {
          name: 'Email',
          id: 1,
          url: 'https://cdn.policybazaar.ae/pbuae/images/icon-mail.png',
        },
      ];
    }
    return (
      <View>
        <View style={style.emaildownloadSection}>
          {data.map(item => {
            return (
              <TouchableOpacity
                key={item.id}
                style={style.emailIcon}
                onPress={() => onisEmailSentHandler(item.id)}>
                <CustomImage
                  style={[style.chevronImg]}
                  resizeMode="contain"
                  source={{uri: item.url}}
                />
                <Text style={style.emailText}>{item.name}</Text>
              </TouchableOpacity>
            );
          })}
        </View>
        {isEmailSent && (
          <View style={style.emailSentSection}>
            <Text style={style.emailSentText}>{emailSuccessMsg}</Text>
          </View>
        )}
      </View>
    );
  };
  const onBackPressHandler = () => {
    navigator.navigate(RouteKeys.QUOTES_V2, {
      compareQuotesArray: compareQuotesArray,
      refUrl,
      countryProductId,
      enquiryId,
    });
  };
  if (countryProductId == 1) {
    console.log(carTableData, 'carTableData');
    return (
      <SafeAreaView style={{flex: 1}}>
        <View style={style.screen}>
          {isLoader && <Loader />}
          <ScrollView
            indicatorStyle={'black'}
            nestedScrollEnabled={true} // Enable nested scrolling for the vertical ScrollView
          >
            <View>
              <IntialHeader
                onBackHandler={() => {
                  onBackPressHandler();
                }}
                adjacentTitle={'Back To Quotes'}
                orientationEnabled={true}
                from="quote"
              />
            </View>
            <View style={style.headerLineSection}>
              <Text style={style.headerTextSection}>
                Your Car Insurance Comparison Table
              </Text>
            </View>
            <RenderEmailDownload />

            <View style={{marginHorizontal: '2.5%'}}>
              <ScrollView
                indicatorStyle={'black'}
                horizontal
                showsHorizontalScrollIndicator={false}
                nestedScrollEnabled={true} // Enable nested scrolling for the vertical ScrollView
              >
                <View>
                  {Object.values(carSequenceDataTableObj).map(value => {
                    return (
                      <View key={value.key}>
                        {value.label && (
                          <View>
                            <Text
                              style={{
                                fontSize: 16,
                                color: Colors.V2_Text,
                                fontWeight: '500',
                                marginVertical: 20,
                              }}>
                              {value.label}
                            </Text>
                          </View>
                        )}
                        {carTableData[value.key]?.map((row, i) => {
                          return (
                            <View key={`row-${value.key}-${i}`}>
                              <View style={{flexDirection: 'row'}}>
                                {row.value ? (
                                  <View style={style.cartableDataContainer}>
                                    <Text style={style.cartableDataText}>
                                      {row.value}
                                    </Text>
                                  </View>
                                ) : (
                                  <View style={style.carContainer}>
                                    <Text style={style.cardCompareText}>
                                      Compare Now{' '}
                                      <Text
                                        style={{
                                          fontWeight: 'bold',
                                          color: Colors.V2_Text,
                                        }}>
                                        Save Big!
                                      </Text>
                                    </Text>
                                  </View>
                                )}
                                {row.type == 'image' ? (
                                  <View style={{flexDirection: 'row'}}>
                                    {row.data.map((item, ind, newArray) => {
                                      if (item.value) {
                                        return (
                                          <CompareCard2
                                            isRemovable={newArray.length > 3}
                                            onClosePress={onRemoveCardHandler}
                                            key={`image-${item.planId || ind}`}
                                            url={item.value}
                                            planId={item.planId}
                                          />
                                        );
                                      } else {
                                        return (
                                          <View key={`add-plan-${ind}`} style={style.carContainer}>
                                            <TouchableOpacity
                                              onPress={() => {
                                                compareNowPopUpHandler();
                                              }}
                                              style={style.plusImgSection1}>
                                              <View
                                                style={style.plusImgSection}>
                                                <Text
                                                  style={style.plusTextSection}>
                                                  +
                                                </Text>
                                              </View>
                                              <Text
                                                style={{color: Colors.BLUE_D1}}>
                                                Add Plan
                                              </Text>
                                            </TouchableOpacity>
                                          </View>
                                        );
                                      }
                                    })}
                                  </View>
                                ) : (
                                  row.data.map((item, index) => {
                                    if (row.type == 'Heading/button') {
                                      return (
                                        <View
                                          key={`heading-${item.planId || index}`}
                                          style={style.cartableDataContainer1}>
                                          {!item.isPriceOnRequest &&
                                            (item.value ? (
                                              <TouchableOpacity
                                                onPress={() => {
                                                  route?.params?.userSelectionHandler?.(
                                                    compareQuotesArray.find(
                                                      singleQuote =>
                                                        singleQuote.planId ==
                                                        item.planId,
                                                    )?.selection,
                                                    compareQuotesArray.find(
                                                      singleQuote =>
                                                        singleQuote.planId ==
                                                        item.planId,
                                                    ),
                                                  );
                                                }}
                                                style={style.premiumContainer1}>
                                                <Text
                                                  style={
                                                    style.premiumTextSection
                                                  }>
                                                  {item.value}
                                                </Text>
                                              </TouchableOpacity>
                                            ) : (
                                              <Text>-</Text>
                                            ))}
                                        </View>
                                      );
                                    } else {
                                      return (
                                        <View
                                          key={`data-${item.planId || index}`}
                                          style={
                                            i % 2 == 0
                                              ? style.cartableDataContainerB1
                                              : style.cartableDataContainer1
                                          }>
                                          {item?.value &&
                                          Array.isArray(item?.value) ? (
                                            item.value.map((singleItem, idx) => {
                                              return (
                                                <View
                                                  key={`value-${idx}`}
                                                  style={
                                                    singleItem.value ==
                                                    'included'
                                                      ? style.includedSection
                                                      : {}
                                                  }>
                                                  <Text
                                                    style={
                                                      style.includedTextSection
                                                    }>
                                                    {singleItem.value}
                                                  </Text>
                                                </View>
                                              );
                                            })
                                          ) : (
                                            <View
                                              style={
                                                item.value == 'included'
                                                  ? style.includedSection
                                                  : {}
                                              }>
                                              <Text
                                                style={
                                                  style.includedTextSection
                                                }>
                                                {item?.value || '-'}
                                              </Text>
                                            </View>
                                          )}
                                        </View>
                                      );
                                    }
                                  })
                                )}
                              </View>
                              {!row.value && row.type == 'image' && (
                                <View style={style.boldborder} />
                              )}
                            </View>
                          );
                        })}
                      </View>
                    );
                  })}
                </View>
              </ScrollView>
            </View>
          </ScrollView>
        </View>
      </SafeAreaView>
    );
  }
  if (countryProductId == 3) {
    return (
      <SafeAreaView style={{flex: 1}}>
        <View style={style.screen}>
          {isLoader && <Loader />}
          <ScrollView
            indicatorStyle={'black'}
            nestedScrollEnabled={true} // Enable nested scrolling for the vertical ScrollView
          >
            <View>
              <IntialHeader
                onBackHandler={() => {
                  onBackPressHandler();
                }}
                adjacentTitle={'Back To Quotes'}
                orientationEnabled={true}
                from="quote"
              />
            </View>
            <View style={style.headerLineSection}>
              <Text style={style.headerTextSection}>
                Your Health Insurance Comparison Table
              </Text>
            </View>
            <RenderEmailDownload />

            <View style={{marginHorizontal: '2.5%'}}>
              <ScrollView
                indicatorStyle={'black'}
                horizontal
                showsHorizontalScrollIndicator={false}
                nestedScrollEnabled={true} // Enable nested scrolling for the vertical ScrollView
              >
                <View>
                  {Object.values(healthSequenceDataTableObj).map(value => {
                    return (
                      <View key={value.key}>
                        {value.label && (
                          <View>
                            <Text
                              style={{
                                fontSize: 16,
                                color: Colors.V2_Text,
                                fontWeight: '500',
                                marginVertical: 20,
                              }}>
                              {value.label}
                            </Text>
                          </View>
                        )}
                        {carTableData[value.key]?.map((row, i) => {
                          return (
                            <View key={`row-${value.key}-${i}`}>
                              <View style={{flexDirection: 'row'}}>
                                {row.value ? (
                                  <View style={style.cartableDataContainer}>
                                    <Text style={style.cartableDataText}>
                                      {row.value}
                                    </Text>
                                  </View>
                                ) : (
                                  <View style={style.carContainer}>
                                    <Text style={style.cardCompareText}>
                                      Compare Now{' '}
                                      <Text style={{fontWeight: 'bold'}}>
                                        Save Big!
                                      </Text>
                                    </Text>
                                  </View>
                                )}
                                {row.type == 'image' ? (
                                  <View style={{flexDirection: 'row'}}>
                                    {row.data.map((item, ind, newArray) => {
                                      if (item.value) {
                                        return (
                                          <CompareCard2
                                            isRemovable={newArray.length > 3}
                                            onClosePress={onRemoveCardHandler}
                                            key={`image-${item.planId || ind}`}
                                            url={item.value}
                                            planId={item.planId}
                                          />
                                        );
                                      } else {
                                        return (
                                          <View key={`add-plan-${ind}`} style={style.carContainer}>
                                            <TouchableOpacity
                                              onPress={() => {
                                                compareNowPopUpHandler();
                                              }}
                                              style={style.plusImgSection1}>
                                              <View
                                                style={style.plusImgSection}>
                                                <Text
                                                  style={style.plusTextSection}>
                                                  +
                                                </Text>
                                              </View>
                                              <Text
                                                style={{color: Colors.BLUE_D1}}>
                                                Add Plan
                                              </Text>
                                            </TouchableOpacity>
                                          </View>
                                        );
                                      }
                                    })}
                                  </View>
                                ) : (
                                  row.data.map((item, index) => {
                                    if (row.type == 'Heading/button') {
                                      return (
                                        <View
                                          key={`heading-${item.planId || index}`}
                                          style={style.cartableDataContainer1}>
                                          {!item.isPriceOnRequest &&
                                            (item.value ? (
                                              <TouchableOpacity
                                                onPress={() => {
                                                  route?.params?.userSelectionHandler?.(
                                                    compareQuotesArray.find(
                                                      singleQuote =>
                                                        singleQuote.planId ==
                                                        item.planId,
                                                    )?.selection,
                                                    compareQuotesArray.find(
                                                      singleQuote =>
                                                        singleQuote.planId ==
                                                        item.planId,
                                                    ),
                                                  );
                                                }}
                                                style={style.premiumContainer1}>
                                                <Text
                                                  style={
                                                    style.premiumTextSection
                                                  }>
                                                  {item.value}
                                                </Text>
                                              </TouchableOpacity>
                                            ) : (
                                              <Text>-</Text>
                                            ))}
                                        </View>
                                      );
                                    } else {
                                      return (
                                        <View
                                          key={`data-${item.planId || index}`}
                                          style={
                                            i % 2 == 0
                                              ? style.cartableDataContainerB1
                                              : style.cartableDataContainer1
                                          }>
                                          {item?.value &&
                                          Array.isArray(item?.value) ? (
                                            item.value.map((singleItem, idx) => {
                                              return (
                                                <View
                                                  key={`value-${idx}`}
                                                  style={
                                                    singleItem.value ==
                                                    'included'
                                                      ? style.includedSection
                                                      : {}
                                                  }>
                                                  <Text
                                                    style={[
                                                      style.includedTextSection,
                                                      {
                                                        color:
                                                          singleItem?.value?.toLowerCase?.() ==
                                                          'yes'
                                                            ? Colors.GREEN
                                                            : singleItem.value ==
                                                                'not available' ||
                                                              singleItem.value ==
                                                                'no'
                                                            ? Colors.RED
                                                            : Colors.V2_Text,
                                                        fontSize:
                                                          singleItem?.value?.toLowerCase?.() ==
                                                          'yes'
                                                            ? 21
                                                            : 12,
                                                        fontWeight:
                                                          singleItem?.value?.toLowerCase?.() ==
                                                          'yes'
                                                            ? '700'
                                                            : '400',
                                                      },
                                                    ]}>
                                                    {singleItem?.value?.toLowerCase?.() ==
                                                    'yes'
                                                      ? '✓'
                                                      : singleItem?.value ==
                                                          'not available' ||
                                                        singleItem?.value ==
                                                          'no'
                                                      ? '❌'
                                                      : `${
                                                          singleItem?.value ||
                                                          '-'
                                                        }`}
                                                  </Text>
                                                </View>
                                              );
                                            })
                                          ) : (
                                            <View
                                              style={
                                                item.value == 'included'
                                                  ? style.includedSection
                                                  : {}
                                              }>
                                              <Text
                                                style={[
                                                  style.includedTextSection,
                                                  {
                                                    color:
                                                      item?.value?.toLowerCase?.() ==
                                                      'yes'
                                                        ? Colors.GREEN
                                                        : item?.value ==
                                                            'not available' ||
                                                          item?.value == 'no'
                                                        ? Colors.RED
                                                        : Colors.V2_Text,
                                                    fontSize:
                                                      item?.value?.toLowerCase?.() ==
                                                      'yes'
                                                        ? 21
                                                        : 12,
                                                    fontWeight:
                                                      item?.value?.toLowerCase?.() ==
                                                      'yes'
                                                        ? '700'
                                                        : '400',
                                                  },
                                                ]}>
                                                {item?.value?.toLowerCase?.() ==
                                                'yes'
                                                  ? '✓'
                                                  : item?.value ==
                                                      'not available' ||
                                                    item?.value == 'no'
                                                  ? '❌'
                                                  : `${item?.value || '-'}`}
                                              </Text>
                                            </View>
                                          )}
                                        </View>
                                      );
                                    }
                                  })
                                )}
                              </View>
                              {!row.value && row.type == 'image' && (
                                <View style={style.boldborder} />
                              )}
                            </View>
                          );
                        })}
                      </View>
                    );
                  })}
                </View>
              </ScrollView>
            </View>
          </ScrollView>
        </View>
      </SafeAreaView>
    );
  }
  return (
    <SafeAreaView style={{flex: 1}}>
      <View style={style.screen}>
        <ScrollView
          indicatorStyle={'black'}
          nestedScrollEnabled={true} // Enable nested scrolling for the vertical ScrollView
        >
          <View>
            <IntialHeader
              onBackHandler={() => {
                onBackPressHandler();
              }}
              adjacentTitle={'Back To Quotes'}
              orientationEnabled={true}
              from="quote"
            />
          </View>
          <View style={style.headerLineSection}>
            <Text style={style.headerTextSection}>
              Your {JourneyThankyouInsuranceTitle[countryProductId]} Comparison
              Table
            </Text>
          </View>
          <RenderEmailDownload />
          {isLoader && <Loader />}
          <View style={{marginHorizontal: '2.5%'}}>
            <ScrollView
              indicatorStyle={'black'}
              horizontal
              showsHorizontalScrollIndicator={false}
              nestedScrollEnabled={true} // Enable nested scrolling for the vertical ScrollView
            >
              <View>
                {/* card section */}
                <View style={{flexDirection: 'row'}}>
                  <View style={style.cardCompareSection}>
                    <Text style={style.cardCompareText}>
                      Compare Now{' '}
                      <Text style={{fontWeight: 'bold'}}>Save Big!</Text>
                    </Text>
                  </View>
                  <View style={{flexDirection: 'row', marginVertical: '2.5%'}}>
                    {compareQuotesArray &&
                      compareQuotesArray.map((singleQuotes, i, newArray) => {
                        let isPriceOnRequestButtonVisible =
                          !!singleQuotes?.referral?.isReferral;
                        if (countryProductId == 5) {
                          let showPriceOnRequest =
                            singleQuotes?.referral?.isReferral == 1 ||
                            singleQuotes?.showPriceOnRequest == 1;
                          isPriceOnRequestButtonVisible = showPriceOnRequest;
                        }
                        return (
                          <View
                            key={singleQuotes.planId}
                            style={{marginHorizontal: 5}}>
                            <CompareCard
                              isRemovable={newArray.length > 2}
                              onClosePress={onRemoveCardHandler}
                              key={JSON.stringify(singleQuotes) + i}
                              screen="compareDetail"
                              singleQuotes={singleQuotes}
                              isPayButtonVisible={
                                !isPriceOnRequestButtonVisible
                              }
                              isPriceOnRequestButtonVisible={
                                isPriceOnRequestButtonVisible
                              }
                              userSelectionHandler={
                                route?.params?.userSelectionHandler
                              }
                            />
                          </View>
                        );
                      })}

                    {compareQuotesArray && compareQuotesArray.length < 5 && (
                      <TouchableOpacity
                        style={style.addPlanContainer}
                        onPress={() => {
                          compareNowPopUpHandler();
                        }}>
                        <View style={style.plusImgSection}>
                          <Text style={style.plusTextSection}>+</Text>
                        </View>
                        <Text style={style.addPlanText}>Add Plan</Text>
                      </TouchableOpacity>
                    )}
                  </View>
                </View>
                <View>
                  <View style={{flex: 1}}>
                    {headers &&
                      headers.length > 0 &&
                      headers.map((header, i) => {
                        return (
                          <View key={header} style={{flexDirection: 'row'}}>
                            <Cell1 header={header} />
                            <View style={{flexDirection: 'row'}}>
                              {tableData[header]?.map((singleData, i) => {
                                return (
                                  <Cell3
                                    key={`${header}-${i}`}
                                    singleData={singleData}
                                  />
                                );
                              })}
                            </View>
                            {tableData[header]?.length < 5 && <Cell2 />}
                          </View>
                        );
                      })}
                  </View>
                </View>
              </View>
            </ScrollView>
          </View>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
};
export default ComparsionDetails;
