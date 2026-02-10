import {View, Text, TextInput, TouchableOpacity} from 'react-native';
import React, {useEffect, useMemo, useRef, useState} from 'react';
import createStyles from './styleType3';
import {useIsFocused} from '@react-navigation/native';

const OtpBox = ({
  noOfCell = 4,
  ErrorMsg = '',
  isError = false,
  isSuccess = false,
  SuccessMsg = '',
  getValue = () => {},
  value = '',
}) => {
  const style = useMemo(() => createStyles(), []);
  const inputRef = useRef(null);
  const isFocused = useIsFocused();
  // Ensure value is always a string
  const safeValue = value || '';

  const [otp, setOtp] = useState(Array(noOfCell).fill(''));
  const [focusedIndex, setFocusedIndex] = useState(0);
  const [showCursor, setShowCursor] = useState(true);
  const [isInputFocused, setIsInputFocused] = useState(false);

  useEffect(() => {
    if (isFocused) {
      setTimeout(() => {
        inputRef?.current?.focus();
        setIsInputFocused(true);
      }, 100);
    }
  }, [isFocused]);

  useEffect(() => {
    const otpArray = safeValue.slice(0, noOfCell).split('');
    while (otpArray.length < noOfCell) {
      otpArray.push('');
    }
    setOtp(otpArray);
    setFocusedIndex(safeValue.length > noOfCell ? noOfCell : safeValue.length);
  }, [value]);

  useEffect(() => {
    if (otp.join('').length === noOfCell) {
      getValue(otp.join(''));
    } else {
      getValue(null);
    }
  }, [otp]);

  // Cursor blinking effect (only when input is focused)
  useEffect(() => {
    if (!isInputFocused) return;

    const interval = setInterval(() => {
      setShowCursor(prev => !prev);
    }, 500);

    return () => clearInterval(interval);
  }, [isInputFocused]);
  useEffect(() => {
    if (isError && !isSuccess) {
      setIsInputFocused(true);

      setFocusedIndex(otp.join('').length - 1);
    }
  }, [isError, isSuccess]);

  const handleChangeText = text => {
    const cleanedText = text.replace(/[^0-9]/g, '').slice(0, noOfCell);
    // Pad the array to always have noOfCell elements
    const otpArray = cleanedText.split('');
    while (otpArray.length < noOfCell) {
      otpArray.push('');
    }
    setOtp(otpArray);
    setFocusedIndex(cleanedText.length);
  };

  return (
    <View>
      <View style={{position: 'relative'}}>
        <View style={style.OtpMainContainer}>
          {Array.from({length: noOfCell}).map((_, i) => (
            <TouchableOpacity
              onPress={() => inputRef.current?.focus()}
              key={i}
              style={[
                style.OtpTextBox,
                i < focusedIndex
                  ? style.OtpTextBoxDisabled
                  : style.OtpTextBoxUnFocused,
                i === focusedIndex ? style.OtpTextBoxFocused : null,
                isError
                  ? style.OtpTextBoxError
                  : isSuccess
                  ? style.OtpTextBoxSuccess
                  : null,
              ]}>
              <Text
                style={[
                  style.OtpText,
                  isError
                    ? style.OtpTextError
                    : isSuccess
                    ? style.OtpTextSuccess
                    : null,
                ]}>
                {(otp[i] || '') +
                  ((i === focusedIndex || (i === otp.length && !otp[i])) &&
                  isInputFocused &&
                  showCursor
                    ? '|'
                    : '')}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
        <TextInput
          ref={inputRef}
          keyboardType="number-pad"
          value={otp.filter(x => x !== '').join('')}
          maxLength={noOfCell}
          onChangeText={handleChangeText}
          onFocus={() => setIsInputFocused(true)}
          onBlur={() => setIsInputFocused(false)}
          style={style.OtpTextInput}
          textContentType="oneTimeCode"
          autoComplete="sms-otp"
          autoFocus
          caretHidden={true}
          selectionColor="transparent"
          contextMenuHidden={true}
        />
      </View>
      <View style={style.msgContainer}>
        {isError && <Text style={style.msgTextError}>{ErrorMsg}</Text>}
        {isSuccess && <Text style={style.msgTextSuccess}>{SuccessMsg}</Text>}
      </View>
    </View>
  );
};

export default OtpBox;
