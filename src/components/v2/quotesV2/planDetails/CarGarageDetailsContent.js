import {View, Text, TouchableOpacity, Image, Linking} from 'react-native';
import React, {useEffect, useMemo, useState} from 'react';
import DropDownContainer from '../../quetionContainer/DropDownContainer';
import Configs from '../../../../api/Configs';
import SearchInput from '../../quetionContainer/queTypes/searchInput/SearchInput';
import {
  generateFilteredGarageListPdf,
  generateFilteredNetworkListPdf,
  getGarageList,
} from './api/palnDetailsApiCall';
import {useIsFocused} from '@react-navigation/native';
import {useSelector} from 'react-redux';
import {SvgUri} from 'react-native-svg';
import createStyles from './style';
import Strings from '../../../../utilities/Strings';
import getColors from '../../../../utilities/Color';
import Icons from '../../../../utilities/IconsV2';
import {CdnUrl} from '../../../../api/Configs';

let cityField = {
  fieldId: 'city',
  trackingId: 'city',
  fieldType: 'dropdown',
  label: 'City',
  info: 'City',
  attributes: {
    placeholder: 'Select City',
    notFormMember: false,
    required: false,
    defaultError: 'City is not required',
  },
  isSearchable: true,
  fetch: true,
  validations: [],
  constraints: null,
  fetchOptions: {
    url: `${Configs.BASE_URL}/user/cities`,
    param: null,
    idKey: 'id',
    valueKey: 'name',
    async: false,
  },
};
let garageField = {
  fieldId: 'garage',
  trackingId: 'maritalStatus',
  fieldType: 'dropdown',
  label: 'Garage Name',
  info: 'Garage Name',
  attributes: {
    placeholder: 'Select Garage',
    notFormMember: false,
    required: false,
    defaultError: 'Garage status is not required',
  },
  isSearchable: true,
  fetch: true,
  validations: [],
  constraints: null,
  fetchOptions: {
    url: `${Configs.BASE_URL}/car/garages/:providerId/:cityId`,
    param: null,
    idKey: 'id',
    valueKey: 'name',
    async: false,
  },
  values: [
    {
      id: 2164,
      name: 'K.M GARAGE',
    },
    {
      id: 2165,
      name: 'GOLDEN WORKSHOP',
    },
    {
      id: 2166,
      name: 'HAMZA GARAGE',
    },
    {
      id: 2167,
      name: 'BOBY AUTO GARAGE',
    },
    {
      id: 2168,
      name: 'AUTOZONE GARAGE',
    },
    {
      id: 2169,
      name: 'ROYAL TRUCKS GARAGE',
    },
    {
      id: 2170,
      name: 'ADVANCE AUTO REPAIRING SERVICES LLC',
    },
    {
      id: 2171,
      name: 'ROYAL CARS GARAGE',
    },
    {
      id: 2172,
      name: 'BAJAJ SERVICE STATION, DAG (FOR BIKES ONLY)',
    },
    {
      id: 2173,
      name: 'SAMRA AUTO GARAGE',
    },
    {
      id: 2174,
      name: 'HATTA AUTO GARAGE',
    },
    {
      id: 2175,
      name: 'BIN SANDAL MECH STH',
    },
    {
      id: 2176,
      name: 'AL AMANA',
    },
    {
      id: 2177,
      name: 'AL HAMADI AUTO',
    },
    {
      id: 2178,
      name: 'RALI GARAGE',
    },
    {
      id: 2179,
      name: 'OSCAR GARAGE',
    },
    {
      id: 2180,
      name: 'AL SHAJI AUTO REPAIR',
    },
    {
      id: 2181,
      name: 'BRIGHT MOON WORKSHOP',
    },
    {
      id: 2182,
      name: 'AL NAQBI WORKSHOP',
    },
  ],
};
const searchField = {
  fieldId: 'searchText',
  fieldType: 'input',
  label: 'Search',
  info: 'Search',
  displayFormat: '',
  attributes: {
    keyboardType: 'default',
    required: true,
    disabled: false,
    placeholder: 'Search',
    width: '100%',
    maxlength: 70,
  },
  validations: [],
  constraints: null,
};
const CarGarageDetailsContent = ({
  selectedPlanDetailsQuotes,
  refUrl,
  from = 'quote',
  enquiries,
  ...props
}) => {
  const Colors = getColors();
  const style = useMemo(() => createStyles(), []);
  const [newEnquiries, setNewEnquiries] = useState(null);
  const [tableData, setTableData] = useState(null);
  const [availablePaginationNumber, setAvailablePaginationNumber] = useState(
    [],
  );
  const [currentlySelectedPageNumber, setcurrentlySelectedPageNumber] =
    useState(1);
  const states = useSelector(state => {
    switch (from) {
      case 'My_Account':
        return state.myaccount;
      case 'quote':
        return state.APIWrapperReducer;

      default:
        return state.quetion;
    }
  });
  let maxCount = Math.round(tableData?.totalCount / tableData?.limit);
  let minCount = 1;
  useEffect(() => {
    if (enquiries) {
      let newEnquiries = enquiries.enquiries.find(singleEnquiries => {
        return singleEnquiries.enquiryType == 'PARENT_ENQUIRY';
      });
      setNewEnquiries(newEnquiries);
    }
  }, [enquiries]);

  useEffect(() => {
    if (tableData) {
      let newAvailablePaginationNumberArray = [];

      new Array(Math.round(tableData.totalCount / tableData.limit))
        .fill()
        .map((_, i) => {
          let countNum = i + 1;

          newAvailablePaginationNumberArray.push(countNum);
        });
      setAvailablePaginationNumber(newAvailablePaginationNumberArray);
    }
  }, [tableData]);

  useEffect(() => {
    getGarageListHandler();
  }, [isFocused]);
  useEffect(() => {
    console.log(
      states[cityField.fieldId],
      states[garageField.fieldId],
      states[searchField.fieldId],
      tableData,
    );
    tableData &&
      getGarageListHandler(
        0,
        10,
        newEnquiries?.city?.id,
        states[cityField.fieldId],
        states[garageField.fieldId],
        states[searchField.fieldId],
      );
  }, [
    states[cityField.fieldId],
    states[garageField.fieldId],
    states[searchField.fieldId],
  ]);

  const isFocused = useIsFocused();
  const getGarageListHandler = (
    skip = 0,
    limit = 10,
    cityId = null,
    city = null,
    garage = null,
    searchText = null,
  ) => {
    console.warn(cityId);
    getGarageList(
      {
        skip,
        limit,
        cityId,
        planId: selectedPlanDetailsQuotes.planId,
        city,
        garage,
        searchText,
      },
      refUrl,
    )
      .then(res => {
        console.log(res);
        setTableData(res);
      })
      .catch(err => {
        console.log(err, 'error ');
      });
  };
  const onViewNetworkHospitalHandler = url => {
    Linking.canOpenURL(url)
      .then(res => {
        Linking.openURL(url);
      })
      .catch(err => {
        console.log(
          err,
          'Error at HealthPlanDetailsContent.js onViewNetworkHospitalHandler',
        );
      });
  };
  const onDownloadPdfHandler = () => {
    let newEnquiries = enquiries?.enquiries?.find(singleEnquiries => {
      return singleEnquiries?.enquiryType == 'PARENT_ENQUIRY';
    });

    let body = null;
    if (newEnquiries) {
      body = {
        planId: selectedPlanDetailsQuotes.planId,
        enquiryId: newEnquiries.enquiryId,
        ...(newEnquiries?.city?.id && {cityId: newEnquiries?.city?.id}),
        ...(states[cityField.fieldId] && {city: states[cityField.fieldId]}),
        ...(states[garageField.fieldId] && {
          garageId: states[garageField.fieldId],
        }),
        ...(states[searchField.fieldId] && {
          searchText: states[searchField.fieldId],
        }),
      };
    }
    if (body) {
      generateFilteredGarageListPdf(body, refUrl)
        .then(res => {
          res?.signedUrl && onViewNetworkHospitalHandler(res.signedUrl);
        })
        .catch(err => {
          console.log(
            err,
            'Error at HealthPlanDetailsContent.js onDownloadPdfHandler',
          );
        });
    }
  };
  return (
    <View>
      {selectedPlanDetailsQuotes.garageListUrl && (
        <View style={style.networkListContainer}>
          <TouchableOpacity
            onPress={() => {
              onViewNetworkHospitalHandler(
                selectedPlanDetailsQuotes.garageListUrl,
              );
            }}
            style={style.networkListSubContainer}>
            <View>
              <SvgUri
                {...style.networkListIcon}
                uri={`${CdnUrl()}/quote/new/src/assets/images/pdf-icon.svg`}
              />
            </View>
            <View>
              <Text style={style.networkListText}>
                {Strings.VIEW_GARAGE_LIST}
              </Text>
            </View>
          </TouchableOpacity>
        </View>
      )}
      <View style={{flexDirection: 'row', justifyContent: 'space-between'}}>
        <View style={{width: '45%'}}>
          <DropDownContainer
            placeholder={cityField.attributes.placeholder}
            title={cityField.label}
            field={cityField}
            from={'quote'}
          />
        </View>
        <View style={{width: '45%'}}>
          <DropDownContainer
            placeholder={garageField.attributes.placeholder}
            title={garageField.label}
            field={garageField}
            from={'quote'}
          />
        </View>
      </View>
      <View style={{marginVertical: '2.5%'}}>
        <SearchInput
          from={'quote'}
          type={'text'}
          title={searchField.label}
          field={searchField}
          placeholder={searchField.attributes.placeholder}
        />
      </View>
      <View>
        <Text style={style.text7}>{Strings.GARAGE_LIST_TEXT}</Text>
      </View>
      <TouchableOpacity
        onPress={() => {
          onDownloadPdfHandler();
        }}
        style={style.downloadPdfContainer}>
        <Image style={style.networkListIcon} source={Icons.IC_DOWNLOAD} />
        <Text style={style.text8}>{Strings.DOWNLOAD_PDF}</Text>
      </TouchableOpacity>
      <View>
        <View
          style={{
            justifyContent: 'center',
            alignItems: 'center',
            marginVertical: '2.5%',
          }}>
          {tableData?.items?.length > 0 && (
            <View style={style.tableRow}>
              <View style={style.tableHeader}>
                <Text style={style.textRow}>{Strings.GARAGE_NAME}</Text>
              </View>
              <View style={style.tableHeader}>
                <Text style={style.textRow}>{Strings.CITY_AREA}</Text>
              </View>
              <View style={style.tableHeader}>
                <Text style={style.textRow}>{Strings.GARAGE_ADDRESS}</Text>
              </View>
            </View>
          )}
          {tableData &&
            tableData.items.map((row, i) => {
              return (
                <View
                  style={[
                    style.tableRow,
                    {
                      borderTopWidth: 0,
                      borderTopRightRadius: 0,
                      borderTopLeftRadius: 0,
                      backgroundColor:
                        i % 2 == 0 ? Colors.WHITE : Colors.LIGHT_GRAY,
                    },
                  ]}>
                  <View style={style.tableColum}>
                    <Text
                      style={{
                        fontSize: 12,
                        color: Colors.V2_Text,
                        fontWeight: '400',
                      }}
                      numberOfLines={2}>
                      {row.garageName}
                    </Text>
                  </View>
                  <View style={style.tableColum}>
                    <Text
                      style={{
                        fontSize: 12,
                        color: Colors.V2_Text,
                        fontWeight: '400',
                      }}
                      numberOfLines={2}>
                      {row.cityName}
                    </Text>
                  </View>
                  <View style={style.tableColum}>
                    <Text
                      style={{
                        fontSize: 12,
                        color: Colors.V2_Text,
                        fontWeight: '400',
                      }}>
                      {row.contactPerson} {row.address} {row.area}{' '}
                      {row.cityName} {row.landlineNumber} {row.phoneNumber}
                    </Text>
                  </View>
                </View>
              );
            })}
        </View>
        {tableData && (
          <View style={style.tablePaginationContainer}>
            {tableData.hasPrev && (
              <TouchableOpacity
                onPress={() => {
                  let countNum =
                    tableData.skip - 10 > 10 ? tableData.skip - 10 : 0;
                  getGarageListHandler(
                    countNum,
                    10,
                    newEnquiries?.city?.id,
                    states[cityField.fieldId],
                    states[garageField.fieldId],
                    states[searchField.fieldId],
                  );
                }}>
                <Text style={style.tablePaginationNumber}>{Strings.PREV}</Text>
              </TouchableOpacity>
            )}
            {tableData.hasPrev && availablePaginationNumber[0] !== minCount && (
              <TouchableOpacity
                onPress={() => {
                  let countNum = (availablePaginationNumber[0] - 6) * 10;
                  getGarageListHandler(countNum, 10, newEnquiries?.city?.id);
                }}>
                <Text style={style.tablePaginationNumber}>« </Text>
              </TouchableOpacity>
            )}
            {availablePaginationNumber.map((number, i) => {
              return (
                <TouchableOpacity
                  onPress={() => {
                    getGarageListHandler(
                      (number - 1) * 10,
                      10,
                      newEnquiries?.city?.id,
                      states[cityField.fieldId],
                      states[garageField.fieldId],
                      states[searchField.fieldId],
                    );
                    setcurrentlySelectedPageNumber(number);
                  }}
                  key={number}>
                  <Text
                    style={[
                      style.tablePaginationNumber,
                      currentlySelectedPageNumber == number && {
                        color: Colors.V2_Text,
                      },
                    ]}>
                    {number}{' '}
                  </Text>
                </TouchableOpacity>
              );
            })}

            {tableData.hasNext &&
              availablePaginationNumber[
                availablePaginationNumber.length - 1
              ] !== maxCount && (
                <TouchableOpacity
                  onPress={() => {
                    let countNum =
                      availablePaginationNumber[
                        availablePaginationNumber.length - 1
                      ] * 10;
                    getGarageListHandler(
                      countNum,
                      10,
                      newEnquiries?.city?.id,
                      states[cityField.fieldId],
                      states[garageField.fieldId],
                      states[searchField.fieldId],
                    );
                  }}>
                  <Text style={style.tablePaginationNumber}> »</Text>
                </TouchableOpacity>
              )}
            {tableData.hasNext && (
              <TouchableOpacity
                onPress={() => {
                  console.warn(
                    Math.round(tableData.skip + 10),
                    Math.round(tableData.itemCount),
                  );
                  let countNum =
                    Math.round(tableData.skip + 10) <=
                    Math.round(tableData.itemCount)
                      ? tableData.skip + 10
                      : tableData.skip;
                  getGarageListHandler(
                    countNum,
                    10,
                    newEnquiries?.city?.id,
                    states[cityField.fieldId],
                    states[garageField.fieldId],
                    states[searchField.fieldId],
                  );
                }}>
                <Text style={style.tablePaginationNumber}>{Strings.NEXT}</Text>
              </TouchableOpacity>
            )}
          </View>
        )}
      </View>
    </View>
  );
};

export default CarGarageDetailsContent;
