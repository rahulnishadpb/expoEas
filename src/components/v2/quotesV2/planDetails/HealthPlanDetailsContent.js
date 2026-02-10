import {View, Text, TouchableOpacity, Image, Linking} from 'react-native';
import React, {useEffect, useMemo, useState} from 'react';
import DropDownContainer from '../../quetionContainer/DropDownContainer';
import Configs, { CdnUrl } from '../../../../api/Configs';
import SearchInput from '../../quetionContainer/queTypes/searchInput/SearchInput';
import {
  generateFilteredNetworkListPdf,
  getNetworkHospitals,
} from './api/palnDetailsApiCall';
import {useIsFocused} from '@react-navigation/native';
import {useSelector} from 'react-redux';
import createStyles from './style';
import getColors from '../../../../utilities/Color';
import SvgImage from '../../../../common/v2/image/SvgImage';
import Strings from '../../../../utilities/Strings';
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
let typeField = {
  fieldId: 'type',
  trackingId: 'maritalStatus',
  fieldType: 'dropdown',
  label: 'Type',
  info: 'Type',
  attributes: {
    placeholder: 'Select Type',
    notFormMember: false,
    required: false,
    defaultError: 'Marital status is not required',
  },
  isSearchable: true,
  fetch: false,
  validations: [],
  constraints: null,
  fetchOptions: {
    url: null,
    param: null,
    idKey: 'id',
    valueKey: 'name',
    async: false,
    isKeyValueAreInUse: true,
  },
  values: [
    {name: 'All', id: 'All'},
    {name: 'Optical', id: 'Optical'},
    {name: 'Dental', id: 'Dental'},
    {name: 'Diagnostic Centers & Labs', id: 'Diagnostic Centers & Labs'},
    {name: 'Pharmacies', id: 'Pharmacies'},
    {name: 'Hospitals', id: 'Hospitals'},
    {name: 'Clinics', id: 'Clinics'},
    {name: 'Day Care', id: 'Day Care'},
  ],
};
const searchField = {
  fieldId: 'providerName',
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

const HealthPlanDetailsContent = ({
  selectedPlanDetailsQuotes,
  refUrl,
  from = 'quote',
  enquiries,
  ...props
}) => {
  const Colors = getColors();
  const style = useMemo(() => createStyles(), []);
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
  let maxCount =
    tableData?.total_count && tableData?.limit
      ? parseInt(tableData.total_count / tableData.limit) + 1
      : 1;
  let minCount = 1;
  useEffect(() => {
    if (tableData) {
      let newAvailablePaginationNumberArray = [];
      new Array(5).fill().map((_, i) => {
        let countNum = parseInt(tableData.skip / 50) * 5 + 1;

        maxCount >= countNum + i &&
          newAvailablePaginationNumberArray.push(countNum + i);
      });
      setcurrentlySelectedPageNumber(
        parseInt(tableData.skip / tableData.limit) + 1,
      );

      setAvailablePaginationNumber(newAvailablePaginationNumberArray);
    }
  }, [tableData]);

  useEffect(() => {
    getNetworkHospitalsHandler();
  }, [isFocused]);
  useEffect(() => {
    getNetworkHospitalsHandler(
      0,
      10,
      1,
      states[cityField.fieldId],
      states[typeField.fieldId],
      states[searchField.fieldId],
    );
  }, [
    states[cityField.fieldId],
    states[typeField.fieldId],
    states[searchField.fieldId],
  ]);

  const isFocused = useIsFocused();
  const getNetworkHospitalsHandler = (
    skip = 0,
    limit = 10,
    cityId = 1,
    city = null,
    type = null,
    providerName = null,
  ) => {
    getNetworkHospitals(
      {
        skip,
        limit,
        cityId,
        planId: selectedPlanDetailsQuotes.planId,
        city,
        type,
        providerName,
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
      .catch(error => {
        console.log(
          error,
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
        enquiryId: newEnquiries?.enquiryId,
        cityId: newEnquiries?.city?.id,
        city: states[cityField?.fieldId],
        type: states[typeField?.fieldId],
        providerName: states[searchField?.fieldId],
      };
    }
    if (body) {
      generateFilteredNetworkListPdf(body, refUrl)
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
      <View style={style.networkListContainer2}>
        <TouchableOpacity
          onPress={() => {
            onViewNetworkHospitalHandler(
              selectedPlanDetailsQuotes.networkHospitalUrl,
            );
          }}
          style={style.networkListSubContainer2}>
          <View>
            <SvgImage
              style={style.networkListIcon}
              url={
                'https://cdn.policybazaar.ae/pbuae/images/doc-icon-mobile-app.svg'
              }
              fill={Colors.RIGHT_IC_BLUE11}
            />
          </View>
          <View>
            <Text style={style.networkListText}>
              {Strings.VIEW_INDIA_NETWORK_LIST}
            </Text>
          </View>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => {
            onViewNetworkHospitalHandler(
              selectedPlanDetailsQuotes.networkHospitalUrl,
            );
          }}
          style={style.networkListSubContainer2}>
          <View>
            <SvgImage
              style={style.networkListIcon}
              url={
                'https://cdn.policybazaar.ae/pbuae/images/doc-icon-mobile-app.svg'
              }
              fill={Colors.RIGHT_IC_BLUE11}
            />
          </View>
          <View>
            <Text style={style.networkListText}>
              {Strings.VIEW_NETWORK_LIST}
            </Text>
          </View>
        </TouchableOpacity>
      </View>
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
            placeholder={typeField.attributes.placeholder}
            title={typeField.label}
            field={typeField}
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
          placeholderTextColor={Colors.PLACEHOLDER_DARK}
        />
      </View>
      <View>
        <Text style={style.text7}>{Strings.NETWORK_LIST_TITLE}</Text>
      </View>
      <TouchableOpacity
        onPress={() => {
          onDownloadPdfHandler();
        }}
        style={style.downloadPdfContainer}>
        <Image
          style={style.networkListIcon}
          source={{
            uri: `${CdnUrl()}/quote/new/src/assets/images/download.png`,
          }}
        />
        <Text style={style.text8}>{Strings.DOWNLOAD_PDF}</Text>
      </TouchableOpacity>
      <View>
        <View
          style={{
            justifyContent: 'center',
            alignItems: 'center',
            marginVertical: '2.5%',
          }}>
          <View style={style.tableRow}>
            <View style={style.tableHeader2}>
              <Text style={style.tableRowText}>{Strings.HOSPITAL_NAME}</Text>
            </View>
            <View style={style.tableHeader2}>
              <Text style={style.tableRowText}>{Strings.HOSPITAL_ADDRESS}</Text>
            </View>
          </View>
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
                  <View style={style.tableColum2}>
                    <Text style={style.tableRowText} numberOfLines={2}>
                      {row.providerName}
                    </Text>
                  </View>
                  <View style={style.tableColum2}>
                    <Text style={style.tableRowText1}>
                      {row.address} {row.area} {row.city} {row.contactNumber}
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
                  getNetworkHospitalsHandler(
                    countNum,
                    10,
                    1,
                    states[cityField.fieldId],
                    states[typeField.fieldId],
                    states[searchField.fieldId],
                  );
                }}>
                <Text style={style.tablePaginationNumber}>{Strings.PREV} </Text>
              </TouchableOpacity>
            )}
            {tableData.hasPrev && availablePaginationNumber[0] !== minCount && (
              <TouchableOpacity
                onPress={() => {
                  let countNum = (availablePaginationNumber[0] - 6) * 10;
                  getNetworkHospitalsHandler(countNum, 10, 1);
                }}>
                <Text style={style.tablePaginationNumber}>« </Text>
              </TouchableOpacity>
            )}
            {availablePaginationNumber.map((number, i) => {
              return (
                <TouchableOpacity
                  onPress={() => {
                    getNetworkHospitalsHandler(
                      (number - 1) * 10,
                      10,
                      1,
                      states[cityField.fieldId],
                      states[typeField.fieldId],
                      states[searchField.fieldId],
                    );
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
                    getNetworkHospitalsHandler(
                      countNum,
                      10,
                      1,
                      states[cityField.fieldId],
                      states[typeField.fieldId],
                      states[searchField.fieldId],
                    );
                  }}>
                  <Text style={style.tablePaginationNumber}> »</Text>
                </TouchableOpacity>
              )}
            {tableData.hasNext && (
              <TouchableOpacity
                onPress={() => {
                  let countNum =
                    tableData.skip + 10 < tableData.total_count
                      ? tableData.skip + 10
                      : tableData.skip;
                  getNetworkHospitalsHandler(
                    countNum,
                    10,
                    1,
                    states[cityField.fieldId],
                    states[typeField.fieldId],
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

export default HealthPlanDetailsContent;
