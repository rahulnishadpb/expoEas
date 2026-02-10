import React, {useState, useEffect, useMemo} from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import {getOptions} from '../api/quoteApiCall';
import validate from '../../../../utilities/Utils2';
import {useIsFocused} from '@react-navigation/native';
import {useDispatch, useSelector} from 'react-redux';
import {myAccountQuestion} from '../../myAccount/Reducer';
import {quoteScreenQuestion} from '../../../../../Reducer';
import {indivisuallScreenQuetion} from '../../quetionContainer/Reducer';
import UseError from '../../../../utilities/customHooks/UseError';
import createStyles from './style';

const {width} = Dimensions.get('screen');

const InvestmentFrequency = ({
  getValue = () => {},
  field,
  refUrl,
  from = null,
  isInvestmentInputDone,
  ...props
}) => {
  const style = useMemo(() => createStyles(), []);
  const [selectedTabs, setSelectedTabs] = useState(null);
  const [tabsArray, setTabsArray] = useState([
    {
      name: 'Monthly',
      id: 1,
    },
    {
      name: 'Quarterly',
      id: 2,
    },
    {
      name: 'Half-Yearly',
      id: 3,
    },
    {
      name: 'Annually',
      id: 4,
    },
  ]);
  const isFocused = useIsFocused();
  const dispatch = useDispatch();
  const dispatcher = params => {
    if (from == 'My_Account') {
      return dispatch(myAccountQuestion({...params}));
    } else if (from == 'quote') {
      return dispatch(quoteScreenQuestion({...params}));
    } else {
      return dispatch(indivisuallScreenQuetion({...params}));
    }
  };

  useEffect(() => {
    const {defaultValue, validations, label, fetch, fetchOptions, info} = field;

    if (isFocused && isInvestmentInputDone) {
      getValue({[field.fieldId]: defaultValue});
      dispatcher({[field.fieldId]: defaultValue});
      setTestValidations(validations);
      setTestValue(defaultValue);
    }
  }, [isFocused, defaultValue, field.defaultValue, isInvestmentInputDone]);

  useEffect(() => {
    const {defaultValue, validations, label, fetch, fetchOptions, info} = field;

    if (fetch) {
      let refererUrl = refUrl;
      getOptions(fetchOptions, refererUrl)
        .then(res => {
          setTabsArray(res);
          setSelectedTabs(defaultValue);
        })
        .catch(err => {
          console.log(err);
        });
    }
  }, [field]);
  const [setTestValidations, setTestValue, isError, errorMessage] = UseError();

  const {defaultValue, label} = field;
  const calculateWidth = text => {
    // You might use a more accurate width calculation method
    // Here's a simple example based on text length
    if (text.length < 8) {
      return text.length * 12; // Adjust this multiplier as needed
    } else {
      return text.length * 8; // Adjust this multiplier as needed
    }
  };
  const onSelectedTabs = tab => {
    if (!validate(tab, field.validations)) {
      getValue({[field.fieldId]: tab});
      dispatcher({[field.fieldId]: tab});
      setSelectedTabs(tab);
    }
  };
  return (
    <View style={style.tabsContainer}>
      <ScrollView
        indicatorStyle={'black'}
        horizontal={true}
        showsHorizontalScrollIndicator={false}>
        <View style={style.tabContainer}>
          {tabsArray.map((tab, i) => {
            const tabWidth = calculateWidth(tab.name);
            return (
              <TouchableOpacity
                onPress={() => {
                  onSelectedTabs(tab);
                }}
                key={tab.id}
                style={[
                  selectedTabs?.id == tab.id
                    ? style.filter1Container
                    : style.filterContainer,
                  {width: tabWidth},
                ]}>
                <Text
                  style={
                    selectedTabs?.id == tab.id
                      ? style.filter1Text
                      : style.filterText
                  }>
                  {tab.name}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </ScrollView>
    </View>
  );
};
export default InvestmentFrequency;
