import {View, Text, TouchableOpacity, Image, ScrollView} from 'react-native';
import React, {useEffect, useMemo, useState} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {updateEditUserInfo} from '../api/editInfoApiCall';
import Skeleton from '../../../../common/v2/skeleton/Skeleton';
import InputText from '../../quetionContainer/queTypes/input/InputText';
import DropDownContainer from '../../quetionContainer/DropDownContainer';
import DobInput from '../../quetionContainer/queTypes/dobInput/DobInput';
import InputMobileNumber from '../../quetionContainer/queTypes/input/InputMobileNumber';
import {otherDetailJson, personalDetailJson} from './json/investmentFormData';
import {quoteScreenQuestion} from '../../../../../Reducer';
import MultiDropdownContainer from '../../quetionContainer/MultiDropdownContainer';
import {Enquiries_Url} from '../../../../utilities/Url';
import {fetchEnquiries, fetchQuotes} from '../../../../../Actions';
import {useIsFocused} from '@react-navigation/native';
import moment from 'moment';
import ButtonsCheckout from '../../../../common/v2/button/ButtonsCheckout';
import Strings from '../../../../utilities/Strings';
import createStyles from './style';
import getColors from '../../../../utilities/Color';
import ValidationUtils from '../../../../utilities/ValidationUtils';
import FormatUtils from '../../../../utilities/FormatUtils';
let from = 'quote';
const InvestmentPopup = ({
  enquiries,
  enquiryId,
  countryProductId,
  refUrl,
  handleInvestmentFilterPopup,
  ...props
}) => {
  const globalState = useSelector(state => {
    switch (from) {
      case 'My_Account':
        return state.myaccount;
      case 'quote':
        return state.APIWrapperReducer;

      default:
        return state.quetion;
    }
  });
  const totalInvestmentValue = enquiries => {
    const amount =
      globalState?.investmentAmount?.id || globalState?.investmentAmount || 0;

    const frequency =
      globalState?.investmentFrequency?.id ||
      globalState?.investmentFrequency ||
      1;

    const term =
      globalState?.investmentTerm?.id || globalState?.investmentTerm || 1;

    let calculatedValue;
    if (frequency === 20) {
      calculatedValue = amount * 1;
    } else {
      calculatedValue = amount * frequency * term;
    }

    return FormatUtils.formatNumber(calculatedValue);
  };

  const style = useMemo(() => createStyles(), []);
  const Colors = getColors();
  const [formType, setFormType] = useState({id: 0});
  const [currentPayloadIds, setCurrentPayloadIds] = useState([]);
  const [currentPayloadFields, setCurrentPayloadFields] = useState([]);
  const [optionalPayloadIds, setOptionalPayloadIds] = useState([]);
  const [isSuccess, setIsSuccess] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  const [isError, setIsError] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const isFocused = useIsFocused();
  const [fields, setFields] = useState(null);
  const [json, setJson] = useState(personalDetailJson[countryProductId]);
  const [isLoader, setIsLoader] = useState(false);
  const dispatch = useDispatch();
  const [showIndividualFields, setShowIndividualFields] = useState(false);

  useEffect(() => {
    if (json) {
      setShowIndividualFields(json.jsonData.userForm.showIndividualFields);
      transformJsonIntoFeilds(json);
    }
  }, [json]);
  useEffect(() => {
    setIsSuccess(false);
    setSuccessMsg(``);
    setIsError(false);
    setErrorMsg(``);
    setCurrentPayloadIds([]);
    setOptionalPayloadIds([]);
    setCurrentPayloadFields([]);
    formType.id == 0
      ? setJson(personalDetailJson[countryProductId])
      : setJson(otherDetailJson[countryProductId]);
  }, [formType]);
  const transformJsonIntoFeilds = json => {
    let result = [];
    json.jsonData.userForm.sections.length > 0 &&
      json.jsonData.userForm.sections.map((section, i) => {
        section.forms[0].rows.map((row, i) => {
          if (row.fields) {
            return row.fields.map((field, i, fields) => {
              setValueFromEnquiries(field.fieldId);
              result.push(field);
            });
          }
        });
      });

    setFields(result);
  };
  const isConstraintsFullfilled = (field, fields) => {
    let constraints = null;
    if (Array.isArray(field.fields)) {
      let fields = field.fields;
      fields.map(field => {
        constraints = field.constraints;
      });
    }
    if (!Array.isArray(field)) {
      constraints = field.constraints;
    } else {
      let fields = field;
      fields.map(field => {
        constraints = field.constraints;
      });
    }

    if (!constraints) {
      return true;
    }
    let {masterEquation, equations} = constraints;
    let availableValueObj = {};
    let tempState = {...globalState};
    let tempObj2 = {};
    equations.map(equation => {
      equation.keys.map(key => {
        if (!availableValueObj[key.key]) {
          availableValueObj[key.key] =
            tempState[key.key] &&
            (tempState[key.key].id || tempState[key.key].id == 0
              ? tempState[key.key].id
              : tempState[key.key] || null);
        }
      });
    });
    let eq2 = false;
    equations = equations.map(equation => {
      Object.entries(availableValueObj).map((entry, i) => {
        if (i == 0) {
          eq2 = equation.equation.split(`${entry[0]}`).join(`${entry[1]}`);
        } else {
          eq2 = eq2.split(`${entry[0]}`).join(`${entry[1]}`);
        }
        equation = {...equation, equation: eq2};
      });
      return equation;
    });

    equations
      .map(equation => {
        equation = {[equation.id]: eval(equation.equation)};
        return equation;
      })
      .map(enquation => {
        tempObj2 = {...tempObj2, ...enquation};
      });

    Object.entries(tempObj2).map(entry => {
      masterEquation = masterEquation.split(`${entry[0]}`).join(`${entry[1]}`);
    });

    return eval(masterEquation);
  };
  let validations = {
    12: {
      type: 'range',
      min: 100,
      max: 500000,
      errorMessage: 'Amount between AED 100 to AED 500,000',
    },
    1: {
      type: 'range',
      min: 1000,
      max: 500000,
      errorMessage: 'Amount between AED 1,000 to AED 500,000',
    },
    2: {
      type: 'range',
      min: 500,
      max: 500000,
      errorMessage: 'Amount between AED 500 to AED 500,000',
    },
    4: {
      type: 'range',
      min: 250,
      max: 500000,
      errorMessage: 'Amount between AED 250 to AED 500,000',
    },
  };
  const Fields = (isValid, field, i) => {
    const newField = {...field};
    if (field.fieldType === 'input' && field.fieldId === 'investmentAmount') {
      newField.validations = [
        ...field.validations?.map(validation => {
          if (validation?.type === 'range') {
            return validations[
              +(ValidationUtils.checkValueExists(
                globalState['investmentFrequency']?.id,
              )
                ? globalState['investmentFrequency']?.id
                : globalState['investmentFrequency'])
            ];
          }
          return validation;
        }),
      ];
    }
    if (isValid && field.fieldType === 'input') {
      return (
        <View key={field.fieldId} style={style.NoncompoundInput}>
          <InputText
            disabled={field.attributes.disabled}
            from={from}
            field={newField}
            placeholder={field.attributes.placeholder}
            keyboardType={field.attributes.keyboardType}
            title={field.label}
            value={
              ValidationUtils.checkValueExists(globalState[field.fieldId]?.id)
                ? globalState[field.fieldId]?.id
                : globalState[field.fieldId]
            }
            isFromInvestmentPopup={true}
            isSubmitHit={globalState.isSubmitHit}
          />
        </View>
      );
    }
    if (
      isValid &&
      (field.fieldType === 'dropdown' ||
        field.fieldType === 'inputWithOptions' ||
        field.fieldType === 'simpleDropdown')
    ) {
      return (
        <View key={field.fieldId} style={style.NoncompoundInput}>
          <DropDownContainer
            field={field}
            placeholder={field.attributes.placeholder}
            title={field.label}
            key={i}
            currentIndex={i}
            showIndividualFields={false}
            nextJsonHandler={null}
            value={globalState[field.fieldId]}
            isSubmitHit={globalState.isSubmitHit}
            disabled={field.attributes.disabled}
            from={from}
          />
        </View>
      );
    }
    if (isValid && field.fieldType === 'customDropdown') {
      return (
        <View key={field.fieldId} style={style.NoncompoundInput}>
          <MultiDropdownContainer
            field={field}
            placeholder={field.attributes.placeholder}
            placeholderTextColor={Colors.PLACEHOLDER_DARK}
            title={field.label}
            key={i}
            currentIndex={i}
            showIndividualFields={false}
            nextJsonHandler={null}
            value={globalState[field.fieldId]}
            isSubmitHit={globalState.isSubmitHit}
            from={from}
          />
        </View>
      );
    }
    if (isValid && field.fieldType === 'mobile') {
      return (
        <View key={field.fieldId} style={style.NoncompoundInput}>
          <InputMobileNumber
            field={field}
            placeholder={field.attributes.placeholder}
            keyboardType={field.attributes.keyboardType}
            title={field.label}
            key={i}
            value={globalState[field.fieldId] || ''}
            isSubmitHit={globalState.isSubmitHit}
            from={from}
            disabled={field.attributes.disabled}
          />
        </View>
      );
    }

    if (isValid && field.fieldType === 'date') {
      let validations = [...(field?.validations || [])];
      if (field.fieldId == 'travelEndDate') {
        validations.push({
          type: 'range',
          subType: 'date',
          min: `${globalState['travelStartDate']}`,
          max: `${moment(globalState['travelStartDate'], 'DD/MM/YYYY')
            .add(180, 'days')
            .format('DD/MM/YYYY')}`,
          errorMessage: 'Trip End Date is Invalid',
        });
      }
      field.validations = validations;
      return (
        <View key={field.fieldId} style={style.NoncompoundInput}>
          <DobInput
            field={field}
            placeholder={field.attributes.placeholder}
            title={field.label}
            key={i}
            value={globalState[field.fieldId]}
            isSubmitHit={globalState.isSubmitHit}
            from={from}
          />
        </View>
      );
    }
  };
  const createFeilds = fields => {
    return (
      fields &&
      fields.map((field, i) => {
        if (field.fieldType == 'compound') {
          return (
            <View key={field.fieldId} style={{}}>
              {field.fields.map((singleField, i) => {
                return (
                  <View
                    key={item.singleField}
                    style={{
                      width: singleField.attributes.width,
                      marginHorizontal:
                        singleField.fieldType == 'dropdown' ? '1.5%' : '0%',
                    }}>
                    {Fields(
                      isConstraintsFullfilled(singleField),
                      singleField,
                      singleField.fieldId,
                    )}
                  </View>
                );
              })}
            </View>
          );
        } else {
          return (
            <View style={{width: '100%'}}>
              {Fields(isConstraintsFullfilled(field), field, field.fieldId)}
            </View>
          );
        }
      })
    );
  };

  const createForm = json => {
    if (json)
      return (
        <>
          <View>
            <ScrollView
              indicatorStyle={'black'}>
              <View>{createFeilds(fields)}</View>
            </ScrollView>
          </View>
          <View>
            {isSuccess && (
              <View style={{justifyContent: 'center', alignItems: 'center'}}>
                <Text style={{fontSize: 13, color: Colors.GREEN}}>
                  {successMsg}
                </Text>
              </View>
            )}
            {isError && (
              <View style={{justifyContent: 'center', alignItems: 'center'}}>
                <Text style={{fontSize: 13, color: Colors.RED}}>
                  {errorMsg}
                </Text>
              </View>
            )}
            <View style={style.totalInvestmentContainer}>
              <Text style={style.totalText1}>
                {Strings.TOTAL_INVESTMENT_AED}
              </Text>
              <Text style={style.totalText}>
                {' '}
                {totalInvestmentValue(enquiries)}
              </Text>
            </View>
            <ButtonsCheckout
              onPress={() => {
                onProceedPressHandler();
              }}
              title={json?.jsonData?.userForm?.nextButton?.label}
            />
          </View>
        </>
      );
  };
  const onProceedPressHandler = async () => {
    setIsSuccess(false);
    setSuccessMsg(``);
    setIsError(false);
    setErrorMsg(``);
    try {
      let params = {};
      if (globalState.isError) {
        throw new Error('Something Went Wrong');
      }
      console.log(
        currentPayloadIds,
        'currentPayloadIdscurrentPayloadIds',
        optionalPayloadIds,
      );
      currentPayloadIds &&
        currentPayloadIds.map(currentPayloadId => {
          if (
            !optionalPayloadIds.includes(currentPayloadId) &&
            !(
              ValidationUtils.checkValueExists(
                globalState[currentPayloadId]?.id,
              ) || globalState[currentPayloadId]
            )
          ) {
            throw new Error(`${currentPayloadId} is required`);
          }

          if (
            globalState[currentPayloadId] &&
            typeof globalState[currentPayloadId] == 'object' &&
            'id' in globalState[currentPayloadId]
              ? ValidationUtils.checkValueExists(
                  globalState[currentPayloadId]?.id,
                )
              : globalState[currentPayloadId]
          ) {
            params[currentPayloadId] = ValidationUtils.checkValueExists(
              globalState[currentPayloadId]?.id,
            )
              ? globalState[currentPayloadId]?.id
              : globalState[currentPayloadId];
          }
        });

      let method = json.jsonData.userForm.nextButton.action.method;
      let url = json.jsonData.userForm.nextButton.action.url + '/' + enquiryId;
      if (method && url) {
        params = {
          countryProductId,
          withdrawalTerm: globalState['investmentTerm']?.id,
          investmentTerm: globalState['investmentTerm']?.id,
          investmentFrequency: globalState['investmentFrequency']?.id,
          investmentAmount:
            globalState['investmentAmount']?.id ||
            globalState['investmentAmount'],
          enquiryId,
        };
        let newErrorFailed = {};

        Object.entries(params).map(([key, value]) => {
          if (Array.isArray(value)) {
            value = value.map(singleValue => {
              if (singleValue.id) {
                return singleValue.id;
              } else {
                return singleValue;
              }
            });
            params[key] = value;
          }
        });
        const response = await updateEditUserInfo(url, method, params, refUrl);
        if (response.success) {
          setIsSuccess(true);
          setSuccessMsg(`${formType.label} updated successfully`);
        }
        dispatch(
          fetchEnquiries({
            method: 'POST',
            url: Enquiries_Url,
            refUrl,
            params: {enquiryIds: [enquiryId]},
            countryProductId,
          }),
        );
        let quoteParams = {
          enquiryId,
        };
        dispatch(fetchQuotes({quoteParams, countryProductId, refUrl}));
        handleInvestmentFilterPopup();
      }
    } catch (error) {
      setIsError(true);
      setErrorMsg(`${error.message}`);
      console.error('Caught an error:', error.message);
    }
  };
  const setValueFromEnquiries = key => {
    // Will be usefull in future
    dispatch(
      quoteScreenQuestion({
        [key]: enquiries.enquiries[0].cache[key] || enquiries.enquiries[0][key],
      }),
    );
  };
  return (
    <View>
      <View
        style={[
          style.Container,
          {justifyContent: 'center', alignItems: 'center'},
        ]}>
        <Text style={style.investText12}>{Strings.INVESTMENT_DETAILS}</Text>
      </View>
      <TouchableOpacity
        onPress={() => {
          handleInvestmentFilterPopup();
        }}>
        <Image
          style={[style.halfmodalCloseIcon, {tintColor: 'white'}]}
          resizeMode="contain"
          source={require('../../../../assets/v2/close-black.png')}
        />
      </TouchableOpacity>

      <View style={style.formContainer}>
        {isLoader ? <Skeleton type={'form'} /> : createForm(json)}
      </View>
    </View>
  );
};

export default InvestmentPopup;
