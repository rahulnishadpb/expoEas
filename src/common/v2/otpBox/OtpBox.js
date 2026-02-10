import {View, Text, Platform} from 'react-native';
import React, {useEffect, useMemo, useRef, useState} from 'react';
import {TextInput} from 'react-native-gesture-handler';
import createStyles from './style';
import ValidationUtils from '../../../utilities/ValidationUtils';

const OtpBox = props => {
  const {
    noOfCell = 4,
    ErrorMsg = '',
    isError = false,
    isSuccess = false,
    SuccessMsg = '',
    getValue = () => {},
    value = '',
  } = props;
  let refsArray = [];
  for (let index = 0; index < noOfCell; index++) {
    refsArray[index] = useRef();
  }
  const style = useMemo(() => createStyles(), []);
  const [state, setState] = useState({});
  const [focusedIndex, setFocusedIndex] = useState(0);
  const [editableIndex, setEditableIndex] = useState(0);
  useEffect(() => {
    setTimeout(() => {
      refsArray?.[0]?.current?.focus();
    }, 1200);
  }, []);
  useEffect(() => {
    if (value) {
      setState(value.split(''));
    }
  }, [value]);

  useEffect(() => {
    getValueHanler();
    if (state[noOfCell - 1] && state[noOfCell - 1] !== '') {
      setFocusedIndex(null);
    }
  }, [state]);

  const getValueHanler = () => {
    let value = '';
    for (let index = 0; index < noOfCell; index++) {
      if (state[index] === undefined) {
        value += '';
      } else value += `${state[index]}`.trim();
    }
    value = value.trim();
    if (value.length !== noOfCell) {
      getValue(null);
    } else {
      getValue(value);
    }
  };
  let textBoxStyle = isError
    ? style.OtpTextBoxError
    : isSuccess
    ? style.OtpTextBoxSucess
    : style.OtpTextBox;
  const onFocusHandler = i => {
    setFocusedIndex(i);
  };
  const onKeyPressHandler = (e, i) => {
    let keyValue = e.nativeEvent.key;
    if (i >= 0 && keyValue === 'Backspace') {
      if (state[i] != '') {
        setState({...state, [i]: ''});
      }
      if (i >= 1) {
        setFocusedIndex(i - 1);
        refsArray[i - 1].current?.focus();
      }
    }
    if (keyValue !== 'Backspace') {
      if (
        state[i] != '' &&
        state[i] != undefined &&
        refsArray.length - 1 !== i
      ) {
        setState({...state, [i + 1]: keyValue});
      } else {
        setState({...state, [i]: keyValue});
      }
      if (refsArray.length - 1 !== i) {
        setFocusedIndex(i + 1);
        refsArray[i + 1].current?.focus();
      } else {
        setFocusedIndex(refsArray.length - 1);
        refsArray[refsArray.length - 1].current?.focus();
      }
    }
  };
  return (
    <View>
      <View style={style.OtpMainContainer}>
        {refsArray.map((ref, i) => {
          return (
            <TextInput
              blurOnSubmit={false}
              key={'number-pad' + `${i}`}
              keyboardType={'number-pad'}
              value={state[i] || ''}
              maxLength={1}
              onFocus={() => {
                onFocusHandler(i);
              }}
              editable={!isSuccess}
              onKeyPress={keyValue => {
                onKeyPressHandler(keyValue, i);
              }}
              style={
                isError
                  ? textBoxStyle
                  : !isSuccess && focusedIndex == i
                  ? [style.OtpTextBoxFocused, style.boxBottomShadow]
                  : ValidationUtils.checkValueExists(state[i])
                  ? textBoxStyle
                  : style.OtpTextBoxUnFocused
              }
              ref={ref}
              textContentType="oneTimeCode"
              autoComplete="sms-otp"
            />
          );
        })}
      </View>
      <View style={style.msgContainer}>
        {isError && <Text style={style.masgTextError}>{ErrorMsg}</Text>}
        {isSuccess && <Text style={style.masgTextSuccess}>{SuccessMsg}</Text>}
      </View>
    </View>
  );
};

export default OtpBox;
