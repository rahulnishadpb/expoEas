import React, {useEffect, useMemo, useState} from 'react';
import {View, Text, ScrollView} from 'react-native';
import IntialHeader from '../../../header/IntialHeader';
import CircularProgress from '../../../../../common/v2/circularProgress/CircularProgress';
import {BaseUrl} from '../../../../../api/Configs';
import InvestmentFrequency from '../../../quotesV2/landingQuestionModal/InvestmentFrequency';
import InvestmentSliderContainer from '../../../quotesV2/landingQuestionModal/InvestmentSliderContainer';
import RadioButton from '../../../quetionContainer/queTypes/radioButton/RadioButton';
import Strings from '../../../../../utilities/Strings';
import {useSelector} from 'react-redux';
import createStyles from './style';
import getColors from '../../../../../utilities/Color';
import {useIsFocused} from '@react-navigation/native';
import CalculationUtils from '../../../../../utilities/CalculationUtils';
let growthJsonForm = {
  4: {
    json: [
      {
        defaultValue: {id: 12, name: 'Monthly'},
        constraints: null,
        fetch: true,
        fieldType: 'tabs',
        fieldId: 'investmentFrequency',
        info: '',
        label: '',
        fetchOptions: {
          isKeyValueAreInUse: true,
          url: BaseUrl() + '/user/investment_frequency',
          param: null,
          idKey: 'id',
          valueKey: 'name',
          async: false,
        },
        validations: [
          {
            type: 'required',
            errorMessage: 'this field is required',
          },
        ],
      },
      {
        defaultValue: 1000,
        constraints: null,
        fetch: false,
        label: 'Investment Amount (AED)',
        info: 'Investment Amount ',
        fieldType: 'slider/input',
        fieldId: 'investmentAmount',
        sliderRange: {min: 100, max: 500000, step: 500},
        attributes: {
          type: 'number',
        },
        validations: [
          {
            type: 'required',
            errorMessage: 'Investment Amount is required',
          },
          {
            type: 'regex',
            pattern: '^[0-9]+$',
            errorMessage: 'Investment Amount is invalid',
          },
          {
            type: 'range',
            min: 100,
            max: 500000,
            errorMessage: 'Investment Amount should be between 100 to 5,00,000',
          },
        ],
      },
      {
        defaultValue: 10,
        constraints: null,
        fetch: false,
        fieldType: 'slider/input',
        fieldId: 'investmentTerm',
        sliderRange: {min: 1, max: 20, step: 1},
        label: 'Investment for (Years)',
        info: 'Investment Term',
        fetchOptions: {
          url: BaseUrl() + '/investment/policy_terms',
          param: null,
          idKey: 'id',
          valueKey: 'name',
          async: false,
        },
        validations: [
          {
            type: 'required',
            errorMessage: 'Investment Term is required',
          },
          {
            type: 'regex',
            pattern: '^[0-9]+$',
            errorMessage: 'Investment Term is invalid',
          },
        ],
      },
      {
        defaultValue: 1,
        constraints: null,
        fieldId: 'withdrawalTerm',
        fieldType: 'slider/input',
        sliderRange: {min: 1, max: 20, step: 1},
        label: 'Withdraw for (Years)',
        attributes: {
          type: 'number',
        },
        validations: [
          {
            type: 'required',
            errorMessage: 'withdrawalTerm  is required',
          },
          {
            type: 'range',
            min: 1,
            max: 20,
            errorMessage: 'withdrawalTerm should be between 1 to 20',
          },
        ],
      },
      {
        defaultValue: 4,
        constraints: null,
        fieldId: 'expectedReturn',
        fieldType: 'slider/input',
        sliderRange: {min: 1, max: 100, step: 1},
        label: 'Expected return rate (p.a.)',
        attributes: {
          type: 'number',
        },
        validations: [
          {
            type: 'required',
            errorMessage: 'Expected return is required',
          },
          {
            type: 'range',
            min: 1,
            max: 100,
            errorMessage: 'Expected return should be between 1 to 100',
          },
        ],
      },
    ],
  },
};
let from = null;
let units = {
  expectedReturn: '%/Year',
  withdrawalTerm: 'Year',
  investmentTerm: 'Year',
};
const GrowthCalculator = ({growthCalculator, onGrowthHandler, ...props}) => {
  const Colors = getColors();
  const style = useMemo(() => createStyles(), []);
  let route = growthCalculator;
  const [enquiryId, setEnquiryId] = useState(null);
  const [refUrl, setRefUrl] = useState(null);
  const [currencyUnit, setCurrencyUnit] = useState({name: 'AED'});
  const [errorMsg, setErrorMsg] = useState(null);
  const [totalInvestmentAmt, setTotalInvestmentAmt] = useState(0);
  const [estimatedReturn, setEstimatedReturn] = useState(0);
  const [maturityValue, setMaturityValue] = useState(0);
  const [expectedReturnPercentage, setExpectedReturnPercentage] = useState(0);
  const [totalInvestPercentage, setTotalInvestPercentage] = useState(0);
  const [isInvestmentInputDone, setIsInvestmentInputDone] = useState(false);
  const [state, setState] = useState({});
  const [defalutState, setdefalutState] = useState({});
  const isFocused = useIsFocused();
  useEffect(() => {
    Object.keys(state).length > 0 && calculateMaturityValue();
  }, [state]);
  useEffect(() => {
    if (isFocused) {
      let newEnquiries = growthCalculator.enquiries.find(
        singleEnquiries => singleEnquiries.enquiryType == 'PARENT_ENQUIRY',
      );
      const {enquiryId = null, refUrl = null} = newEnquiries;
      setEnquiryId(enquiryId);
      setRefUrl(refUrl);
      const {
        investmentAmount,
        investmentFrequency,
        investmentTerm,
        withdrawalTerm,
      } = newEnquiries;
      let tempState = {
        investmentAmount,
        investmentFrequency,
        investmentTerm,
        withdrawalTerm: withdrawalTerm || 10,
        expectedReturn: growthJsonForm[4].json.find(field => {
          return field.fieldId == 'expectedReturn';
        })?.defaultValue,
      };
      Object.entries(tempState)
        .filter(([key, value]) => value)
        .map(([key, value]) => {
          if (typeof value == 'object' && 'id' in value && 'name' in value) {
            tempState[key] = value;
          } else {
            tempState[key] = {id: value, name: value};
          }
        });
      setdefalutState(tempState);
      setState(tempState);
    }
  }, [growthCalculator, isFocused]);

  const calculateMaturityValue = () => {
    const {
      investmentAmount = 0,
      investmentTerm = 0,
      withdrawalTerm = 0,
      expectedReturn = 0,
      investmentFrequency = 0,
    } = state;
    if (Number(investmentTerm?.id) > Number(withdrawalTerm?.id)) {
      setErrorMsg(
        'Withdraw after value can not be less than Investment for value',
      );
      return;
    } else {
      setErrorMsg(null);
      let maturityValues = CalculationUtils.calculateMaturityValue(
        {
          growthRatePercentage: expectedReturn?.id,
        },
        {
          investmentTerm: Number(investmentTerm?.id),
          withdrawalTerm: Number(withdrawalTerm?.id),
          yearlyInvestmentAmount: investmentFrequency
            ? investmentAmount?.id * investmentFrequency.id
            : investmentAmount?.id,
        },
      );
      if (maturityValues) {
        const {estimatedReturn, totalInvestment, maturityValue} =
          maturityValues;
        setTotalInvestmentAmt(Math.floor(totalInvestment));
        setEstimatedReturn(Math.floor(estimatedReturn));
        setMaturityValue(Math.floor(maturityValue));
        calculatePercentage(estimatedReturn, totalInvestment, maturityValue);
      }
    }
  };
  const handleCurrencyChange = value => {
    if (value.currency) {
      setCurrencyUnit(value.currency);
    }
  };
  const calculatePercentage = (
    expectedReturn,
    totalInvestment,
    maturityValue,
  ) => {
    const totalInvestPercentage = isNaN((totalInvestment / maturityValue) * 100)
      ? 0
      : ((totalInvestment / maturityValue) * 100).toFixed(2);
    const expectedReturnPercentage = isNaN(
      (expectedReturn / maturityValue) * 100,
    )
      ? 0
      : ((expectedReturn / maturityValue) * 100)?.toFixed(2);
    setTotalInvestPercentage(totalInvestPercentage);
    setExpectedReturnPercentage(expectedReturnPercentage);
  };

  const CURRENCY_LIST = [
    {id: 0, key: 0, name: 'AED', text: 'AED', label: 'Currency1'},
    {id: 1, key: 1, name: 'USD', text: 'USD', label: 'Currency2'},
  ];
  const onValueChangeHandler = valueObj => {
    let newState = {...state};
    if (valueObj) {
      newState = {...newState, ...valueObj};
      setState(newState);
    }
  };
  const {
    investmentAmount = 0,
    investmentTerm = 0,
    withdrawalTerm = 0,
    expectedReturn = 0,
    investmentFrequency = 0,
  } = state;
  return (
    <View style={style.topContainer1}> 
      <IntialHeader
        onBackHandler={onGrowthHandler}
        adjacentTitle={'Growth Calculator'}
      />
      <ScrollView
        indicatorStyle={'black'}>
        <View style={style.growthContainer}>
          <Text style={style.boldText}>{Strings.CURRENCY} : </Text>
          <View style={{width: '50%'}}>
            <RadioButton
              title="currency"
              getValue={value => {
                handleCurrencyChange(value);
              }}
              value={CURRENCY_LIST[0]}
              borderColor={Colors.BLUE_D1}
              fillColor={Colors.BLUE_D1}
              options={CURRENCY_LIST}
            />
          </View>
        </View>
        <View style={style.growthContainer}>
          <Text style={style.boldText}>{Strings.INVESTMENT_FREQUENCY}</Text>
        </View>
        {growthJsonForm[4].json.map((field, index, array) => {
          if (field.fieldType == 'tabs') {
            return (
              <View key={field.fieldId} style={{marginBottom: '2.5%'}}>
                <InvestmentFrequency
                  getValue={valueObj => {
                    onValueChangeHandler(valueObj);
                  }}
                  enquiryId={enquiryId}
                  refUrl={refUrl}
                  field={field}
                  from={from}
                  isInvestmentInputDone={isInvestmentInputDone}
                />
              </View>
            );
          } else if (field.fieldType === 'slider/input') {
            return (
              <View style={style.investSliderSection}>
                <InvestmentSliderContainer
                  getValue={valueObj => {
                    onValueChangeHandler(valueObj);
                  }}
                  enquiryId={enquiryId}
                  refUrl={refUrl}
                  field={{
                    ...field,
                    defaultValue:
                      defalutState[field.fieldId]?.id ||
                      defalutState[field.fieldId] ||
                      field.defaultValue,
                  }}
                  from={null}
                  isInvestmentInputDone={true}
                  isPercentage={false}
                  unit={
                    field.fieldId == 'investmentAmount'
                      ? currencyUnit?.name
                      : units[field.fieldId]
                  }
                />
                {field.fieldId == 'withdrawalTerm' && (
                  <View style={{margin: '2.5%'}}>
                    <Text style={{color: Colors.RED}}>{errorMsg}</Text>
                  </View>
                )}
              </View>
            );
          }
        })}
        {/* progressChart */}
        <View style={style.progressChart}>
          <View style={style.progressChart1}>
            <View style={style.expectedReturnSection} />
            <Text style={style.perText}>{expectedReturnPercentage}%</Text>
          </View>
          <View>
            <CircularProgress
              gender={null}
              percent={expectedReturnPercentage}
              circleRadius={80}
              fillColor={Colors.BLUE10}
              unFilledColor={Colors.LIGHTEST_BLUE1}
            />
          </View>
          <View style={style.progressChart1}>
            <View style={style.expectedReturnSection1} />
            <Text style={style.perText}>{totalInvestPercentage}%</Text>
          </View>
        </View>
        <View style={style.progressChart}>
          <View>
            <View
              style={{backgroundColor: Colors.BLUE10, height: 5, width: '100%'}}
            />
            <Text style={style.perText}>{Strings.EXPECTED_RETURNS}</Text>
          </View>
          <View>
            <View style={style.investAmountSection} />
            <Text style={style.perText}>{Strings.INVRESTMENT_AMOUNT}</Text>
          </View>
        </View>
      </ScrollView>
      {/* Bottom Total  Investment Amount  */}
      <View style={style.bottomContainer}>
        <View style={style.investContainer}>
          <Text style={style.text1}>{Strings.YOU_INVEST}</Text>
          <Text style={style.text2}>{currencyUnit?.name}</Text>
          <Text style={style.text2}>
            {totalInvestmentAmt?.toLocaleString()}
          </Text>
          <Text style={style.text1}>
            {Strings.OVER} {investmentTerm?.id} {Strings.YEARS}
          </Text>
        </View>
        <View style={style.investContainer1}>
          <Text style={style.text1}>{Strings.YOU_GET}</Text>
          <Text style={style.text2}>{currencyUnit?.name}</Text>
          <Text style={style.text2}>{maturityValue?.toLocaleString()}</Text>
          <Text style={style.text1}>
            {Strings.AFTER} {investmentTerm?.id} {Strings.YEARS}
          </Text>
        </View>
      </View>
    </View>
  );
};
export default GrowthCalculator;
