import React, {useEffect, useState} from 'react';
import {Image, Text, TouchableOpacity, View} from 'react-native';
import DropDownPicker from 'react-native-dropdown-picker';
import {useDispatch, useSelector} from 'react-redux';
import {myAccountQuestion} from '../../../myAccount/Reducer';
import {indivisuallScreenQuetion} from '../../Reducer';
import UseError from '../../../../../utilities/customHooks/UseError';
import Strings from '../../../../../utilities/Strings';
import {useMemo} from 'react';
import createStyles from './style';
import getColors from '../../../../../utilities/Color';

const K_OPTIONS = [
  {
    item: 'Dummy 1',
    id: '1',
  },
  {
    item: 'Dummy 2',
    id: '2',
  },
  {
    item: 'Dummy 3',
    id: '3',
  },
  {
    item: 'Dummy 4',
    id: '4',
  },
  {
    item: 'Dummy 5',
    id: '5',
  },
];

const MultiSelect = ({
  title = 'Select multiple',
  placeholder = 'Placeholder',
  options = K_OPTIONS,
  value = [],
  field = null,
  from = null,
  getValue = value => value,
}) => {
  const [selectedItems, setSelectedItems] = useState([]);
  const [setTestValidations, setTestValue, isError, errorMessage] = UseError();
  const [isChangeHandlerPressed, setIsChangeHandlerPressed] = useState(false);
  const Colors = getColors();
  const style = useMemo(() => createStyles(), []);

  const [optionData, setOptionData] = useState(
    options.map(op => ({item: op.item, id: op.id})),
  );
  const [isChevronUp, setIsChevronUp] = useState(false);
  const states = useSelector(state => {
    return from === 'My_Account' ? state.myaccount : state.quetion;
  });
  const dispatch = useDispatch();
  const dispatcher = params => {
    if (from === 'My_Account') {
      return dispatch(myAccountQuestion({...params}));
    } else {
      return dispatch(indivisuallScreenQuetion({...params}));
    }
  };

  useEffect(() => {
    if (states.isChevronDown) {
      setIsChevronUp(false);
    }
  }, [states.isChevronDown]);

  useEffect(() => {
    if (isChangeHandlerPressed) {
      getValue({
        [field.fieldId]: [...selectedItems] || [],
        isChevronDown: !isChevronUp,
      });
    }
    if (states.isSubmitHit && selectedItems.length) {
      setTestValidations(field.validations);
      setTestValue(selectedItems);
      dispatcher({isError: !!!selectedItems});
    }
    if (states.isSubmitHit && !selectedItems.length) {
      setTestValidations(field.validations);
      setTestValue('');
      dispatcher({isError: true});
    }
  }, [selectedItems.length, isChevronUp]);

  useEffect(() => {
    if (states.isSubmitHit && value.length) {
      setTestValidations(field.validations);
      setTestValue(value);
      dispatcher({isError: !!!value});
    }
    if (states.isSubmitHit && !value.length) {
      setTestValidations(field.validations);
      setTestValue('');
      dispatcher({isError: true});
    }
  }, [states.isSubmitHit]);

  useEffect(() => {
    setIsChangeHandlerPressed(false);
    setSelectedItems(value);
  }, [value.length]);

  useEffect(() => {
    let tempOptions = [...options];
    tempOptions =
      tempOptions.length > 0
        ? tempOptions.map(item => {
            return {label: item.name || item.item, value: item.id};
          })
        : [];

    setOptionData(tempOptions);
  }, [options.length]);

  useEffect(() => {
    dispatcher({isChevronDown: !isChevronUp});
  }, [isChevronUp]);

  const onMultiChange = item => {
    setIsChangeHandlerPressed(true);
    setSelectedItems(item);
  };

  const removeBadge = itemValue => {
    setIsChangeHandlerPressed(true);
    let tempOptions = [...selectedItems];
    tempOptions =
      tempOptions.length > 0
        ? tempOptions.filter(item => item !== itemValue.value)
        : [];

    setSelectedItems(tempOptions);
  };

  const renderBadge = item => {
    return (
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          backgroundColor: Colors.BG_DR_COLOR,
          paddingHorizontal: 10,
          paddingVertical: 5,
          borderRadius: 10,
        }}>
        <Text style={{fontSize: 16, color: Colors.V2_Text, fontWeight: '500'}}>
          {item.label}
        </Text>
        <TouchableOpacity
          onPress={() => {
            removeBadge(item);
          }}>
          <Image
            resizeMethod="resize"
            style={{
              height: 15,
              width: 15,
              borderRadius: 100,
              marginLeft: 10,
            }}
            source={require('../../../../../assets/v2/close-black.png')}
          />
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <View style={style.multitMainContainer}>
      <DropDownPicker
        labelStyle={{height: 20, width: 20}}
        textStyle={{color: Colors.V2_Text}}
        open={isChevronUp}
        value={selectedItems}
        items={optionData}
        setOpen={setIsChevronUp}
        setValue={onMultiChange}
        searchable={true}
        multiple={true}
        mode="BADGE"
        placeholderTextColor={Colors.PLACEHOLDER_DARK}
        placeholder={field.attributes.placeholder}
        tickIconStyle={{tintColor: Colors.V2_Text}}
        arrowIconStyle={{tintColor: Colors.V2_Text}}
        badgeColors={['#e5effe']}
        style={{
          borderColor: isError ? Colors.RED : Colors.GRAY_TEXT,
          backgroundColor: Colors.BG_DARK,
        }}
        containerStyle={[
          style.containerStyle,
          isChevronUp ? {height: 200, zIndex: 1000} : {height: 40},
        ]}
        dropDownContainerStyle={{
          ...style.dropDownContainerStyle,
          borderColor: Colors.CARD_BORDER,
          zIndex: 1000,
        }}
        renderBadgeItem={item => renderBadge(item)}
        searchTextInputStyle={{
          color: Colors.V2_Text,
          borderColor: Colors.CARD_BORDER,
        }}
      />
      <Text style={style.multipleDestinations}>{Strings.YOU_CAN_SELECT}</Text>
      {states.isSubmitHit && errorMessage !== '' && (
        <View>
          <Text style={style.errorMessage}>{`${errorMessage}`}</Text>
        </View>
      )}
    </View>
  );
};

export default MultiSelect;
