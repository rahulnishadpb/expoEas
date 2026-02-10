import {View, Text, Image, TouchableOpacity, Linking} from 'react-native';
import React, {useEffect, useState} from 'react';
import style from './style';
import InputText from '../../quetionContainer/queTypes/input/InputText';
import {useDispatch, useSelector} from 'react-redux';
import CustomTooltip from '../../../../common/tooltip/CustomTooltip';
import {deleteMaf, getsignedurl} from '../api/quoteApiCall';
import {Enquiries_Url} from '../../../../utilities/Url';
import {fetchEnquiries} from '../../../../../Actions';
import {quoteScreenQuestion} from '../../../../../Reducer';
import {useMemo} from 'react';
import createStyles from './style';
import getColors from '../../../../utilities/Color';
import Strings from '../../../../utilities/Strings';
let fieldData = [
  {
    fieldId: 'policyNumber1',
    fieldType: 'input',
    label: ' PolicyNumber',
    info: 'your name',
    value: '',
    attributes: {
      placeholder: 'policy Number',
      required: true,
      width: '100%',
      disabled: false,
      type: 'text',
    },
    isSearchable: true,
    fetch: false,
    constraints: null,
    error: false,
    errorMessage: '',
    validations: [
      {
        type: 'required',
        errorMessage: 'PolicyNumber is required',
      },
    ],
  },
  {
    fieldId: 'chassisNumber',
    fieldType: 'input',
    label: ' Chassis Number',
    info: 'Chassis Number',
    value: '',
    attributes: {
      placeholder: 'Chassis Number',
      notFormMember: false,
      required: true,
      defaultError: 'Chassis Number Invalid',
      width: '100%',
      maxlength: 17,
      type: 'text',
    },
    isSearchable: true,
    fetch: false,
    constraints: null,
    error: false,
    errorMessage: '',
    validations: [
      {
        type: 'required',
        errorMessage: 'ChassisNumber is required',
      },
      {
        type: 'regex',
        pattern:
          '^(?=.*[A-HJ-NPR-Za-hj-npr-z])(?=.*[0-9])[A-HJ-NPR-Za-hj-npr-z0-9]{12}[0-9]{5}$',
        errorMessage: 'Please enter valid Chassis Number',
      },
    ],
  },
  {
    fieldId: 'PreviousInsurerName',
    fieldType: 'input',
    label: 'Previous Insurer Name',
    info: 'Previous Insurer Name',
    value: 'Tokio Marine',
    isSearchable: true,
    fetch: false,
    constraints: null,
    error: false,
    errorMessage: '',
    attributes: {
      placeholder: 'Previous Insurer Name',
      required: true,
      width: '100%',
      disabled: true,
      type: 'text',
    },
    validations: [
      {
        type: 'required',
        errorMessage: 'previous Insurer Name is required',
      },
    ],
  },
];
const Bore = ({
  setModalVisible,
  setDigitalSignCallFrom,
  enquiries,
  quotes,
  refUrl,
  borEligibleQuotes,
  handleBorPopup,
  userSelectionHandler,
  ...props
}) => {
  const style = useMemo(() => createStyles(), []);
  const [isLoader, setIsLoader] = useState(false);
  const [isDoneButtonVisible, setIsDoneButtonVisible] = useState(false);
  const dispatch = useDispatch();
  const Colors = getColors();
  const globalState = useSelector(state => state.APIWrapperReducer);
  useEffect(() => {
    fieldData &&
      fieldData.map(fieldData => {
        enquiries?.enquiries?.[0]?.[fieldData.fieldId] &&
          dispatch(
            quoteScreenQuestion({
              [fieldData.fieldId]: enquiries.enquiries[0]?.[fieldData.fieldId],
            }),
          );
      });
  }, []);

  const onDeleteSignedHandler = () => {
    let newEnquiries = enquiries?.enquiries;
    setIsLoader(true);
    let body = null;
    if (newEnquiries) {
      body = {
        enquiryId: newEnquiries?.[0]?.enquiryId,
        docUrls: [
          newEnquiries?.[0]?.borLetterUrls[0].url,
          newEnquiries[0].digitalSignatureUrls[0].url,
        ],
      };
    }
    body &&
      deleteMaf(body, refUrl)
        .then(res => {
          setIsLoader(false);
          let method = 'POST';
          let params = {
            enquiryIds: [newEnquiries?.[0]?.enquiryId],
          };
          dispatch(
            fetchEnquiries({
              method,
              url: Enquiries_Url,
              refUrl: refUrl,
              params,
              countryProductId,
            }),
          );
          return res;
        })
        .catch(err => {
          setIsLoader(false);

          return err;
        });
  };
  const onDownloadSignedHandler = () => {
    let newEnquiries = enquiries?.enquiries;
    setIsLoader(true);
    let body = null;
    if (newEnquiries) {
      body = {
        url: newEnquiries?.[0]?.['borLetterUrls']?.[0]?.url,
        enquiryId: newEnquiries?.[0]?.enquiryId,
      };
    }
    body &&
      getsignedurl(body, refUrl)
        .then(res => {
          setIsLoader(false);
          Linking.openURL(res.ttlDocUrl);
          return res;
        })
        .catch(err => {
          setIsLoader(false);
          return err;
        });
  };
  const singedDigitalPressHandler = () => {
    dispatch(quoteScreenQuestion({isSubmitHit: true}));
    console.log(globalState);
    let isValidArray = fieldData.map(field => {
      return !!globalState[field.fieldId];
    });
    console.log(globalState.isError, isValidArray);
    if (!globalState.isError && !isValidArray.includes(false)) {
      setModalVisible(true);
      setDigitalSignCallFrom('bore');
    }
  };
  useEffect(() => {
    dispatch(
      quoteScreenQuestion({
        ['PreviousInsurerName']: borEligibleQuotes.providerName,
      }),
    );
  }, []);

  return (
    globalState &&
    enquiries && (
      <View>
        <View style={style.headerLabelContainer}>
          <Text style={style.headerLabel}>
            {Strings.BROKER_OF_RECORD_LETTER}
          </Text>
        </View>
        <View style={{margin: '5%'}}>
          <View>
            {fieldData &&
              fieldData.map((field, i) => {
                return (
                  <View
                    style={{
                      marginBottom: '25%',
                    }}>
                    <InputText
                      field={field}
                      placeholder={field.attributes.placeholder}
                      keyboardType={field.attributes.keyboardType}
                      title={field.label}
                      key={i}
                      disabled={enquiries?.enquiries?.[0]?.[field.fieldId]}
                      value={
                        field.fieldId == 'PreviousInsurerName'
                          ? globalState[field.fieldId] ||
                            borEligibleQuotes.providerName
                          : globalState[field.fieldId] ||
                            enquiries?.enquiries?.[0]?.[fieldData.fieldId]
                      }
                      from={'quote'}
                      isSubmitHit={globalState.isSubmitHit}
                    />
                  </View>
                );
              })}
          </View>
          <View>
            <View style={{marginVertical: '2.5%'}}>
              <Text style={style.text1}>{Strings.DISCLAIMER}</Text>
            </View>
            <View style={{marginVertical: '2.5%'}}>
              <Text style={style.text2}>
                {Strings.RENEWAL_QUOTATION_STATEMENT}
              </Text>
            </View>
            <View style={{marginVertical: '2.5%'}}>
              <Text style={style.text2}>{Strings.BEST_RATE_LINE}</Text>
            </View>
            <View style={style.dashedLine} />
            {enquiries?.enquiries?.[0]?.borLetterUrls ? (
              <View style={{marginVertical: '5%'}}>
                <View>
                  <TouchableOpacity
                    style={style.signDigitalButtonSuccess}
                    onPress={() => {
                      // onViewFilledFormHandler();
                    }}>
                    <View style={{flexDirection: 'row', alignItems: 'center'}}>
                      <Image
                        style={style.signDigitalIcon}
                        resizeMode="contain"
                        source={require('../../../../assets/v2/check.png')}
                      />
                      <Text
                        style={{
                          fontSize: 14,
                          fontWeight: '600',
                          color: Colors.GREEN,
                        }}>
                        {Strings.BORE_SIGNED_SUCCESSFULLY}
                      </Text>
                    </View>
                  </TouchableOpacity>
                </View>
                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    marginHorizontal: '2.5%',
                  }}>
                  <TouchableOpacity
                    onPress={() => {
                      onDownloadSignedHandler();
                    }}>
                    <View style={{flexDirection: 'row', alignItems: 'center'}}>
                      <Image
                        style={style.signDigitalIcon}
                        resizeMode="contain"
                        source={require('../../../../assets/v2/download.png')}
                      />
                      <Text
                        style={{
                          fontSize: 14,
                          fontWeight: '500',
                          color: Colors.V2_Text,
                        }}>
                        {Strings.DOWNLOAD}
                      </Text>
                    </View>
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={() => {
                      onDeleteSignedHandler();
                    }}>
                    <View style={{flexDirection: 'row', alignItems: 'center'}}>
                      <Image
                        style={[style.signDigitalIcon, {height: 12, width: 12}]}
                        resizeMode="contain"
                        source={require('../../../../assets/cross.png')}
                      />
                      <Text
                        style={{
                          fontSize: 14,
                          fontWeight: '500',
                          color: Colors.V2_Text,
                        }}>
                        {Strings.REMOVE}
                      </Text>
                    </View>
                  </TouchableOpacity>
                </View>
                <TouchableOpacity
                  onPress={() => {
                    userSelectionHandler(borEligibleQuotes.selection, borEligibleQuotes);
                    handleBorPopup({status: false, quote: null});
                  }}
                  style={style.doneButtonContainer}>
                  <Text style={style.buttonText}>{Strings.DONE}</Text>
                </TouchableOpacity>
              </View>
            ) : (
              <View style={{flexDirection: 'row', alignItems: 'center'}}>
                <TouchableOpacity
                  style={[style.signDigitalButton, {width: '80%'}]}
                  onPress={() => {
                    singedDigitalPressHandler();
                  }}>
                  <View style={{flexDirection: 'row', alignItems: 'center'}}>
                    <Image
                      style={style.signDigitalIcon2}
                      resizeMode="contain"
                      source={require('../../../../assets/v2/pen.png')}
                    />
                    <Text style={style.text3}>{Strings.SIGN_DIGITALLY}</Text>
                  </View>
                </TouchableOpacity>
                <View>
                  <CustomTooltip
                    text={[
                      'Signature should be done with black ink on white background.',
                      'Image type should be JPG, JPEG or PNG.',
                    ]}>
                    <Image
                      style={style.informationIcon}
                      resizeMode="contain"
                      source={require('../../../../assets/v2/information.png')}
                    />
                  </CustomTooltip>
                </View>
              </View>
            )}
          </View>
        </View>
      </View>
    )
  );
};

export default Bore;
