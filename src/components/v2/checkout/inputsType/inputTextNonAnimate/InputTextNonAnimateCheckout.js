import {View, Text, TextInput, Image, TouchableOpacity} from 'react-native';
import React, {useEffect, useState, useRef} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {checkoutScreen} from '../../Reducer';
import createStyles from './style';
import { useMemo } from 'react';
import getColors from '../../../../../utilities/Color';
const InputText = ({
  field = null,
  isValid = null,
  errOrSucssMsg = '',
  ...props
}) => {
  const {
    attributes: {
      placeholder: placeholder,
      keyboardType: keyboardType,
      maxlength: maxLength,
    },
    label: title,
  } = field;
  const style = useMemo(() => createStyles(), []);
  const [isTop, setIsTop] = useState(false);
  const [isError, setIsError] = useState(null);
const Colors = getColors();
  const dispatch = useDispatch();
  const states = useSelector(state => state.checkout);
  const focusRef = useRef();
  useEffect(() => {
    setIsError(isValid);
  }, [isValid]);

  useEffect(() => {
    dispatch(checkoutScreen({isError: isError}));
  }, [isError]);

  const onChangeTextHanlder = (text, name) => {
    // text = text.toUpperCase();
    if (!text) {
      props?.setCouponStatus(null);
    }
    dispatch(
      checkoutScreen({
        [name]: text,
      }),
    );
  };

  return (
    <View style={style.inputMainContainer}>
      <View>
        <TextInput
          placeholder={placeholder}
          placeholderTextColor={Colors.PLACEHOLDER_DARK}
          style={
            isError !== null && isError === false
              ? style.inputError
              : isValid == true
              ? style.inputSuccess
              : style.input
          }
          onChangeText={text => {
            onChangeTextHanlder(text, field.fieldId);
          }}
          ref={focusRef}
          keyboardType={keyboardType ? keyboardType : 'default'}
          name={field.fieldId}
          value={states[field.fieldId]}
          maxLength={maxLength}
        />
        {isValid && (
          <View style={{position: 'absolute', top: 12, right: 10}}>
            <Image
              resizeMode="contain"
              style={{
                height: 30,
                width: 30,
              }}
              source={require('../../../../../assets/v2/check.png')}
            />
          </View>
        )}
        {!isValid && states[field.fieldId] && (
          <TouchableOpacity
            style={{position: 'absolute', top: 15, right: 10, zIndex: 1}}
            onPress={() => onChangeTextHanlder('', field.fieldId)}>
            <Image
              resizeMode="contain"
              style={{
                height: 25,
                width: 25,
              }}
              source={require('../../../../../assets/v2/close-circle.png')}
            />
          </TouchableOpacity>
        )}
      </View>
      {errOrSucssMsg !== '' && errOrSucssMsg !== null && (
        <View style={{marginVertical: 5}}>
          <Text style={isError ? style.SuccessrMessage : style.errorMessage}>
            {errOrSucssMsg}
          </Text>
        </View>
      )}
    </View>
  );
};

export default InputText;
