import {View, TextInput, Image, TouchableOpacity} from 'react-native';
import React, {useMemo, useState} from 'react';
import {SvgUri} from 'react-native-svg';
import {useDispatch, useSelector} from 'react-redux';
import {myAccountQuestion} from '../../../myAccount/Reducer';
import {quoteScreenQuestion} from '../../../../../../Reducer';
import {indivisuallScreenQuetion} from '../../Reducer';
import createStyles from './style';
import getColors from '../../../../../utilities/Color';

const SearchInput = ({
  title = 'Your Name',
  placeholder = 'Your Name',
  keyboardType = 'default',
  from = null,
  disabled = false,
  field = null,
  getValue = value => value,
  value = null,
  type = 'text',
  ...props
}) => {
  const [state, setState] = useState({[title]: value ? `${value}` : ''});
  const style = useMemo(() => createStyles(), []);
  const Colors = getColors();
  const [isFocused, setIsFocused] = useState(false);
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
  const onChangeTextHandler = (text, name) => {
    switch (type) {
      case 'text':
        text = text.replace(/[0-9]+/g, '');
        break;
      case 'number':
        text = text.replace(/[a-zA-Z]+/g, '');
      default:
        text = text;
        break;
    }
    dispatcher({
      [field.fieldId]: text,
    });
    getValue({[name]: text});
    setState({[name]: text});
  };
  const onDeleteHandler = (text, name) => {
    dispatcher({
      [field.fieldId]: text,
    });
    getValue({[name]: text});
    setState({[name]: text});
  };
  return (
    <View style={style.searchInputMainContainer}>
      <View style={{width: '80%'}}>
        <TextInput
          onChangeText={text => {
            if (disabled) {
              return;
            }
            onChangeTextHandler(text, title);
          }}
          style={style.textTextSection}
          editable={!disabled}
          selectTextOnFocus={!disabled}
          keyboardType={keyboardType ? keyboardType : 'default'}
          placeholder={placeholder}
          placeholderTextColor={Colors.PLACEHOLDER_DARK}
          name={title}
          focusable={!disabled}
          value={state[title]}
        />
      </View>
      <View style={style.searchInputSubContainer}>
        <TouchableOpacity
          onPress={() => {
            onDeleteHandler('', title);
          }}>
          <Image
            resizeMode="contain"
            style={style.searchIcon}
            source={require('../../../../../assets/v2/close-circle.png')}
          />
        </TouchableOpacity>
        <View>
          <SvgUri
            {...style.searchIcon}
            uri={
              'https://cdn.policybazaar.ae/pbuae/images/icon-search-mobile-app.svg'
            }
          />
        </View>
      </View>
    </View>
  );
};

export default SearchInput;
